import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { setAuthToken } from "../../services/axiosClient";
import "./AdminLogin.css";

function AdminLogin() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        api.post("/Admin/login", form)
            .then((res) => {
                const token = res.data.token;
                setAuthToken(token);
                localStorage.setItem("role", "admin");

                alert("Admin Login Successful");
                navigate("/admin/dashboard");
            })
            .catch(() => alert("Invalid credentials"));
    };

    return (
        <div className="admin-login-container">
            <h2 className="admin-title">Admin Login</h2>

            <input className="admin-input" type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />

            <input className="admin-input" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />

            <button className="admin-btn" onClick={handleSubmit}>Login</button>
        </div>
    );
}

export default AdminLogin;
