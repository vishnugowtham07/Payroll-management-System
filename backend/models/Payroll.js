const mongoose = require("mongoose");

const PayrollSchema = new mongoose.Schema({
    username: String,
    empName: String,
    employeeId: String,
    basic: Number,
    allowance: Number,
    deduction: Number, // General Deduction (Other)
    tax: Number,
    professionalTax: Number,
    pf: Number,
    leaveDeduction: Number,
    totalSalary: Number,
    paymentDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payroll", PayrollSchema);
