import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchTodos = async () => {
  const res = await API.get("/todos/list");
  return res.data;
};

export const createTodo = async (data) => {
  const res = await API.post("/todos/create", data);
  return res.data;
};
