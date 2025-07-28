import axios from 'axios';
import React from 'react';

const useAxiosregister = () => {
  const axiosSecurereg = axios.create({
    baseURL:"http://localhost:5000"
  })
  return axiosSecurereg
};

export default useAxiosregister;