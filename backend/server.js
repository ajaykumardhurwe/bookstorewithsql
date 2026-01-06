const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();

app.use(cors());
app.use(bodyParser.json());

/* ===========================
   TEST API
=========================== */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* ===========================
   CREATE – Add Book
=========================== */
app.post("/books", (req, res) => {
  const { title, author, price } = req.body;

  if (!title || !author || !price) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = "INSERT INTO books (title, author, price) VALUES (?, ?, ?)";

  db.query(sql, [title, author, price], (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Book added successfully",
      bookId: result.insertId,
    });
  });
});

/* ===========================
   READ – Get All Books
=========================== */
app.get("/books", (req, res) => {
  const sql = "SELECT * FROM books";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* ===========================
   READ – Get Single Book
=========================== */
app.get("/books/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM books WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(result[0]);
  });
});

/* ===========================
   UPDATE – Update Book
=========================== */
app.put("/books/:id", (req, res) => {
  const { id } = req.params;
  const { title, author, price } = req.body;

  const sql =
    "UPDATE books SET title = ?, author = ?, price = ? WHERE id = ?";

  db.query(sql, [title, author, price, id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book updated successfully" });
  });
});

/* ===========================
   DELETE – Delete Book
=========================== */
app.delete("/books/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM books WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book deleted successfully" });
  });
});

/* ===========================
   SERVER
=========================== */
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
