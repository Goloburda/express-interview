// Three things worth defending in an interview:
// Arity matters. (err, req, res, next) — exactly four params — is how Express detects it. 
// A lint rule that strips the unused next silently disables your handler.
// DB errors become HTTP errors here, not in the repository. The service/repo layer stays transport-agnostic.
// Stack traces are gated by NODE_ENV and only shown for bugs, never echoed for expected failures.

const HttpError = require('../utils/HttpError');

// Translate PostgreSQL error codes into proper HTTP semantics.
const PG_ERROR_MAP = {
    '23505': (e) => HttpError.conflict('Duplicate value violates unique constraint', { constraint: e.constraint }),
    '23503': () => HttpError.badRequest('Referenced record does not exist (foreign key violation)'),
    '23502': (e) => HttpError.badRequest(`Missing required value for column "${e.column}"`),
    '22P02': () => HttpError.badRequest('Invalid input syntax'),
    '22001': () => HttpError.badRequest('Value too long for column'),
};

// 404 for unmatched routes — runs before errorHandler.
const notFoundHandler = (req, res, next) =>
    next(HttpError.notFound(`Route ${req.method} ${req.originalUrl} not found`));

// MUST have 4 params — that's how Express identifies an error handler.
const errorHandler = (err, req, res, next) => {
    let error = err;

    if (err.code && PG_ERROR_MAP[err.code]) {
        error = PG_ERROR_MAP[err.code](err);
    } else if (err.type === 'entity.parse.failed') {
        error = HttpError.badRequest('Malformed JSON body');
    }

    const statusCode = error.statusCode || 500;
    const isOperational = error.isOperational === true;

    if (!isOperational) {
        console.error('UNEXPECTED ERROR:', err); // alert/monitor here in prod
    }

    res.status(statusCode).json({
        error: {
            message: isOperational ? error.message : 'Internal server error',
            ...(error.details && { details: error.details }),
            ...(process.env.NODE_ENV !== 'production' && !isOperational && { stack: err.stack }),
        },
    });
};

module.exports = { errorHandler, notFoundHandler };
