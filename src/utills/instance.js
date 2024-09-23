

import axios from "axios"

const baseUrl= 'http://192.168.1.100:8080/api/'
 export const instance=axios.create({
  baseURL:baseUrl
})

