import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/students',
});

export const fetchStudents = (params) => API.get('/', { params });
export const fetchStats = () => API.get('/stats');
export const createStudent = (data) => API.post('/', data);
export const updateStudent = (id, data) => API.put(`/${id}`, data);
export const deleteStudent = (id) => API.delete(`/${id}`);