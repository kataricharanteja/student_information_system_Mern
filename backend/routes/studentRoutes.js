
const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
  getMyProfile
} = require("../controllers/studentController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

// Student's own profile
router.get("/profile", protect, getMyProfile);

// Admin operations
router.post("/", protect, adminOnly, addStudent);
router.get("/", protect, adminOnly, getStudents);
router.put("/:id", protect, adminOnly, updateStudent);
router.delete("/:id", protect, adminOnly, deleteStudent);

module.exports = router;
