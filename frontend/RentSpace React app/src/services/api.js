
import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:7777',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Attach JWT token to every protected API request
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log('API Request:', config.method?.toUpperCase(), config.url);
        console.log('JWT Attached:', !!token);

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle API response errors
API.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.status);
        console.error('Error Details:', error.response?.data);

        return Promise.reject(error);
    }
);

export default API;
