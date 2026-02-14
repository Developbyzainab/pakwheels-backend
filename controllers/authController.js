// import Customer from "../model/customer.js";

// export const registerCustomer = async (req, res) => {
//   try {
//     const { companyName, guestName, roomNumber, mealType } = req.body;

//     if (!companyName || !guestName || !roomNumber || !mealType) {
//       return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     const customer = new Customer({
//       companyName,
//       guestName,
//       roomNumber,
//       mealType,
//       image: req.file ? req.file.filename : null,
//     });

//     await customer.save();

//     res.status(201).json({ success: true, customer });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: "Server error", error: error.message });
//   }
// };

// export const getCustomers = async (req, res) => {
//   try {
//     const customers = await Customer.find().sort({ createdAt: -1 });
//     res.status(200).json({ success: true, customers });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Server error", error: error.message });
//   }
// };


const User = require("../models/User");
const jwt = require("jsonwebtoken");

// SIGNUP
const signup = async (req, res) => {
  try {
    const { fullName, email, password, mobile } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "Email already exists" });

    const user = await User.create({ fullName, email, password, mobile });
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// SIGNIN
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Optional JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({ message: "Login successful", token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { signup, signin };
