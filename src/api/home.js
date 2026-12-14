import axios from "axios";

const api = axios.create({
  baseURL: "https://43.201.21.106",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export const getHome = async (offset = 0, limit = 5) => {
  console.log(offset);
  return api.get(`/v1/home?limit=${limit}&offset=${offset}`);
};
