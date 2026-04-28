const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'luxury-hotel-secret-key';

app.use(cors());
app.use(express.json());

// --- Authentication Middleware ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access denied' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// --- Auth Routes ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const stmt = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
    const info = stmt.run(name, email, hashedPassword);
    
    res.status(201).json({ id: info.lastInsertRowid, name, email });
  } catch (error) {
    res.status(400).json({ error: 'Email already exists or invalid data' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, JWT_SECRET);
  res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
});

// --- Room Routes ---
app.get('/api/rooms', (req, res) => {
  const rooms = db.prepare('SELECT * FROM rooms').all();
  rooms.forEach(r => {
    r.amenities = JSON.parse(r.amenities);
    r.images = JSON.parse(r.images);
  });
  res.json(rooms);
});

app.get('/api/rooms/:id', (req, res) => {
  const room = db.prepare('SELECT * FROM rooms WHERE id = ?').get(req.params.id);
  if (!room) return res.status(404).json({ error: 'Room not found' });
  room.amenities = JSON.parse(room.amenities);
  room.images = JSON.parse(room.images);
  res.json(room);
});

// --- Booking Routes ---
app.post('/api/bookings', authenticateToken, (req, res) => {
  const { room_id, check_in, check_out, guests, total_price } = req.body;
  const stmt = db.prepare('INSERT INTO bookings (user_id, room_id, check_in, check_out, guests, total_price) VALUES (?, ?, ?, ?, ?, ?)');
  const info = stmt.run(req.user.id, room_id, check_in, check_out, guests, total_price);
  res.status(201).json({ id: info.lastInsertRowid });
});

app.get('/api/my-bookings', authenticateToken, (req, res) => {
  const bookings = db.prepare(`
    SELECT b.*, r.name as room_name 
    FROM bookings b 
    JOIN rooms r ON b.room_id = r.id 
    WHERE b.user_id = ?
  `).all(req.user.id);
  res.json(bookings);
});

// --- AI Concierge Endpoint ---
app.post('/api/concierge/chat', async (req, res) => {
  const { message } = req.body;
  
  // Try to use OpenAI if available
  try {
    const OpenAI = require('openai');
    if (process.env.OPENAI_API_KEY) {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are an intelligent hotel concierge. Help guests with bookings, room information, local recommendations, and service requests. Be polite and professional." },
          { role: "user", content: message }
        ],
      });
      return res.json({ response: completion.choices[0].message.content });
    }
  } catch (e) {
    console.log("OpenAI not available or failed, using mock response");
  }

  // Mock responses for hackathon/demo
  const msg = message.toLowerCase();
  let response = "I'm your AI concierge. How can I assist you today?";
  
  if (msg.includes('breakfast')) response = "Breakfast is served from 6:30 AM to 10:30 AM at The Orchid Restaurant on the ground floor.";
  if (msg.includes('check-out') || msg.includes('checkout')) response = "Standard check-out time is 11:00 AM. If you need a late check-out, please let me know!";
  if (msg.includes('wifi')) response = "Complimentary high-speed WiFi is available throughout the hotel. Use 'LuxuryHotel_Guest' and enter your room number.";
  if (msg.includes('towels')) response = "Certainly! I've sent a request to Housekeeping. Extra towels will be delivered to your room shortly.";
  if (msg.includes('recommend')) response = "I highly recommend visiting the City Mall for shopping or the Ocean Grill for the best seafood in town.";

  res.json({ response });
});

// --- Admin Routes ---
app.get('/api/admin/bookings', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Unauthorized' });
  const bookings = db.prepare(`
    SELECT b.*, r.name as room_name, u.name as user_name 
    FROM bookings b 
    JOIN rooms r ON b.room_id = r.id 
    JOIN users u ON b.user_id = u.id
  `).all();
  res.json(bookings);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
