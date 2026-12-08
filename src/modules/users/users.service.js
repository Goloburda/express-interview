// The race condition worth explaining in an interview: 
// findByEmail then create is a TOCTOU race—two concurrent requests can both pass the check, and the second INSERT hits the unique constraint. 
// That's fine, because the database constraint is the real source of truth: the resulting 23505 error is mapped to a 409 in the error handler. 
// The service check just produces a nicer message in the common case. 
// Never rely on application-level "check-then-write" for correctness.

const repo = require('./users.repository');
const HttpError = require('../../utils/HttpError');

const listUsers = () => repo.findAll();

const getUser = async (id) => {
    const user = await repo.findById(id);
    if (!user) throw HttpError.notFound(`User ${id} not found`);
    return user;
};

const createUser = async ({ name, email }) => {
    if (!name || !email) throw HttpError.badRequest('Both name and email are required');

    // Friendly pre-check. NOT a guarantee — see the race note below.
    const existing = await repo.findByEmail(email);
    if (existing) throw HttpError.conflict('Email already in use');

    return repo.create({ name, email });
};

const updateUser = async (id, payload) => {
    if (payload.name === undefined && payload.email === undefined) {
        throw HttpError.badRequest('Provide at least one field to update');
    }
    const updated = await repo.update(id, payload);
    if (!updated) throw HttpError.notFound(`User ${id} not found`);
    return updated;
};

const deleteUser = async (id) => {
    const deleted = await repo.remove(id);
    if (!deleted) throw HttpError.notFound(`User ${id} not found`);
};

module.exports = { listUsers, getUser, createUser, updateUser, deleteUser };
