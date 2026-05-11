import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5203/api/auth"
});

export default api;