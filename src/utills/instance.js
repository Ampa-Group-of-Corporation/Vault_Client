import axios from "axios"

const baseUrl= 'http://192.168.1.2:8080/'
 export const instance=axios.create({
  baseURL:baseUrl
})

