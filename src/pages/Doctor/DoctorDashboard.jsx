import React, { useEffect, useState } from "react";
import api from "../../services/axiosClient";
import { useNavigate } from "react-router-dom";
import "./DoctorDashboard.css";

function DoctorDashboard() {
    const navigate = useNavigate();
    const doctorId = localStorage.getItem("doctorId");

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        loadAppointments();
    }, []);

    const loadAppointments = () => {
        api.get(`/Appointments/doctor/${doctorId}`)
            .then((res) => setAppointments(res.data))
            .catch(() => alert("Failed to load appointments"));
    };

    const updateStatus = (appointmentId, status) => {
        api.post(`/Appointments/update-status/${appointmentId}`, { status })
            .then(() => loadAppointments())
            .catch(() => alert("Action failed"));
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="doctor-container">
            <h2 className="doctor-title">Doctor Dashboard</h2>
            <button className="slot-btn" onClick={() => navigate("/doctor/slots")}>
                Add Available Slots
            </button>

            <button className="logout-btn" onClick={handleLogout}>
                Logout
            </button>

            <h3 className="sub-title">Your Appointments</h3>

            <div className="appointment-list">
                {appointments.length === 0 ? (
                    <p>No Appointments Yet</p>
                ) : (
                    appointments.map((app) => (
                        <div key={app.id} className="appointment-card">
                            <p><strong>Patient:</strong> {app.patientName}</p>
                            <p><strong>Date:</strong> {app.date}</p>
                            <p><strong>Status:</strong> {app.status}</p>

                            {app.status === "Pending" && (
                                <div className="btn-group">
                                    <button className="accept-btn" onClick={() => updateStatus(app.id, "Accepted")}>
                                        Accept
                                    </button>

                                    <button className="reject-btn" onClick={() => updateStatus(app.id, "Rejected")}>
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default DoctorDashboard;
