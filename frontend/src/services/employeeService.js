import axios from "axios";

// Vite automatically swaps this out depending on if you are running 'dev' or 'build'
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const API = `${BASE_URL}/api/employees`;

const authHeaders = (token) => ({ Authorization: `Bearer ${token}` });
const getToken    = ()      => localStorage.getItem("token");

export const getEmployees    = ()        => axios.get(API,              { headers: authHeaders(getToken()) });
export const createEmployee  = (data)    => axios.post(API, data,        { headers: authHeaders(getToken()) });
export const updateEmployee  = (id, data)=> axios.put(`${API}/${id}`, data, { headers: authHeaders(getToken()) });
export const deleteEmployee  = (id)      => axios.delete(`${API}/${id}`,{ headers: authHeaders(getToken()) });