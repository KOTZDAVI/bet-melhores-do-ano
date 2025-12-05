import axios from 'axios';
import { io } from 'socket.io-client';

const API_URL = 'http://localhost:3001/api';

export const socket = io('http://localhost:3001');

export const api = {
    login: async (credentials: any) => {
        const response = await axios.post(`${API_URL}/login`, credentials);
        return response.data;
    },

    getCategories: async () => {
        const response = await axios.get(`${API_URL}/categories`);
        return response.data;
    },

    createCategory: async (category: any) => {
        const response = await axios.post(`${API_URL}/categories`, category);
        return response.data;
    },

    updateCategory: async (id: string, updates: any) => {
        const response = await axios.put(`${API_URL}/categories/${id}`, updates);
        return response.data;
    },

    deleteCategory: async (id: string) => {
        const response = await axios.delete(`${API_URL}/categories/${id}`);
        return response.data;
    },

    vote: async (voteData: { userId: string, categoryId: string, candidateId: string, points: number }) => {
        const response = await axios.post(`${API_URL}/vote`, voteData);
        return response.data;
    },

    register: async (userData: any) => {
        const response = await axios.post(`${API_URL}/register`, userData);
        return response.data;
    }
};
