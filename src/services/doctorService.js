import api, { authHeader } from "./axiosClient";

const doctorService = {
  getAllDoctors() {
    return api.get("/Doctor");
  },

  getDoctorById(id) {
    return api.get(`/Doctor/${id}`, {
      headers: authHeader()
    });
  },

  addSlot(slotData) {
    return api.post("/Doctor/add-slot", slotData, {
      headers: authHeader()
    });
  },

  getDoctorAppointments(doctorId) {
    return api.get(`/Appointment/doctor/${doctorId}`, {
      headers: authHeader()
    });
  },

  updateAppointmentStatus(appointmentId, status) {
    return api.put(
      `/Appointment/${appointmentId}`,
      { status },
      { headers: authHeader() }
    );
  }
};

export default doctorService;
