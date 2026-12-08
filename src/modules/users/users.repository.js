// Rules this layer enforces: only SQL and parameters, no HttpError, no res. 
// All queries are parameterized ($1) — never string concatenation. RETURNING avoids a second round-trip.

const pool = require('../../config/db');

const findAll = async () => {
    const { rows } = await pool.query('SELECT id, name, email FROM users ORDER BY id');
    return rows;
};

const findById = async (id) => {
    const { rows } = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [id]);
    return rows[0] ?? null;
};

const findByEmail = async (email) => {
    const { rows } = await pool.query('SELECT id, name, email FROM users WHERE email = $1', [email]);
    return rows[0] ?? null;
};

const create = async ({ name, email }) => {
    const { rows } = await pool.query(
        'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email',
        [name, email]
    );
    return rows[0];
};

const update = async (id, { name, email }) => {
    const { rows } = await pool.query(
        `UPDATE users
        SET name  = COALESCE($1, name),
            email = COALESCE($2, email)
      WHERE id = $3
      RETURNING id, name, email`,
        [name ?? null, email ?? null, id]
    );
    return rows[0] ?? null;
};

const remove = async (id) => {
    const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
    return result.rowCount > 0;
};

module.exports = { findAll, findById, findByEmail, create, update, remove };
