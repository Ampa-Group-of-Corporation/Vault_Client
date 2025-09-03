import axios from "axios"

const baseUrl= 'http://192.168.1.2:8085/'
 export const instance=axios.create({
  baseURL:baseUrl
})

export default instance;
