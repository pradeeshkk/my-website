
import { useNavigate } from "react-router-dom";

function Details() {
  const navigate = useNavigate();

  const email = localStorage.getItem("currentUserEmail");

  const users = JSON.parse(
    localStorage.getItem("registeredUsers") || "[]"
  );

  const user = users.find((u) => u.email === email);

  if (!user) {
    return (
      <div className="form-container">
        <div className="form-card">
          <h2>Please Login First</h2>
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("currentUserEmail");
    navigate("/");
  };

  return (
    <div className="form-container">
      <div className="details-card">
        <h1>Welcome, {user.name}!</h1>
        <h2>Your Profile Details</h2>

        <div className="detail-row">
          <strong>Name:</strong>
          <span>{user.name}</span>
        </div>

        <div className="detail-row">
          <strong>Email:</strong>
          <span>{user.email}</span>
        </div>

        <div className="detail-row">
          <strong>Phone:</strong>
          <span>{user.phone}</span>
        </div>

        <button
          className="register-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Details;
