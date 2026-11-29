require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const patientRoutes = require("./routes/patientRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Patient Routes
app.use("/api/patients", patientRoutes);

// Admin Routes
app.use("/api/admin", adminRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Patient Management System API Working");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });