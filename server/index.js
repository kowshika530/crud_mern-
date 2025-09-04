const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/bit")
  .then(() => console.log("BIT MongoDB Connected"))
  .catch(err => console.log("Connection Error:", err));
// Schema + Model
const Person = mongoose.model(
  "person",
  new mongoose.Schema({
    name: { type: String, required: true },
    dpt: { type: String, required: true },
    yr: { type: Number, required: true }
  }),
  "students"
);

// GET all students
app.get("/students", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST new student
app.post("/students", async (req, res) => {
  try {
    const { name, dpt, yr } = req.body;
    if (!name || !dpt || !yr) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const person = await Person.create({
      name,
      dpt,
      yr: Number(yr),
    });
    res.status(201).json(person);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// UPDATE student
app.put("/students/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        dpt: req.body.dpt,
        yr: Number(req.body.yr),
      },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Not Found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE student
app.delete("/students/:id", async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not Found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Start server
app.listen(4000, () => console.log("Server running at http://localhost:4000"));
