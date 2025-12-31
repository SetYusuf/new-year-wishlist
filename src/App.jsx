import { useState, useEffect } from 'react'
import './App.css'
import FallingLeaves from './FallingLeaves'
import StaticLeaves from './StaticLeaves'

function App() {
  // State for wishes
  const [wishes, setWishes] = useState(() => {
    const saved = localStorage.getItem('new-year-wishes')
    if (saved) {
      return JSON.parse(saved)
    }
    return []
  })

  // State for navigation (Year and Month)
  const [viewDate, setViewDate] = useState(new Date())
  // Toggle for "View All" mode
  const [showAll, setShowAll] = useState(false)
  
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    localStorage.setItem('new-year-wishes', JSON.stringify(wishes))
  }, [wishes])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const monthName = viewDate.toLocaleString('default', { month: 'long' })
  
  // Format: "YYYY-MM"
  const currentMonthStr = `${year}-${String(month + 1).padStart(2, '0')}`

  // Navigation handlers
  const prevMonth = () => setViewDate(new Date(year, month - 1, 1))
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1))
  const changeYear = (e) => setViewDate(new Date(parseInt(e.target.value), month, 1))

  // Wish Logic
  const addWish = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const newWish = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      date: currentMonthStr // Store Month string "YYYY-MM"
    }

    setWishes([...wishes, newWish])
    setInputValue('')
  }

  const toggleWish = (id) => {
    setWishes(wishes.map(wish => 
      wish.id === id ? { ...wish, completed: !wish.completed } : wish
    ))
  }

  const deleteWish = (id) => {
    setWishes(wishes.filter(wish => wish.id !== id))
  }

  // Filter logic
  const getFilteredWishes = () => {
    if (showAll) {
      // Return all wishes, sorted by date (newest first)
      return [...wishes].sort((a, b) => {
        // Handle potentially missing dates or string comparison
        return (b.date || '').localeCompare(a.date || '')
      })
    }
    
    // Filter wishes for selected month
    return wishes.filter(wish => {
      if (!wish.date) return false
      return wish.date.startsWith(currentMonthStr)
    })
  }

  const displayedWishes = getFilteredWishes()

  // Helper to format wish date badge
  const getWishDateLabel = (dateStr) => {
    if (!dateStr) return 'Unknown'
    const date = new Date(dateStr)
    // If it's a full date (YYYY-MM-DD), show Month + Day + Year
    if (dateStr.length > 7) {
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    }
    // If it's a month string (YYYY-MM), show Month + Year (fix for time zone issues by appending day 1)
    const [y, m] = dateStr.split('-')
    const d = new Date(parseInt(y), parseInt(m) - 1, 1)
    return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
  }

  return (
    <div className="container">
      <FallingLeaves />
      <StaticLeaves />
      <header className="app-header">
        <h1>📅 Wishlist Planner</h1>
        
        <div className="view-toggle">
           <button 
             className={`toggle-btn ${!showAll ? 'active' : ''}`}
             onClick={() => setShowAll(false)}
           >
             Calendar View
           </button>
           <button 
             className={`toggle-btn ${showAll ? 'active' : ''}`}
             onClick={() => setShowAll(true)}
           >
             All Goals
           </button>
        </div>

        {!showAll && (
          <div className="calendar-controls">
            <button onClick={prevMonth}>&lt;</button>
            <div className="date-display">
              <span className="month-name">{monthName}</span>
              <input 
                type="number" 
                className="year-input"
                value={year} 
                onChange={changeYear}
              />
            </div>
            <button onClick={nextMonth}>&gt;</button>
          </div>
        )}
      </header>

      <div className="wish-section">
        <h2>{showAll ? 'All Goals Timeline' : `Goals for ${monthName} ${year}`}</h2>
        
        {!showAll && (
          <form onSubmit={addWish} className="input-group">
            <input 
              type="text" 
              value={inputValue} 
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`What do you want to achieve in ${monthName}?`}
            />
            <button type="submit">Add Goal</button>
          </form>
        )}

        <div className="wish-list">
          {displayedWishes.length === 0 && (
            <p className="empty-message">
              {showAll ? 'No goals found. Start adding some!' : 'No goals set for this month.'}
            </p>
          )}
          
          {displayedWishes.map(wish => (
            <div key={wish.id} className={`wish-item ${wish.completed ? 'completed' : ''}`}>
              <label className="checkbox-container">
                <input 
                  type="checkbox" 
                  checked={wish.completed} 
                  onChange={() => toggleWish(wish.id)}
                />
                <span className="checkmark"></span>
              </label>
              <div className="wish-content">
                <span className="wish-text">{wish.text}</span>
                {/* Always show date badge in "All" view, or if it's a specific legacy date in month view */}
                {(showAll || wish.date.length > 7) && (
                  <span className="wish-date-badge">
                    {getWishDateLabel(wish.date)}
                  </span>
                )}
              </div>
              <button className="delete-btn" onClick={() => deleteWish(wish.id)}>
                ✕
              </button>
            </div>
          ))}
        </div>
        
        {displayedWishes.length > 0 && (
          <div className="stats">
            <p>{displayedWishes.filter(w => w.completed).length} / {displayedWishes.length} completed</p>
          </div>
        )}
      </div>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-links">
            <a href="#privacy-policy">Privacy Policy</a>
            <span className="divider">•</span>
            <a href="#terms">Terms of Service</a>
            <span className="divider">•</span>
            <a href="#returns">Return Policy</a>
          </div>
          <div className="copyright">
            &copy; {new Date().getFullYear()} All Rights Reserved | Set Yusuf
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
