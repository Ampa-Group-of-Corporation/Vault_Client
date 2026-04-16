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

import axios from "axios";
import { getApiBaseUrl } from "./apiConfig";

const instance = axios.create({
  baseURL: getApiBaseUrl(),
  // headers: {
  //   "Content-Type": "application/json",
  //   "ngrok-skip-browser-warning": "true",
  // },
});

instance.interceptors.request.use(
  (config) => {
    config.baseURL = getApiBaseUrl();
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;
