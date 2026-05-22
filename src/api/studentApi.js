import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
});

export const getStudents = (page = 1, limit = 5) => {
  return api.get('/students', {
    params: { page, limit }
  });
};

export const getStudentById = (id) => {
  return api.get(`/students/${id}`);
};

export const createStudent = (data) => {
  return api.post('/students', data);
};

export const updateStudent = (id, data) => {
  return api.put(`/students/${id}`, data);
};

export const deleteStudent = (id) => {
  return api.delete(`/students/${id}`);
};
