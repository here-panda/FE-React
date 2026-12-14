import axios from "axios";

const api = axios.create({
  baseURL: "https://43.201.21.106",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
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
  return api.get(`/v1/home?limit=${limit}&offset=${offset}`);
};

export const updateLikedItem = async (id) => {
  const result = await api.put(`/v1/me/favorites/${id}`);
  return result;
};
