const API_URL = 'http://localhost:8081/api';

const api = {
    async register(userData) {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },
    async login(credentials) {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },
    async getRooms() {
        const res = await fetch(`${API_URL}/rooms`);
        return res.json();
    },
    async addRoom(roomData) {
        const res = await fetch(`${API_URL}/rooms`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(roomData)
        });
        return res.json();
    },
    async deleteRoom(id) {
        await fetch(`${API_URL}/rooms/${id}`, { method: 'DELETE' });
    },
    async createBooking(bookingData) {
        const res = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });
        if (!res.ok) {
            const errText = await res.text();
            throw new Error(errText);
        }
        return res.json();
    },
    async getBookings() {
        const res = await fetch(`${API_URL}/bookings`);
        return res.json();
    },
    async getStats() {
        const res = await fetch(`${API_URL}/stats`);
        return res.json();
    }
};
