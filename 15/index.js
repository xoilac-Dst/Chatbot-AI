"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const api_1 = require("./api");
// Tạo client instance
const api = (0, api_1.createRestClient)('https://jsonplaceholder.typicode.com');
// Sử dụng
async function fetchData() {
    try {
        // Lấy user với type safety
        const { data } = await api.get('/users');
        console.log('User:', data);
    }
    catch (error) {
        console.error('Error:', error);
    }
}
fetchData();
