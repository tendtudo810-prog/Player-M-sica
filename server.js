/* Robust Express server for random colors
   - Security headers (helmet)
   - CORS enabled
   - Rate limiting
   - Logging (morgan)
   - Static file serving
   - Health check and graceful shutdown
*/

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const path = require('path');
const { randomBytes } = require('crypto');

const PORT = process.env.PORT || 3000;
const app = express();

app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan('combined'));

// Basic rate limiting for /random-color endpoint
const colorLimiter = rateLimit({ windowMs: 60 * 1000, max: 120 });

function randomHex() {
  return '#' + randomBytes(3).toString('hex');
}

function hexLuminance(hex) {
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16) / 255;
  const g = parseInt(c.substring(2, 4), 16) / 255;
  const b = parseInt(c.substring(4, 6), 16) / 255;
  const srgb = [r, g, b].map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

app.get('/random-color', colorLimiter, (req, res) => {
  const color = randomHex();
  const lum = hexLuminance(color);
  res.json({ color, textColor: lum > 0.5 ? '#000000' : '#ffffff', ts: Date.now() });
});

// Optional: return named CSS colors (small subset)
app.get('/colors', (req, res) => {
  const names = [
    'black','white','red','green','blue','yellow','cyan','magenta','orange','purple','pink','brown','gray'
  ];
  res.json({ count: names.length, names });
});

// Serve static files (index.html, style.css, app.js)
app.use(express.static(path.join(__dirname)));

// Fallback
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

const server = app.listen(PORT, () => {
  console.log(`Server ready at http://localhost:${PORT}`);
});

// Graceful shutdown
function shutdown() {
  console.log('Shutting down...');
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
