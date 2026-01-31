"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRestClient = void 0;
const createRestClient = (baseUrl) => {
    const request = async (method, endpoint, body) => {
        const url = `${baseUrl}${endpoint}`;
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
        };
        if (body) {
            options.body = JSON.stringify(body);
        }
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return {
            data,
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
        };
    };
    return {
        get: (endpoint) => request('GET', endpoint),
        post: (endpoint, body) => request('POST', endpoint, body),
        put: (endpoint, body) => request('PUT', endpoint, body),
        patch: (endpoint, body) => request('PATCH', endpoint, body),
        delete: (endpoint) => request('DELETE', endpoint),
    };
};
exports.createRestClient = createRestClient;
