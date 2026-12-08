// The isOperational flag is the key interview point: 
// it distinguishes expected failures (404, 409) from bugs (TypeError, null dereference). 
// The handler leaks messages for the former and masks everything for the latter.

class HttpError extends Error {
    constructor(statusCode, message, details = undefined) {
        super(message);
        this.name = 'HttpError';
        this.statusCode = statusCode;
        this.isOperational = true;   // expected error vs. programmer bug
        this.details = details;
        Error.captureStackTrace(this, this.constructor);
    }

    static badRequest(msg, details) { return new HttpError(400, msg, details); }
    static unauthorized(msg = 'Unauthorized') { return new HttpError(401, msg); }
    static forbidden(msg = 'Forbidden') { return new HttpError(403, msg); }
    static notFound(msg = 'Resource not found') { return new HttpError(404, msg); }
    static conflict(msg, details) { return new HttpError(409, msg, details); }
    static internal(msg = 'Internal server error') { return new HttpError(500, msg); }
}

module.exports = HttpError;
