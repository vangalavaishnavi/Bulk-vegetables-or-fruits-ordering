const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

/* Fetch products */
app.get("/products", (req, res) => {
  db.all("SELECT * FROM products", (err, rows) => {
    res.json(rows);
  });
});

/* Place order */
app.post("/orders", (req, res) => {
  const { buyerName, productName, quantity, address } = req.body;

  db.run(
    `INSERT INTO orders (buyerName, productName, quantity, address, status)
     VALUES (?, ?, ?, ?, 'Pending')`,
    [buyerName, productName, quantity, address],
    function () {
      res.json({ orderId: this.lastID });
    }
  );
});

/* Track order */
app.get("/orders/:id", (req, res) => {
  db.get(
    "SELECT * FROM orders WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (!row) return res.status(404).json({ message: "Order not found" });
      res.json(row);
    }
  );
});

/* Admin: View all orders */
app.get("/admin/orders", (req, res) => {
  db.all("SELECT * FROM orders", (err, rows) => {
    res.json(rows);
  });
});

/* Admin: Update order status */
app.put("/admin/orders/:id", (req, res) => {
  db.run(
    "UPDATE orders SET status = 'Delivered' WHERE id = ?",
    [req.params.id],
    () => res.json({ message: "Order updated" })
  );
});

app.listen(5000, () =>
  console.log("Backend running on http://localhost:5000")
);
