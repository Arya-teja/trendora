import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, //http://localhost:2000
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});

api.interceptors.response.use(
  (Response) => Response,
  (error) => {
    console.error("[API ERROR]", error.response || error.message);

    return Promise.reject(error);
  }
);
export default api;
