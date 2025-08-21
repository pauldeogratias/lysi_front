import axios from 'axios';
import { debugApi } from '../utils/debug'; 

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  setupInterceptors() {
    // Request interceptor → attach token if available
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor → handle 401s
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );

    this.api.interceptors.request.use(debugApi.logRequest, debugApi.logError);
    this.api.interceptors.response.use(debugApi.logResponse, debugApi.logError);
  }

  /* ================= AUTH ================= */
  async login(credentials) {
    const response = await this.api.post('/auth/login', credentials);
    return response.data;
  }

  async register(userData) {
    const response = await this.api.post('/auth/register', userData);
    return response.data;
  }

  async getMe() {
    const response = await this.api.get('/auth/me');
    return response.data;
  }

  /* ================= USERS ================= */
  async getUsers() {
    const response = await this.api.get('/users');
    return response.data;
  }

  async getUser(id) {
    const response = await this.api.get(`/users/${id}`);
    return response.data;
  }

  /* ================= CLASSROOMS ================= */
  async getClassrooms() {
    const response = await this.api.get('/classrooms');
    return response.data;
  }

  async getClassroom(id) {
    const response = await this.api.get(`/classrooms/${id}`);
    return response.data;
  }

  /* ================= EXAMS ================= */
  async getExams() {
    const response = await this.api.get('/exams');
    return response.data;
  }

  async getExam(id) {
    const response = await this.api.get(`/exams/${id}`);
    return response.data;
  }

  /* ================= CONTENT ================= */
  async getRecommendedContent() {
    const response = await this.api.get('/content/recommended');
    return response.data;
  }

  async getContent(id) {
    const response = await this.api.get(`/content/${id}`);
    return response.data;
  }

  /* ================= COUNSELING ================= */
  async getCounselingSessions() {
    const response = await this.api.get('/counseling');
    return response.data;
  }

  async getCounselingSession(id) {
    const response = await this.api.get(`/counseling/${id}`);
    return response.data;
  }

  /* ================= PAYMENTS ================= */
  async getPayments() {
    const response = await this.api.get('/payments');
    return response.data;
  }

  async createPayment(data) {
    const response = await this.api.post('/payments', data);
    return response.data;
  }

  /* ================= NOTIFICATIONS ================= */
  async getNotifications() {
    const response = await this.api.get('/notifications');
    return response.data;
  }

  async markNotificationRead(id) {
    const response = await this.api.patch(`/notifications/${id}/read`);
    return response.data;
  }

  // Add these methods to your ApiService class in src/api/index.js

async getClassroom(id) {
  const response = await this.api.get(`/classrooms/${id}`);
  return response.data;
}

async getClassroomStudents(classroomId) {
  const response = await this.api.get(`/classrooms/${classroomId}/students`);
  return response.data;
}

async getClassroomExams(classroomId) {
  const response = await this.api.get(`/classrooms/${classroomId}/exams`);
  return response.data;
}

async joinClassroom(classroomId) {
  const response = await this.api.post(`/classrooms/${classroomId}/join`);
  return response.data;
}

async leaveClassroom(classroomId) {
  const response = await this.api.post(`/classrooms/${classroomId}/leave`);
  return response.data;
}
}

// ✅ Assign instance to a variable before exporting (fixes ESLint warning)
const apiService = new ApiService();
export default apiService;