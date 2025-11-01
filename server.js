// server.js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory "database"
let issues = [];

// POST route - to submit new issues
app.post("/api/issues", (req, res) => {
  const issue = {
    id: Date.now(),
    type: req.body.type,
    description: req.body.description,
    location: req.body.location,
    photo: req.body.photo || "",
    status: "Pending"
  };
  issues.push(issue);
  console.log("✅ New issue received:", issue);
  res.status(201).json({ message: "Issue submitted successfully!", issue });
});

// GET route - to fetch all issues
app.get("/api/issues", (req, res) => {
  res.json(issues);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
