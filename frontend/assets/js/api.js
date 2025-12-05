const API_URL = 'http://localhost:3001/api';

const api = {
    async login(email, password) {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Login failed');
        }
        return response.json();
    },

    async register(name, email, password) {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Registration failed');
        }
        return response.json();
    },

    async getCategories() {
        const response = await fetch(`${API_URL}/categories`);
        return response.json();
    },

    async createCategory(category) {
        const response = await fetch(`${API_URL}/categories`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(category)
        });
        return response.json();
    },

    async updateCategory(id, updates) {
        const response = await fetch(`${API_URL}/categories/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates)
        });
        return response.json();
    },

    async deleteCategory(id) {
        const response = await fetch(`${API_URL}/categories/${id}`, {
            method: 'DELETE'
        });
        return response.json();
    },

    async vote(voteData) {
        const response = await fetch(`${API_URL}/vote`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(voteData)
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Vote failed');
        }
        return response.json();
    }
};

// Auth Helper
const auth = {
    getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },
    setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
        window.dispatchEvent(new Event('auth-change'));
    },
    logout() {
        localStorage.removeItem('user');
        window.dispatchEvent(new Event('auth-change'));
        window.location.href = '/login.html';
    },
    isAuthenticated() {
        return !!this.getUser();
    },
    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = '/login.html';
        }
    }
};
