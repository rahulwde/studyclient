import axios from 'axios';
import React from 'react';

const useAxiosregister = () => {
  const axiosSecurereg = axios.create({
    baseURL:"https://study-collab-server.vercel.app"
  })
  return axiosSecurereg
};

export default useAxiosregister;