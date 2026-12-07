
import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await apiRequest("/students/profile");
        setStudent(data);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchProfile();
  }, []);

  if (error) {
    return <div className="container error">{error}</div>;
  }

  if (!student) {
    return <div className="container">Loading profile...</div>;
  }

  return (
    <div className="container">

      <div className="page-header">
        <div>
          <h1>Student Dashboard</h1>
          <p>Welcome, {student.name}</p>
        </div>
      </div>

      <div className="profile-card">

        <div className="profile-heading">

          <div className="avatar">
            {student.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{student.name}</h2>
            <p>{student.course}</p>
          </div>

        </div>

        <div className="profile-grid">

          <div className="profile-item">
            <span>Roll Number</span>
            <strong>{student.studentId || "Not assigned"}</strong>
          </div>

          <div className="profile-item">
            <span>Username</span>
            <strong>{student.username}</strong>
          </div>

          <div className="profile-item">
            <span>Email</span>
            <strong>{student.email}</strong>
          </div>

          <div className="profile-item">
            <span>Course</span>
            <strong>{student.course}</strong>
          </div>

          <div className="profile-item">
            <span>Grades</span>
            <strong>{student.grades || "Not available"}</strong>
          </div>

          <div className="profile-item">
            <span>Attendance</span>
            <strong>{student.attendance ?? 0}%</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;
