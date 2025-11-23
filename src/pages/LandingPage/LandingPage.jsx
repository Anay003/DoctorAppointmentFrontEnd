import React from 'react';
import { useNavigate } from 'react-router-dom';
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <h1 className="landing-title">Doctor Appointment System</h1>

      <div className="button-wrapper">

        <button className="btn" onClick={() => navigate("/register?role=doctor")}>
          Register as Doctor
        </button>

        <button className="btn" onClick={() => navigate("/register?role=patient")}>
          Register as Patient
        </button>

        <button className="btn" onClick={() => navigate("/login?role=doctor")}>
          Login as Doctor
        </button>

        <button className="btn" onClick={() => navigate("/login?role=patient")}>
          Login as Patient
        </button>

        <button className="btn" onClick={() => navigate("/login?role=admin")}>
          Login as Admin
        </button>

      </div>
    </div>
  );
}

export default LandingPage;
