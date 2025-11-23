import api, { authHeader } from "./axiosClient";

const patientService = {
  getAllDoctors() {
    return api.get("/Doctor");
  },

  getDoctorDetails(id) {
    return api.get(`/Doctor/${id}`);
  },

  bookAppointment(data) {
    return api.post("/Appointment", data, {
      headers: authHeader()
    });
  },

  getPatientAppointments(patientId) {
    return api.get(`/Appointment/patient/${patientId}`, {
      headers: authHeader()
    });
  }
};

export default patientService;
