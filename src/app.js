// Separating app.js from server.js is not cosmetic: it lets supertest import the app and test it without binding a port—the standard integration-testing setup.

const express = require('express');
const usersRoutes = require('./modules/users/users.routes');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/v1/users', usersRoutes);

app.use(notFoundHandler);   // after all routes
app.use(errorHandler);      // must be LAST

module.exports = app;
