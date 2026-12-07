import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api";

const fields = [
  { name: "studentId", label: "Roll Number", required: true },
  { name: "name", label: "Full Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "course", label: "Course", required: true },
  { name: "grades", label: "Grades" },
  { name: "attendance", label: "Attendance (%)", type: "number", min: 0, max: 100, required: true }
];
const requiredFields = ["studentId", "name", "email", "course", "attendance"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(formData) {
  const errors = {};

  for (const name of requiredFields) {
    if (!String(formData[name] ?? "").trim()) {
      errors[name] = "This field is required.";
    }
  }

  if (String(formData.email).trim() && !emailPattern.test(String(formData.email).trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (String(formData.attendance).trim()) {
    const attendance = Number(formData.attendance);
    if (!Number.isFinite(attendance) || attendance < 0 || attendance > 100) {
      errors.attendance = "Enter a number from 0 to 100.";
    }
  }

  return errors;
}

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    email: "",
    course: "",
    grades: "",
    attendance: ""
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const students = await apiRequest("/students");
        const student = students.find((item) => item._id === id);

        if (!student) {
          throw new Error("Student not found");
        }

        setFormData({
          studentId: student.studentId || "",
          name: student.name || "",
          email: student.email || "",
          course: student.course || "",
          grades: student.grades || "",
          attendance: student.attendance ?? ""
        });
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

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

    setSaving(true);
    try {
      await apiRequest(`/students/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          ...formData,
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
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container form-container">
      <h1>Edit Student</h1>

      {error && <p className="error" role="alert">{error}</p>}

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {fields.map(({ name, label, type = "text", min, max, required }) => {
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
                  min={min}
                  max={max}
                  value={formData[name]}
                  onChange={handleChange}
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
          <button type="submit" className="primary-btn" disabled={saving}>
            {saving ? "Saving..." : "Update Student"}
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigate("/admin")} disabled={saving}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditStudent;