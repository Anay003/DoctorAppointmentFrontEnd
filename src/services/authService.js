import api, { setAuthToken } from "./axiosClient";

const authService = {
    registerDoctor(data) {
        return api.post("/Doctor/register", data);
    },

    registerPatient(data) {
        return api.post("/Patient/register", data);
    },

    loginAdmin(credentials) {
        return api.post("/Admin/login", credentials)
            .then((res) => {
                if (!res || !res.data) {
                    alert("Error in admin login");
                    return "Error Occurred";
                }

                const token = res.data.token;

                setAuthToken(token);
                localStorage.setItem("role", "Admin"); 
                localStorage.setItem("adminId", res.data.adminId);

                return res.data;
            });
    },

    loginDoctor(credentials) {
    return api.post("/Doctor/login", credentials)
        .then((res) => {
            if (!res || !res.data) {
                alert('Error in doctor login');
                return("Error Occured");
            }

            const token = res.data.token;  

            setAuthToken(token);
            localStorage.setItem("role", "doctor");
            localStorage.setItem("doctorId", res.data.doctorId);

            return res.data;
        });
    },

    loginPatient(credentials) {
    return api.post("/Patient/login", credentials)
        .then((res) => {
            if (!res || !res.data) {
                alert('Error in patient login');
                return("Error occured");
            }

            const token = res.data.token;

            setAuthToken(token);
            localStorage.setItem("role", "patient");
            localStorage.setItem("patientId", res.data.patientId);

            return res.data;
        });
    }
}

export default authService;
