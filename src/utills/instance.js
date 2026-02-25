import axios from "axios";
import Cookies from "universal-cookie";

// const baseURL = process.env.REACT_APP_API_URL;
const baseURL = "http://192.168.1.3:8085";
// const instance = axios.create({
//   baseURL: baseURL,
// });

const instance = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

// instance.interceptors.request.use(
//   (config) => {
//     const cookies = new Cookies();
//     const empId = cookies.get("emp_id");

//     if (empId) {
//       config.headers["Employee-ID"] = empId;
//     }

//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   },
// );

export default instance;
