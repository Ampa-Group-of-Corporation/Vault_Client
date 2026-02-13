import axios from "axios";

// const baseUrl= process.env.REACT_APP_BASE_URL
const baseUrl = "/api/";
// const baseUrl = "http://192.168.1.5:8085/"
const instance = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

export default instance;
