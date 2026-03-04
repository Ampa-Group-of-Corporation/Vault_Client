import axios from "axios";
import Cookies from "universal-cookie";
import { getApiBaseUrl } from "./apiConfig";

// const baseURL = process.env.REACT_APP_API_URL;
// const baseURL = "http://192.168.1.9:8085";
const instance = axios.create({
  baseURL: getApiBaseUrl(),
});

instance.interceptors.request.use(
  (config) => {
    config.baseURL = getApiBaseUrl();
    const cookies = new Cookies();
    const empId = cookies.get("emp_id");
    if (empId) {
      config.headers["Employee-ID"] = empId;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default instance;
