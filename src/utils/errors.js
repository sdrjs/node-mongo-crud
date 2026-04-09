class CustomError extends Error {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
    }
}

export class ClientError extends CustomError {
    constructor(message, statusCode = 400) {
        super(message);
        this.statusCode = statusCode;
    }
}