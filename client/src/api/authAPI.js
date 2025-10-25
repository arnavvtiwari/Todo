import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api", // change later if needed
  withCredentials: true,
});

export const loginUser = async (data) => {
  const res = await API.post("/auth/login", data);
  return res.data;
};

export const signupUser = async (data) => {
  const res = await API.post("/auth/register", data);
  return res.data;
};
