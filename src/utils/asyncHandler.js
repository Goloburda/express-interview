// Express does NOT catch rejected promises from async handlers.
// Without this wrapper, a thrown error inside an async route = hung request.
// This is a guaranteed interview question: 
// "Why doesn't try/catch in an async route reach your error middleware?" 
// Answer: Express 4 inspects the handler's arity and only treats synchronous throws as errors; 
// a rejected promise is just an unhandled rejection. 
// (Express 5 fixes this natively, but most codebases still run 4.

const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;


