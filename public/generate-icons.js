const fs = require('fs');
const { createCanvas } = require('canvas');

// Create icons directory if it doesn't exist
if (!fs.existsSync('./public/icons')) {
  fs.mkdirSync('./public/icons', { recursive: true });
}

// Function to create a simple icon
function createIcon(size, path) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#2A9D8F';
  const radius = size * 0.2; // Rounded corners
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, radius);
  ctx.fill();
  
  // Text
  ctx.fillStyle = 'white';
  const fontSize = size * 0.6;
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('W', size / 2, size / 2 + size * 0.05);
  
  // Save to file
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path, buffer);
}

// Create icons in different sizes
const sizes = [192, 512];
sizes.forEach(size => {
  createIcon(size, `./public/icon-${size}x${size}.png`);
  // Create maskable version
  createIcon(size, `./public/icon-${size}x${size}-maskable.png`);
});

console.log('Icons generated successfully!');
