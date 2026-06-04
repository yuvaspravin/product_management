import apiClient from "../api/client";

export const loginRequest = async ({ username, password }) => {
  const { data } = await apiClient.post("/auth/login", {
    username,
    password,
  });
  return data;
};
