// Controllers never try/catch—errors propagate up to the wrapper and global handler. 
// Number(...) here is a minimal coercion; 
// in the next iteration you'd replace it with schema validation (Zod) so abc becomes a 400 instead of a PG 22P02.

const service = require('./users.service');

const getUsers = async (req, res) => {
    const users = await service.listUsers();
    res.json(users);
};

const getUser = async (req, res) => {
    const user = await service.getUser(Number(req.params.id));
    res.json(user);
};

const createUser = async (req, res) => {
    const user = await service.createUser(req.body);
    res.status(201).json(user);
};

const updateUser = async (req, res) => {
    const user = await service.updateUser(Number(req.params.id), req.body);
    res.json(user);
};

const deleteUser = async (req, res) => {
    await service.deleteUser(Number(req.params.id));
    res.status(204).send();
};

module.exports = { getUsers, getUser, createUser, updateUser, deleteUser };
