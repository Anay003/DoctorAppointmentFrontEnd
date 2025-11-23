import React, { useEffect, useState } from "react";
import api from "../../services/axiosClient";
import "./PatientDashboard.css";

function PatientDashboard() {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [slots, setSlots] = useState([]);

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = () => {
        api.get("/Doctor")
            .then(res => setDoctors(res.data))
            .catch(() => alert("Failed to load doctors"));
    };

    const viewSlots = (doctorId) => {
        setSelectedDoctor(doctorId);
        api.get(`/Slots/${doctorId}`) 
            .then(res => setSlots(res.data))
            .catch(() => alert("Failed to load slots"));
    };

    const bookSlot = (slotId) => {
        const patientId = localStorage.getItem("patientId");
        api.post("/Appointments/book", { patientId, slotId })
            .then(() => alert("Appointment booked!"))
            .catch(() => alert("Failed to book slot"));
    };

    return (
        <div className="patient-container">
            <h2 className="title">Patient Dashboard</h2>

            <h3>Doctors List</h3>
            <div className="doctor-list">
                {doctors.map(doc => (
                    <div key={doc.id} className="doctor-card">
                        <p><strong>Name:</strong> {doc.name}</p>
                        <p><strong>Specialization:</strong> {doc.specialization}</p>
                        <button onClick={() => viewSlots(doc.id)}>View Slots</button>
                    </div>
                ))}
            </div>

            {selectedDoctor && (
                <div className="slot-list">
                    <h3>Available Slots</h3>
                    {slots.length === 0 ? <p>No Slots Available</p> : (
                        slots.map(slot => (
                            <div key={slot.id} className="slot-card">
                                <p>{slot.date} | {slot.startTime} - {slot.endTime}</p>
                                <button onClick={() => bookSlot(slot.id)}>Book</button>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

export default PatientDashboard;
