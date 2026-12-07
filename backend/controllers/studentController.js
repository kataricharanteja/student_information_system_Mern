const User = require("../models/User");
const bcrypt = require("bcryptjs");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sendValidationError = (res, errors) =>
  res.status(400).json({
    message: "Please correct the highlighted fields.",
    errors
  });

const getAttendance = (value, errors) => {
  if (value === undefined || value === null || String(value).trim() === "") {
    errors.attendance = "Attendance is required.";
    return undefined;
  }

  const attendance = Number(value);
  if (!Number.isFinite(attendance) || attendance < 0 || attendance > 100) {
    errors.attendance = "Enter a number from 0 to 100.";
    return undefined;
  }

  return attendance;
};

// ADD STUDENT
const addStudent = async (req, res) => {
  try {
    const body = req.body || {};
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const studentId = typeof body.studentId === "string" ? body.studentId.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const course = typeof body.course === "string" ? body.course.trim() : "";
    const grades = typeof body.grades === "string" ? body.grades.trim() : "";

    const errors = {};
    if (!username) errors.username = "Username is required.";
    if (!password.trim()) errors.password = "Password is required.";
    if (!studentId) errors.studentId = "Roll Number is required.";
    if (!name) errors.name = "Full Name is required.";
    if (!email) errors.email = "Email is required.";
    else if (!emailPattern.test(email)) errors.email = "Enter a valid email address.";
    if (!course) errors.course = "Course is required.";

    const attendance = getAttendance(body.attendance, errors);
    if (Object.keys(errors).length > 0) {
      return sendValidationError(res, errors);
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(409).json({
        message: "Username already exists.",
        errors: { username: "This username is already in use." }
      });
    }

    const existingStudent = await User.findOne({ studentId });
    if (existingStudent) {
      return res.status(409).json({
        message: "Roll Number already exists.",
        errors: { studentId: "This Roll Number is already in use." }
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const student = await User.create({
      username,
      password: hashedPassword,
      role: "student",
      studentId,
      name,
      email,
      course,
      grades,
      attendance
    });

    return res.status(201).json({
      message: "Student added successfully",
      student: {
        _id: student._id,
        username: student.username,
        studentId: student.studentId,
        name: student.name,
        email: student.email,
        course: student.course,
        grades: student.grades,
        attendance: student.attendance
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];
      const isRollNumber = duplicateField === "studentId";
      return res.status(409).json({
        message: isRollNumber ? "Roll Number already exists." : "Username already exists.",
        errors: {
          [isRollNumber ? "studentId" : "username"]: isRollNumber
            ? "This Roll Number is already in use."
            : "This username is already in use."
        }
      });
    }

    if (error.name === "ValidationError") {
      const errors = Object.fromEntries(
        Object.entries(error.errors).map(([field, detail]) => [field, detail.message])
      );
      return sendValidationError(res, errors);
    }

    return res.status(500).json({ message: error.message });
  }
};

// GET ALL STUDENTS
const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password");
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE STUDENT
const updateStudent = async (req, res) => {
  try {
    const body = req.body || {};
    const studentId = typeof body.studentId === "string" ? body.studentId.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const course = typeof body.course === "string" ? body.course.trim() : "";
    const grades = typeof body.grades === "string" ? body.grades.trim() : "";

    const errors = {};
    if (!studentId) errors.studentId = "Roll Number is required.";
    if (!name) errors.name = "Full Name is required.";
    if (!email) errors.email = "Email is required.";
    else if (!emailPattern.test(email)) errors.email = "Enter a valid email address.";
    if (!course) errors.course = "Course is required.";

    const attendance = getAttendance(body.attendance, errors);
    if (Object.keys(errors).length > 0) {
      return sendValidationError(res, errors);
    }

    const existingStudent = await User.findOne({
      studentId,
      _id: { $ne: req.params.id }
    });
    if (existingStudent) {
      return res.status(409).json({
        message: "Roll Number already exists.",
        errors: { studentId: "This Roll Number is already in use." }
      });
    }

    const student = await User.findOneAndUpdate(
      { _id: req.params.id, role: "student" },
      { studentId, name, email, course, grades, attendance },
      { new: true, runValidators: true }
    ).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({
      message: "Student updated successfully",
      student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Roll Number already exists.",
        errors: { studentId: "This Roll Number is already in use." }
      });
    }

    if (error.name === "ValidationError") {
      const errors = Object.fromEntries(
        Object.entries(error.errors).map(([field, detail]) => [field, detail.message])
      );
      return sendValidationError(res, errors);
    }

    return res.status(500).json({ message: error.message });
  }
};

// DELETE STUDENT
const deleteStudent = async (req, res) => {
  try {
    const student = await User.findOneAndDelete({
      _id: req.params.id,
      role: "student"
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// STUDENT PROFILE
const getMyProfile = async (req, res) => {
  try {
    const student = await User.findOne({
      _id: req.user._id,
      role: "student"
    }).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
  getMyProfile
};