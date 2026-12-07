import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar">
      <h2>Student Information System</h2>

      <div className="nav-actions">
        <span className="role-badge">{role?.toUpperCase()}</span>
        <button type="button" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;