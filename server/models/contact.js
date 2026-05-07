const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({

  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  company: String,
  subject: String,
  message: String,
  interest: String

},{
  timestamps:true
});

module.exports = mongoose.model("Contact", contactSchema);