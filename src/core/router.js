import { catchRouteErrors } from "../utils/catchRouteErrors.js";

class Router {
    #routes = {};

    #add(method, path, handler) {
        const paramNames = [];

        const regexPath = path.replace(/:([^/]+)/g, (_, name) => {
            paramNames.push(name);
            return '([^/]+)';
        });
        const regex = new RegExp(`^${regexPath}$`);

        if (!(method in this.#routes)) {
            this.#routes[method] = [];
        }
        this.#routes[method].push({ regex, paramNames, handler });
    }

    get(path, handler) { this.#add('GET', path, catchRouteErrors(handler)); }
    post(path, handler) { this.#add('POST', path, catchRouteErrors(handler)); }
    put(path, handler) { this.#add('PUT', path, catchRouteErrors(handler)); }
    delete(path, handler) { this.#add('DELETE', path, catchRouteErrors(handler)); }

    handle(req, res) {
        const routes = this.#routes[req.method];
        if (!routes) {
            res.statusCode = 405;
            res.end('Method not allowed');
            return;
        }

        const urlObj = new URL(req.url, `http://${req.headers.host}`);
        const pathname = urlObj.pathname;
        req.query = Object.fromEntries(urlObj.searchParams);

        for (const route of routes) {
            const match = pathname.match(route.regex);
            if (match) {
                req.params = route.paramNames.reduce((acc, name, idx) => {
                    acc[name] = match[idx + 1];

                    return acc;
                }, {});

                route.handler(req, res);
                return;
            }
        }

        res.statusCode = 404;
        res.end('Not found');
    }
}

export const router = new Router();