import axios from "axios"

const baseUrl= 'http://192.168.1.35:8085/'
 const instance=axios.create({
  baseURL:baseUrl
})

export default instance