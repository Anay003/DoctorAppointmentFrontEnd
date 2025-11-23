import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import authService from "../../services/authService";
import "./Login.css";  // your external css

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    // get role from URL like /login?role=doctor
    const role = new URLSearchParams(location.search).get("role");

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (role === "doctor") {
            authService.loginDoctor(form)
                .then(() => navigate("/doctor/dashboard"))
                .catch(() => alert("Invalid doctor credentials"));
        }
        else if (role === "patient") {
            authService.loginPatient(form)
                .then(() => navigate("/patient/dashboard"))
                .catch(() => alert("Invalid patient credentials"));
        }
        else if (role === "admin") {
            authService.loginAdmin(form)
                .then(() => navigate("/admin/dashboard"))
                .catch(() => alert("Invalid admin credentials"));
                console.log(localStorage.getItem("token"));
                console.log(localStorage.getItem("role"));
        }
        else {
            alert("Invalid role in URL");
        }
    };

    return (
        <div className="login-container">
            <h2 className="login-title">Login as {role?.toUpperCase()}</h2>

            <input className="login-input" type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />

            <input className="login-input" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />

            <button className="login-btn" onClick={handleSubmit}>
                Login
            </button>
        </div>
    );
}

export default Login;
