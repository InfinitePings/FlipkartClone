import axiosInstance from "./axiosInstance";

export const getAllProducts = () => {
  return axiosInstance.get("/products");
};
