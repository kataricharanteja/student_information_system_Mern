
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["admin", "student"],
      default: "student"
    },

    studentId: {
      type: String,
      trim: true,
      required: function () {
        return this.role === "student";
      },
      unique: true,
      sparse: true
    },

    name: {
      type: String,
      trim: true
    },

    email: {
      type: String,
      trim: true
    },

    course: {
      type: String
    },

    grades: {
      type: String
    },

    attendance: {
      type: Number,
      min: 0,
      max: 100
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
