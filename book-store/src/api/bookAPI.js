import axios from "axios";

const API_BASE = "https://api.itbook.store/1.0";

export const getNewBooks = () => axios.get(`${API_BASE}/new`);
export const getBookByIsbn = (isbn) => axios.get(`${API_BASE}/books/${isbn}`);
export const searchBooks = (query, page = 1) =>
  axios.get(`${API_BASE}/search/${query}/${page}`);