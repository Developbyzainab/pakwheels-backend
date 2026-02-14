// import mongoose from "mongoose";

// const customerSchema = new mongoose.Schema({
//   companyName: { type: String, required: true },
//   guestName: { type: String, required: true },
//   roomNumber: { type: String, required: true },
//   mealType: { type: String, required: true },
//   image: { type: String },
//   createdAt: { type: Date, default: Date.now },
// });

// export default mongoose.model("Customer", customerSchema);

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mobile: { type: String },
});

// Encrypt password before saving
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
module.exports = User;
