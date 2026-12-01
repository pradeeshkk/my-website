
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Registration() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );

    const email = formData.email.trim().toLowerCase();

    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      alert("This email is already registered. Please login.");
      navigate("/login");
      return;
    }

    const newUser = {
      ...formData,
      email
    };

    users.push(newUser);

    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(users)
    );

    localStorage.setItem("currentUserEmail", email);

    navigate("/details");
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>Create Account</h1>
        <p>Register to get started</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <button type="submit" className="register-btn">
            Register Now
          </button>
        </form>

        <p>
          Already registered?{" "}
          <span
            className="link"
            onClick={() => navigate("/login")}
          >
            Login Here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Registration;
