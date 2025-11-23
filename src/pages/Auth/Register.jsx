import React, { useState } from "react";
import authService from "../../services/authService";
import { useNavigate, useLocation } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = new URLSearchParams(location.search).get("role");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    specialization: "",
    phoneNumber: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (role === "doctor") {
      authService.registerDoctor(form)
        .then(() => navigate(`/login?role=doctor`))
        .catch(() => alert("Doctor registration failed"));
    }
    else if (role === "patient") {
      authService.registerPatient(form)
        .then(() => navigate(`/login?role=patient`))
        .catch(() => alert("Patient registration failed"));
    }
    else {
      alert("Invalid role in URL");
    }
  };

  return (
    <div className="auth-container">
      <h2>Register as {role?.toUpperCase()}</h2>

      <input className="auth-input" type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />

      <input className="auth-input" type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />

      <input className="auth-input" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />

      {/* Doctor Inputs */}
      {role === "doctor" && (
        <input className="auth-input" type="text" name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} />
      )}

      {/* Patient Inputs */}
      {role === "patient" && (
        <input className="auth-input" type="text" name="phoneNumber" placeholder="Phone Number" value={form.phoneNumber} onChange={handleChange} />
      )}

      <button className="auth-button" onClick={handleSubmit}>Register</button>
    </div>
  );
}

export default Register;
