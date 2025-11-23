import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";
import api from "../../services/axiosClient";

function AdminDashboard() {
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        api.get("/Appointments/all-appointments")
            .then((res) => setAppointments(res.data))
            .catch((err) => console.log("Error loading appointments:", err));
    }, []);

    return (
        <div className="admin-container">
            <h1 className="admin-title">Admin Dashboard</h1>

            <div className="admin-card-container">
                {appointments.length === 0 ? (
                    <p>No appointments found</p>
                ) : (
                    appointments.map((a) => (
                        <div className="admin-card" key={a.id}>
                            <h3>{a.doctorName}</h3>
                            <p><strong>Specialization:</strong> {a.specialization}</p>
                            <p><strong>Patient:</strong> {a.patientName}</p>
                            <p><strong>Slot:</strong> {a.slotTime}</p>
                            <p><strong>Status:</strong> {a.status}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;
