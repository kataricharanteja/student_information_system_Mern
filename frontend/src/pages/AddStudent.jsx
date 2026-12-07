import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";

const fields = [
  { name: "username", label: "Username", placeholder: "Enter username", required: true },
  { name: "password", label: "Password", type: "password", placeholder: "Enter password", required: true },
  { name: "studentId", label: "Roll Number", placeholder: "STU001", required: true },
  { name: "name", label: "Full Name", placeholder: "Enter full name", required: true },
  { name: "email", label: "Email", type: "email", placeholder: "student@gmail.com", required: true },
  { name: "course", label: "Course", placeholder: "B.Tech CSE", required: true },
  { name: "grades", label: "Grades", placeholder: "A Grade" },
  { name: "attendance", label: "Attendance (%)", type: "number", placeholder: "95", min: 0, max: 100, required: true }
];

const requiredFields = ["username", "password", "studentId", "name", "email", "course", "attendance"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(formData) {
  const errors = {};

  for (const name of requiredFields) {
    if (!String(formData[name] ?? "").trim()) {
      errors[name] = "This field is required.";
    }
  }

  if (formData.email.trim() && !emailPattern.test(formData.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (formData.attendance.trim()) {
    const attendance = Number(formData.attendance);
    if (!Number.isFinite(attendance) || attendance < 0 || attendance > 100) {
      errors.attendance = "Enter a number from 0 to 100.";
    }
  }

  return errors;
}

function AddStudent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    studentId: "",
    name: "",
    email: "",
    course: "",
    grades: "",
    attendance: ""
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setFieldErrors((previous) => ({ ...previous, [name]: "" }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const validationErrors = validateForm(formData);
    setFieldErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setError("Please correct the highlighted fields.");
      return;
    }

    setLoading(true);
    try {
      await apiRequest("/students", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          username: formData.username.trim(),
          studentId: formData.studentId.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          course: formData.course.trim(),
          grades: formData.grades.trim(),
          attendance: Number(formData.attendance)
        })
      });

      navigate("/admin");
    } catch (requestError) {
      setError(requestError.message);
      setFieldErrors(requestError.data?.errors || {});
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container form-container">
      <h1>Add New Student</h1>
      <p>Enter student information below.</p>

      {error && <p className="error" role="alert">{error}</p>}

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {fields.map(({ name, label, type = "text", placeholder, min, max, required }) => {
            const fieldError = fieldErrors[name];
            const errorId = `${name}-error`;

            return (
              <div className="form-field" key={name}>
                <label htmlFor={name}>
                  {label}{required && <span className="required-mark"> *</span>}
                </label>
                <input
                  id={name}
                  name={name}
                  type={type}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  min={min}
                  max={max}
                  required={required}
                  aria-invalid={Boolean(fieldError)}
                  aria-describedby={fieldError ? errorId : undefined}
                />
                {fieldError && <p className="field-error" id={errorId}>{fieldError}</p>}
              </div>
            );
          })}
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Adding Student..." : "Add Student"}
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigate("/admin")} disabled={loading}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddStudent;