const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.send("NEXUS Student Management API is running!");
});

// Student API routes
app.use("/api/students", studentRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});