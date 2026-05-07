const express = require("express");
const router = express.Router();

const User = require("../models/User");

// REGISTER
router.post("/register", async (req, res) => {

  try {

    const { email } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({
        success:false,
        message:"User already exists"
      });
    }

    const user = new User(req.body);

    await user.save();

    res.json({
      success:true,
      message:"User registered successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success:false,
      message:"Server error"
    });

  }

});

module.exports = router;