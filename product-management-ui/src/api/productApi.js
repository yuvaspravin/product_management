import axios from "axios";

const productApi = axios.create({
  baseURL: "http://localhost:5174/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default productApi;
