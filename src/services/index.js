import { createUserService } from './userService.js';

const services = {};

export function initServices(db) {
    services.userService = createUserService(db.collection('users'));
}

export function getServices() {
    return services;
}