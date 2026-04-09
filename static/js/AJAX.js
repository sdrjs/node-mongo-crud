export const AJAX = {
    async get(url) {
        return await request({
            method: 'GET',
            url,
        });
    },
    async post(url, body) {
        return await request({
            method: 'POST',
            body,
            url,
        });
    },
    async put(url, body) {
        return await request({
            method: 'PUT',
            body,
            url,
        });
    },
    async delete(url) {
        return await request({
            method: 'DELETE',
            url,
            toJson: false,
        });
    },
};

async function request({ method, url, body, toJson = true }) {
    const options = {
        method,
    };

    if (body) {
        options.body = JSON.stringify(body);
        options.headers = {
            'Content-Type': 'application/json;charset=utf-8',
        }
    }

    const response = await fetch(url, options);

    if (!response.ok) {
        const message = await response.text();
        throw new Error(`HTTP ${response.status} ${message}`);
    }

    if (!toJson || response.status === 204) return null;

    return await response.json();
}