const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  firstName:String,
  lastName:String,
  email:String,
  password:String,
  companyName:String,
  jobTitle:String

},{
  timestamps:true
});

module.exports = mongoose.model("User", userSchema);