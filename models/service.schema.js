const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  skillCategory: {
    type: String,
  },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    requred: true,
  },
  address: {
    type: String,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
});

const Provider = mongoose.model("Service", serviceSchema);

module.exports = Provider;
