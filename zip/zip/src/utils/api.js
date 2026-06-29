import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

API.interceptors.request.use((config) => config, (error) => Promise.reject(error));
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ── Faculty ──────────────────────────────────────────────────────────────────
export const facultyAPI = {
  getAll:   (params) => API.get('/faculty', { params }),
  getById:  (id)     => API.get(`/faculty/${id}`),
  create:   (data)   => API.post('/faculty', data),
  update:   (id, d)  => API.put(`/faculty/${id}`, d),
  delete:   (id)     => API.delete(`/faculty/${id}`),
};

// ── Gallery ──────────────────────────────────────────────────────────────────
export const galleryAPI = {
  getAll:       (params) => API.get('/gallery', { params }),
  getCategories:()       => API.get('/gallery/categories'),
  getById:      (id)     => API.get(`/gallery/${id}`),
  create:       (data)   => API.post('/gallery', data),
  update:       (id, d)  => API.put(`/gallery/${id}`, d),
  delete:       (id)     => API.delete(`/gallery/${id}`),
};

// ── Contact ──────────────────────────────────────────────────────────────────
export const contactAPI = {
  submit:       (data)         => API.post('/contact', data),
  getAll:       (params)       => API.get('/contact', { params }),
  updateStatus: (id, status)   => API.put(`/contact/${id}`, { status }),
};

// ── Batch (enhanced) ─────────────────────────────────────────────────────────
export const batchAPI = {
  getAll:         ()       => API.get('/batch'),
  getById:        (id)     => API.get(`/batch/${id}`),
  getByYear:      (year)   => API.get(`/batch/year/${year}`),
  search:         (q)      => API.get('/batch/search', { params: { q } }),
  create:         (data)   => API.post('/batch', data),
  update:         (id, d)  => API.put(`/batch/${id}`, d),
  delete:         (id)     => API.delete(`/batch/${id}`),
};

// ── Department ───────────────────────────────────────────────────────────────
export const departmentAPI = {
  getInfo: ()     => API.get('/department'),
  update:  (data) => API.put('/department', data),
};

export default API;
