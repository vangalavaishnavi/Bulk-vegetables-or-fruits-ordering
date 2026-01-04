const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.sqlite");

// Create tables
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      buyerName TEXT,
      productName TEXT,
      quantity INTEGER,
      address TEXT,
      status TEXT
    )
  `);

  // Seed products
  db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
    if (row.count === 0) {
      const stmt = db.prepare(
        "INSERT INTO products (name, price) VALUES (?, ?)"
      );
      stmt.run("Tomato", 30);
      stmt.run("Potato", 25);
      stmt.run("Apple", 120);
      stmt.run("Banana", 50);
      stmt.finalize();
    }
  });
});

module.exports = db;
