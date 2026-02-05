const express = require("express");
const Payroll = require("../models/Payroll");

const router = express.Router();

router.post("/add", async (req, res) => {
    const {
        username,
        empName,
        employeeId: bodyEmployeeId,
        basic,
        allowance,
        deduction,
        tax,
        professionalTax,
        pf,
        leaveDeduction
    } = req.body;

    const totalSalary = basic + allowance - (deduction || 0) - (tax || 0) - (professionalTax || 0) - (pf || 0) - (leaveDeduction || 0);

    // Find associated user to get employeeId (optional but good for history)
    const User = require("../models/User");
    let employeeId = bodyEmployeeId;

    if (!employeeId) {
        const userRecord = await User.findOne({ username });
        if (userRecord) employeeId = userRecord.employeeId;
    }

    const payroll = new Payroll({
        username, // Associate with user
        empName,
        employeeId,
        basic,
        allowance,
        deduction: deduction || 0,
        tax: tax || 0,
        professionalTax: professionalTax || 0,
        pf: pf || 0,
        leaveDeduction: leaveDeduction || 0,
        totalSalary
    });

    await payroll.save();
    res.json({ message: "Payroll Added" });
});

router.get("/all", async (req, res) => {
    const { username, employeeId } = req.query;
    let filter = {};

    if (username || employeeId) {
        const orConditions = [];
        if (username) {
            const regex = new RegExp(`^${username}$`, 'i');
            orConditions.push({ username: regex });
            orConditions.push({ empName: regex });
        }
        if (employeeId) {
            const regex = new RegExp(`^${employeeId}$`, 'i');
            orConditions.push({ employeeId: regex });
            // Also check if the 'username' field happens to store the employeeId
            orConditions.push({ username: regex });
        }

        if (orConditions.length > 0) {
            filter = { $or: orConditions };
        }
    }

    try {
        let data = await Payroll.find(filter).sort({ paymentDate: -1 });

        // If viewing all records (no filter), hide records for users who aren't in the system anymore
        if (!username && !employeeId) {
            const User = require("../models/User");
            const activeUsers = await User.find({ role: "user" }).select("username");
            const activeUsernames = new Set(activeUsers.map(u => u.username));
            data = data.filter(p => activeUsernames.has(p.username));
        }

        res.json(data);
    } catch (err) {
        res.status(500).json({ message: "Error fetching payrolls" });
    }
});

router.delete("/delete/:id", async (req, res) => {
    try {
        await Payroll.findByIdAndDelete(req.params.id);
        res.json({ message: "Payroll Deleted" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting payroll" });
    }
});

module.exports = router;
