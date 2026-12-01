
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to My Website</h1>
        <p>Create an account or log in to continue.</p>

        <div className="home-buttons">
          <button
            className="register-btn"
            onClick={() => navigate("/register")}
          >
            Register
          </button>

          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
