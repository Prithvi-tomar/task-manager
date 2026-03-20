const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// Schema
const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    status: { type: Boolean, default: false },
    created_at: { type: Date, default: Date.now }
});

const Task = mongoose.model("Task", TaskSchema);

// Routes

// Create
app.post("/tasks", async (req, res) => {
    if (!req.body.title) {
        return res.status(400).json({ error: "Title required" });
    }
    const task = new Task(req.body);
    await task.save();
    res.json(task);
});

// Read
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Toggle status
app.put("/tasks/:id", async (req, res) => {
    const task = await Task.findById(req.params.id);
    task.status = !task.status;
    await task.save();
    res.json(task);
});

// Delete
app.delete("/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));