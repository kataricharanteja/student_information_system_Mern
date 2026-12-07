
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";

function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      setError("");

      const data = await apiRequest("/students");

      setStudents(data);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await apiRequest(`/students/${id}`, {
        method: "DELETE"
      });

      setStudents((previous) =>
        previous.filter((student) => student._id !== id)
      );

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container">

      <div className="page-header">

        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage all student records</p>
        </div>

        <Link
          to="/add-student"
          className="primary-btn link-btn"
        >
          + Add Student
        </Link>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <p>Total Students</p>
          <h2>{students.length}</h2>
        </div>

        <div className="stat-card">
          <p>System Status</p>
          <h2>Active</h2>
        </div>

      </div>

      <div className="table-card">

        <h2>Student Records</h2>

        {error && (
          <p className="error">{error}</p>
        )}

        {loading ? (
          <p>Loading students...</p>
        ) : students.length === 0 ? (
          <p>No students found. Click Add Student.</p>
        ) : (

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Grades</th>
                  <th>Attendance</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {students.map((student) => (

                  <tr key={student._id}>

                    <td>
                      <strong>
                        {student.studentId || "N/A"}
                      </strong>
                    </td>

                    <td>{student.name}</td>

                    <td>{student.email}</td>

                    <td>{student.course}</td>

                    <td>{student.grades || "N/A"}</td>

                    <td>
                      {student.attendance ?? 0}%
                    </td>

                    <td>
                      <div className="action-buttons">

                        <Link
                          to={`/edit-student/${student._id}`}
                          className="edit-btn"
                        >
                          Edit
                        </Link>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(student._id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default AdminDashboard;
