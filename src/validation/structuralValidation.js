import { ClientError } from "../utils/errors.js";

export function structuralValidation(data, fields) {
    if (data === null || typeof data !== 'object') {
        throw new ClientError('Invalid input: data must be an object');
    }

    for (const field in data) {
        if (!(field in fields)) {
            throw new ClientError(`Field '${field}' is not allowed`);
        }
    }

    for (const field in fields) {
        if (!(field in data)) {
            throw new ClientError(`Field '${field}' is required`);
        }

        if (typeof data[field] !== fields[field]) {
            throw new ClientError(`Field '${field}' must be of type ${fields[field]}`);
        }
    }
}