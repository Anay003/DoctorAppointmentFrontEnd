import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage/LandingPage";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import DoctorDashboard from "./pages/Doctor/DoctorDashboard";
import DoctorSlot from "./pages/Doctor/DoctorSlot";
import PatientDashboard from "./pages/Patient/PatientDashboard";



function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/slots" element={<DoctorSlot />} />

        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        {/* <Route path="/patient/doctor/:id" element={<DoctorDetails />} />  */}

      </Routes>
    </BrowserRouter>
  );
}

export default App;
