import axios from "axios";
import Cookies from "universal-cookie";
import { getApiBaseUrl } from "./apiConfig";

const instance = axios.create({
  baseURL: getApiBaseUrl(),
});

instance.interceptors.request.use(
  (config) => {
    const cookies = new Cookies();
    const empId = cookies.get("emp_id");
    if (empId) {
      config.headers["Employee-ID"] = empId;
    }
    config.headers["Content-Type"] = "application/json";
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default instance;

// import axios from "axios"

// const baseUrl= 'http://192.168.1.64:8085/'
// // const baseUrl= 'https://5231bc6f2ddc.ngrok-free.app/'
//  const instance=axios.create({
//   baseURL:baseUrl,
//   headers:{
//     "Content-Type":"application/json",
//     "ngrok-skip-browser-warning": "true",
//   }
// })
 
// export default instance
