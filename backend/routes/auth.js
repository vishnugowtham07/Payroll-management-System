const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Payroll = require("../models/Payroll");

const router = express.Router();

router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({
        $or: [
            { username: username },
            { employeeId: username }
        ]
    }).select("+password");

    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    res.json({
        message: "Login successful",
        role: user.role,
        username: user.username,
        employeeId: user.employeeId
    });
});

router.post("/register", async (req, res) => {
    const { username, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Generate Employee ID
    // Find the last user with an employeeId to increment
    const lastUser = await User.findOne({ employeeId: { $ne: null } }).sort({ _id: -1 });
    let nextIdNumber = 100; // Start from 100

    if (lastUser && lastUser.employeeId) {
        const lastIdMatch = lastUser.employeeId.match(/EMP(\d+)/);
        if (lastIdMatch) {
            const randomIncrement = Math.floor(Math.random() * 41) + 10; // Random increment between 10 and 50
            nextIdNumber = parseInt(lastIdMatch[1], 10) + randomIncrement;
        }
    }
    const newEmployeeId = `EMP${nextIdNumber}`;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
        username,
        employeeId: newEmployeeId,
        password: hashedPassword,
        role: "user" // Default role
    });

    try {
        await user.save();
        res.json({ message: "User registered successfully", employeeId: newEmployeeId });
    } catch (err) {
        // Handle potential race condition on unique index (rare in this simple app context but good practice)
        if (err.code === 11000) {
            return res.status(500).json({ message: "System busy, please try again." });
        }
        throw err;
    }
});

router.get("/users", async (req, res) => {
    const users = await User.find({ role: "user" }).select("_id username employeeId");
    res.json(users);
});

router.delete("/user/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // Basic check to see if id is a valid hex string (MongoDB format)
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ message: "Invalid user ID format" });
        }

        const user = await User.findById(id);
        if (!user) return res.status(404).json({ message: "User not found" });

        // Delete all payrolls for this user
        await Payroll.deleteMany({ username: user.username });

        // Delete the user
        await User.findByIdAndDelete(id);

        res.json({ message: "User and associated payrolls deleted" });
    } catch (err) {
        console.error("Delete user error:", err);
        res.status(500).json({ message: "Error deleting user" });
    }
});

module.exports = router;
