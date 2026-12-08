// Graceful shutdown is a classic senior question: 
// "What happens to in-flight requests when you deploy?" 
// Without this, the process dies mid-query, connections are severed uncleanly, 
// and the client sees a reset. With it, the load balancer drains first, 
// requests finish, then the pool closes.

const app = require('./app');
const pool = require('./config/db');

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
);

// Graceful shutdown: stop accepting connections, drain, close pool.
const shutdown = (signal) => {
    console.log(`${signal} received, shutting down...`);
    server.close(async () => {
        await pool.end();
        process.exit(0);
    });
    // Force-exit if draining takes too long.
    setTimeout(() => process.exit(1), 10000).unref();
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
