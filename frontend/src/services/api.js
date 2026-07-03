import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use((config) => {
  const raw = localStorage.getItem('sivaedutech_auth');
  if (raw) {
    try {
      const auth = JSON.parse(raw);
      if (auth?.token) {
        config.headers.Authorization = `Bearer ${auth.token}`;
      }
    } catch {
      // ignore invalid stored auth
    }
  }
  return config;
});

export async function getCourses() {
  const response = await client.get('/courses');
  return response.data;
}

export async function getCourse(id) {
  const response = await client.get(`/courses/${id}`);
  return response.data;
}

export async function getMyCourses(userId) {
  const response = await client.get(`/mycourses/${userId}`);
  return response.data;
}

export async function getProfile(userId) {
  const response = await client.get(`/profile/${userId}`);
  return response.data;
}

export async function registerUser(payload) {
  const response = await client.post('/register', payload);
  return response.data;
}

export async function loginUser(payload) {
  const response = await client.post('/login', payload);
  return response.data;
}

export async function enrollCourse(courseId, userId) {
  const response = await client.post('/enroll', { course_id: courseId, user_id: userId });
  return response.data;
}

export async function unenrollCourse(courseId, userId) {
  const response = await client.delete('/enroll', { data: { course_id: courseId, user_id: userId } });
  return response.data;
}
