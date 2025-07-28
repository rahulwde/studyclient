import axios from 'axios';
import React, { use } from 'react';
import { AuthContext } from '../components/Context/AuthContext';
const axiosSecure = axios.create({
  baseURL:"http://localhost:5000"
})
const useAxiosSecure = () => {
 const {user} = use(AuthContext)
   axiosSecure.interceptors.request.use(config=>{
     config.headers.Authorization = `Bearer ${user.accessToken}`
  
    return config
  },
error=>{
  Promise.reject(error)
}
)
  return  axiosSecure
};

export default useAxiosSecure;