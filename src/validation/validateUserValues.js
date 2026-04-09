import { ClientError } from "../utils/errors.js";

const USER_RULES = {
    name: {
        minLength: 2,
        maxLength: 24,
        characters: {
            allowed: /^([a-z]+|[а-яё]+)$/i,
            maxWords: 2,
        }
    },
    age: {
        min: 5,
        max: 99
    },
};

export function validateUserValues(user) {
    for (const field in USER_RULES) {
        const rules = USER_RULES[field];

        for (const rule in rules) {
            const ruleValue = USER_RULES[field][rule];

            switch (rule) {
                case 'min':
                    if (user[field] < ruleValue) {
                        throw new ClientError(`field ${field} must be greater or equal to ${ruleValue}`);
                    }
                    break;

                case 'max':
                    if (user[field] > ruleValue) {
                        throw new ClientError(`field ${field} must be less or equal to ${ruleValue}`);
                    }
                    break;

                case 'minLength':
                    if (user[field].length < ruleValue) {
                        throw new ClientError(`field ${field} must have at least ${ruleValue} symbols`);
                    }
                    break;

                case 'maxLength':
                    if (user[field].length > ruleValue) {
                        throw new ClientError(`field ${field} must have maximum ${ruleValue} symbols`);
                    }
                    break;

                case 'characters':
                    if (user[field] !== user[field].trim()) {
                        throw new ClientError(`field ${field} must not start or end with space`);
                    }

                    if (/\s{2,}/.test(user[field])) {
                        throw new ClientError(`field ${field} must not contain multiple consecutive spaces`);
                    }

                    const chunks = [];

                    if (ruleValue.maxWords) {
                        const splittedStr = user[field].split(' ');

                        if (splittedStr.length > ruleValue.maxWords) {
                            throw new ClientError(`field ${field} must have maximum ${ruleValue.maxWords} words`);
                        }

                        chunks.push(...splittedStr);
                    } else {
                        chunks.push(user[field]);
                    }

                    for (const chunk of chunks) {
                        if (!chunk.match(ruleValue.allowed)) {
                            throw new ClientError(`field ${field} must contain only allowed symbols`);
                        }
                    }
                    break;
            }
        }
    }
}