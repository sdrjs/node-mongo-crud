import http from 'node:http';
import { pipeline } from 'node:stream/promises';

import { logger } from '../lib/logger.js';
import { router } from './router.js';
import { PATHS } from '../config/index.js';
import { prepareFile } from '../utils/prepareFile.js';
import { MIME_TYPES } from '../constants/mimeTypes.js';
import '../routes/api.js';

export function createServer() {
    const server = http.createServer();
    server.on('request', async (req, res) => {
        if (req.url.startsWith('/api/')) {
            router.handle(req, res);
        } else {
            try {
                const { found, stream, ext } = await prepareFile(PATHS.static, req.url);
                const statusCode = found ? 200 : 404;
                const mimeType = MIME_TYPES[ext] || MIME_TYPES.default;
                res.writeHead(statusCode, { 'Content-Type': mimeType });
    
                await pipeline(stream, res);
            } catch (err) {
                if (!res.headersSent) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('Internal Server Error');
                } else if (!res.writableEnded) {
                    res.end();
                }
    
                logger.error(err.message, { url: req.url, stack: err.stack });
            }
        }
    });

    return server;
}