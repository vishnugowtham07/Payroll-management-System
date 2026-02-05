const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username: String,
    employeeId: { type: String, unique: true },
    password: { type: String, select: false },
    role: String
});

module.exports = mongoose.model("User", UserSchema);
