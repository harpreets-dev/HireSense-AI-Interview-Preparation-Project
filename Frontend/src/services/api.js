import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
});

// Attach JWT Token Automatically
api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});


// =======================
// Authentication
// =======================

export const registerUser = (data) => {
    return api.post("/auth/register", data);
};

export const loginUser = (data) => {
    return api.post("/auth/login", data);
};


// =======================
// Interview
// =======================

export const generateInterview = (formData) => {

    return api.post("/interview", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

};


// =======================
// Resume PDF
// =======================

export const downloadResume = (interviewReportId) => {

    return api.post(
        `/interview/resume/pdf/${interviewReportId}`,
        {},
        {
            responseType: "blob",
        }
    );

};

export default api;