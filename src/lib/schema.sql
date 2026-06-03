CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  price REAL NOT NULL,
  description TEXT,
  category TEXT,
  image TEXT,
  rating REAL,
  thumbnail TEXT
);
