import { getServices } from '../services/index.js';
import { parseBody } from '../utils/parseBody.js';
import { structuralUserValidation } from '../validation/structuralUserValidation.js';

export async function getUsers(req, res) {
    const { userService } = getServices();
    const users = await userService.getAll();

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(users));
}

export async function createUser(req, res) {
    const { userService } = getServices();
    const userData = await parseBody(req);
    structuralUserValidation(userData);

    const user = await userService.create(userData);

    res.writeHead(201, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(user));
}

export async function updateUser(req, res) {
    const { userService } = getServices();
    const userData = await parseBody(req);
    structuralUserValidation(userData);
    
    const user = await userService.update(req.params.id, userData);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(user));
}

export async function deleteUser(req, res) {
    const { userService } = getServices();
    await userService.delete(req.params.id);

    res.writeHead(204);
    res.end();
}