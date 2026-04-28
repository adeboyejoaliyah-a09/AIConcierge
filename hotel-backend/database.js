const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'hotel.db'));

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'guest',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    price REAL NOT NULL,
    capacity INTEGER NOT NULL,
    description TEXT,
    amenities TEXT,
    images TEXT,
    available INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    room_id INTEGER,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
  );

  CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    type TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Seed Data
const seedData = () => {
  const roomCount = db.prepare('SELECT count(*) as count FROM rooms').get();
  if (roomCount.count === 0) {
    const insertRoom = db.prepare('INSERT INTO rooms (name, type, price, capacity, description, amenities, images) VALUES (?, ?, ?, ?, ?, ?, ?)');
    
    insertRoom.run(
      'Deluxe Ocean View', 
      'Suite', 
      350.00, 
      2, 
      'Stunning views of the Atlantic with a private balcony.', 
      JSON.stringify(['WiFi', 'Mini Bar', 'Ocean View', 'King Bed']), 
      JSON.stringify(['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'])
    );

    insertRoom.run(
      'Executive King Room', 
      'Room', 
      220.00, 
      2, 
      'Spacious room with a workstation and premium bedding.', 
      JSON.stringify(['WiFi', 'Work Desk', 'City View', 'King Bed']), 
      JSON.stringify(['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'])
    );

    insertRoom.run(
      'Family Penthouse', 
      'Penthouse', 
      750.00, 
      4, 
      'Ultimate luxury for the whole family with multiple rooms.', 
      JSON.stringify(['WiFi', 'Kitchen', 'Private Terrace', 'Jacuzzi']), 
      JSON.stringify(['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'])
    );
  }
};

seedData();

module.exports = db;
