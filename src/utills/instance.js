import axios from "axios"
 
const baseUrl= 'http://192.168.1.35:8085/'
// const baseUrl= 'https://5231bc6f2ddc.ngrok-free.app/'
 const instance=axios.create({
  baseURL:baseUrl,
  headers:{
    "Content-Type":"application/json",
    "ngrok-skip-browser-warning": "true",
  }
})
 
export default instance