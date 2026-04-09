import { structuralValidation } from './structuralValidation.js';

const userFields = { name: 'string', age: 'number' };

export function structuralUserValidation(data) {
    return structuralValidation(data, userFields);
}