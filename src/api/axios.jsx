import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://localhost:7269/api', // change to your backend URL
});

instance.interceptors.request.use(config => {
  // Do not add Authorization header for login or register endpoints
  const noAuthEndpoints = ['/auth/login', '/auth/register'];
  const isNoAuth = noAuthEndpoints.some(endpoint => config.url && config.url.includes(endpoint));
  if (!isNoAuth) {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;
