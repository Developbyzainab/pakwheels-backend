// import express from "express";
// import multer from "multer";
// import { registerCustomer, getCustomers } from "../controllers/customerController.js";

// const router = express.Router();

// // Multer config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
// });
// const upload = multer({ storage });

// // Routes
// router.post("/register", upload.single("image"), registerCustomer);
// router.get("/all", getCustomers);

// export default router;



const express = require("express");
const router = express.Router();
const { signup, signin } = require("../controllers/authController");

router.post("/signup", signup);
router.post("/signin", signin);

module.exports = router;
