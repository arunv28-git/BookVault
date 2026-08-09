import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// Request interceptor to attach JWT token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// User Auth APIs
export const registerUser = (userData) => API.post("/users/register", userData);
export const loginUser = (credentials) => API.post("/users/login", credentials);

// Book APIs
export const getAllBooks = () => API.get("/books");
export const getBookById = (id) => API.get(`/books/${id}`);
export const addBook = (bookData) => API.post("/books", bookData);
export const updateBook = (id, bookData) => API.put(`/books/${id}`, bookData);
export const deleteBook = (id) => API.delete(`/books/${id}`);

export default API;
