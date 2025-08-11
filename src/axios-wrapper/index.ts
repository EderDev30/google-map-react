import axios from 'axios'

export const axiosWrapper = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});