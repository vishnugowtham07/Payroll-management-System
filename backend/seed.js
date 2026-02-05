const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/payrollDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const seedUser = async () => {
    // Check if admin already exists
    const existingUser = await User.findOne({ username: "admin" });
    if (existingUser) {
        console.log("Admin user already exists");
        mongoose.disconnect();
        return;
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);
    const user = new User({
        username: "admin",
        password: hashedPassword,
        role: "admin"
    });
    await user.save();
    console.log("Admin user created successfully");
    mongoose.disconnect();
};

seedUser();
