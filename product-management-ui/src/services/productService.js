import productApi from "../api/productApi";

export const getProducts = () => productApi.get("/products");

export const createProduct = (data) => productApi.post("/products", data);

export const updateProduct = (id, data) =>
  productApi.put(`/products/${id}`, data);

export const deleteProduct = (id) => productApi.delete(`/products/${id}`);
