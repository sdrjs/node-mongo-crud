import { ClientError } from "./errors.js";
import { logger } from "../lib/logger.js";

export function catchRouteErrors(routeHandler) {
    return async (req, res) => {
        try {
            await routeHandler(req, res);
        } catch (err) {
            if (err instanceof ClientError) {
                res.writeHead(err.statusCode, { 'Content-Type': 'text/plain' });
                res.end(err.message);
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal server error');
            }

            logger.error(err.message, { url: req.url, stack: err.stack });
        }
    };
}