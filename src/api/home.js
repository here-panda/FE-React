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

export const getHome = async ({ offset = 0, limit = 5, category = null }) => {
  const resource = `/v1/home?limit=${limit}&offset=${offset}`;
  const categoryResource = category ? `&category=${category}` : "";

  return api.get(resource + categoryResource);
};

export const getLikedList = async () => {
  const result = await api.get(`/v1/me/favorites`);
  return result;
};

export const getSearch = async (name) => {
  const result = await api.get(`/v1/products?q=${name}`);
  return result;
};

export const getProductDetail = async (id) => {
  const result = await api.get(`/v1/products/${id}`);
  return result;
};

export const updateLikedItem = async (id) => {
  const result = await api.put(`/v1/me/favorites/${id}`);
  return result;
};

export const deleteLikedItem = async (id) => {
  const result = await api.delete(`/v1/me/favorites/${id}`);
  return result;
};
