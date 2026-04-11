const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // BASIC
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },

    image: {
      url: String,
      public_id: String
    },

    // PERSONAL
    phone: String,
    location: String,

    // WORK
    employeeID: String,
    department: String,
    joiningDate: Date,

    // EDUCATION
    course: String,
    college: String,
    passingYear: String,

    // EXPERIENCE
    company: String,
    roleExp: String,
    experienceYears: String,

    // BANK
    bankName: String,
    accountNumber: String,
    ifsc: String,
    accountHolder: String,

    // DOCUMENTS
    aadhar: String,
    pan: String,
    isVerified: {
    type: Boolean,
    default: false  
  }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);