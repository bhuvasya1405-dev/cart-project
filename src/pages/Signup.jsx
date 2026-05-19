import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signup, clearError } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Signup() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const error = useSelector((state) => state.auth.error);

  const [successMessage, setSuccessMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {

    dispatch(clearError());

    setSuccessMessage("");

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const validatePassword = (password) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !form.fullName ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      setSuccessMessage("All fields are required");
      return;
    }

    if (!validateEmail(form.email)) {
      setSuccessMessage("Invalid email format");
      return;
    }

    if (!validatePassword(form.password)) {
      setSuccessMessage(
        "Password must be 8+ chars, include uppercase, lowercase, number & special char"
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setSuccessMessage("Passwords do not match");
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(
      (u) =>
        u.email.toLowerCase() ===
        form.email.toLowerCase()
    );

    if (exists) {
      setSuccessMessage(
        "User already exists with this email"
      );
      return;
    }

    dispatch(signup(form));
    setSuccessMessage("Signup successful!");

    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (

    <div className="auth-container">

      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
        />

        <button type="submit">
          Signup
        </button>

      </form>

      {successMessage && (
        <p className="message">
          {successMessage}
        </p>
      )}

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <p>
        Already have an account?{" "}

        <span
          style={{
            color: "blue",
            cursor: "pointer"
          }}
          onClick={() => navigate("/")}
        >
          Login
        </span>

      </p>

    </div>
  );
}