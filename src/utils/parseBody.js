import { ClientError } from "./errors.js";

export async function parseBody(req, { bytesLimit = 1024 * 1024 } = {}) {
    let body = [];
    let byteLength = 0;

    for await (const chunk of req) {
        byteLength += chunk.length;

        if (byteLength > bytesLimit) {
            throw new ClientError(`Request body too large. Max size is ${bytesLimit} bytes`, 413);
        }

        body.push(chunk);
    }

    body = Buffer.concat(body).toString();

    const contentType = req.headers['content-type'] ?? '';

    if (contentType.includes('application/json')) {
        try {
            return JSON.parse(body);
        } catch (err) {
            throw new ClientError('Invalid JSON');
        }
    }
    
    return body;
}