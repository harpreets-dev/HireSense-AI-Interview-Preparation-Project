import axios from "axios";

const api = axios.create({
    baseURL: "https://hiresense-backend-vcol.onrender.com/api",
    withCredentials: true,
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

export const logoutUser = () => {
    return api.post("/auth/logout");
};

export const getCurrentUser = () => {
    return api.get("/auth/get-me");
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

export const getInterviewReport = (id) => {
    return api.get(`/interview/report/${id}`);
};

export const getAllInterviewReports = () => {
    return api.get("/interview");
};

export const deleteInterviewReport = (id) => {
    return api.delete(`/interview/${id}`);
};

export default api;
