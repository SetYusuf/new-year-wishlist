import React, { useEffect, useState } from 'react';
import './FallingLeaves.css';

const FallingLeaves = () => {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    // Generate random leaves
    const leafCount = 15;
    const newLeaves = Array.from({ length: leafCount }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position 0-100%
      animationDelay: Math.random() * 5, // Random delay 0-5s
      animationDuration: 10 + Math.random() * 10, // Slow fall 10-20s
      scale: 0.5 + Math.random() * 0.5, // Random size 0.5-1.0
      rotation: Math.random() * 360, // Random initial rotation
    }));
    setLeaves(newLeaves);
  }, []);

  return (
    <div className="falling-leaves-container">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="leaf"
          style={{
            left: `${leaf.left}%`,
            animationDelay: `${leaf.animationDelay}s`,
            animationDuration: `${leaf.animationDuration}s`,
            transform: `scale(${leaf.scale}) rotate(${leaf.rotation}deg)`,
          }}
        >
          {/* Simple Leaf SVG */}
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2C8,2,4,6,4,12c0,4,3,9,8,10c5-1,8-6,8-10C20,6,16,2,12,2z M12,20c-0.5,0-4-3.5-4-8 c0-3.5,2.5-7,4-7c1.5,0,4,3.5,4,7C16,16.5,12.5,20,12,20z" />
            <path d="M12,5c0,0-0.5,3-0.5,7c0,4,0.5,8,0.5,8" opacity="0.5" stroke="currentColor" strokeWidth="1" fill="none"/>
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FallingLeaves;
