import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import StudentDashboard from "./pages/StudentDashboard";

function AuthenticatedPage({ role, children }) {
  return (
    <ProtectedRoute role={role}>
      <>
        <Navbar />
        {children}
      </>
    </ProtectedRoute>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/admin"
        element={
          <AuthenticatedPage role="admin">
            <AdminDashboard />
          </AuthenticatedPage>
        }
      />

      <Route
        path="/add-student"
        element={
          <AuthenticatedPage role="admin">
            <AddStudent />
          </AuthenticatedPage>
        }
      />

      <Route
        path="/edit-student/:id"
        element={
          <AuthenticatedPage role="admin">
            <EditStudent />
          </AuthenticatedPage>
        }
      />

      <Route
        path="/student"
        element={
          <AuthenticatedPage role="student">
            <StudentDashboard />
          </AuthenticatedPage>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;