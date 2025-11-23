import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/axiosClient";
import "./DoctorSlot.css";

function DoctorSlot() {
    const navigate = useNavigate();
    const doctorId = localStorage.getItem("doctorId");

    const [slot, setSlot] = useState({
        date: "",
        startTime: "",
        endTime: ""
    });

    const handleChange = (e) => {
        setSlot({ ...slot, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            doctorId: parseInt(doctorId),     // Convert time strings to TimeSpan-like strings "hh:mm:00"
            date: slot.date,
            startTime: slot.startTime + ":00",   //backend points expects in form - hh:mm:ss as the datatype in slot is timespan
            endTime: slot.endTime + ":00"
        };

        api.post("/Slots/AddSlot", payload)
            .then(() => {
                alert("Slot added successfully");
                navigate("/doctor/dashboard");
            })
            .catch((err) => {
                console.log("AddSlot error", err.response?.data || err.message);
                alert("Failed to add slot");
            });
    };

    return (
        <div className="slot-container">
            <h2 className="slot-title">Add Available Slot</h2>

            <form className="slot-form" onSubmit={handleSubmit}>
                <input style={{ width: "100%" }} type="date" name="date" value={slot.date} onChange={handleChange} required />

                <input style={{ width: "100%" }} type="time" name="startTime" value={slot.startTime} onChange={handleChange} required />

                <input style={{ width: "100%" }} type="time" name="endTime" value={slot.endTime} onChange={handleChange} required />

                <button className="slot-submit-btn" type="submit">
                    Add Slot
                </button>
            </form>

            <button className="back-btn" onClick={() => navigate("/doctor/dashboard")}>
                Back
            </button>
        </div>
    );
}

export default DoctorSlot;
