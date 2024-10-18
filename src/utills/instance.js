

import axios from "axios"

// const baseUrl= 'http://192.168.1.100:8080/'
// const baseUrl= 'http://192.168.1.4:8080/'
const baseUrl='http://localhost:8080'
 export const instance=axios.create({
  baseURL:baseUrl
})

