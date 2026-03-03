import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { RiderAuthContext } from "../../context/RiderAuthContext"; 
import "./css/RiderAuth.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const { login } = useContext(RiderAuthContext); 
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/riders/login",
        formData,
        { withCredentials: true } 
      );

      login(res.data.rider); 
      setMessage("Login successful!");

      // Redirect to dashboard
      setTimeout(() => {
        navigate("/rider/dashboard");
      }, 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="rider-auth-container">
      <h2>Rider Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account yet? <a href="./register">Register</a>
      </p>
      {message && <p className="success-msg">{message}</p>}
    </div>
  );
};

export default Login;

