const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cookieParser());

// Middleware
app.use((req, res, next) => {
    console.log("Request Received");
    next();
});

// Controller
const getUser = (req, res) => {
    res.json({
        name: "John Doe",
        role: "Student"
    });
};

// Home Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Express Server"
    });
});

// User Route
app.get("/user", getUser);

// Login Route
app.get("/login", (req, res) => {
    res.cookie("user", "john");
    res.send("Cookie Set");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});