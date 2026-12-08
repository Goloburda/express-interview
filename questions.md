# Senior-Level Interview Prep — Express + PostgreSQL

Built around the layered Express app in `src/` (routes → controller → service → repository).
Each question includes **what the interviewer is testing** so you can answer at the right altitude.

---

## 1. Architecture & Layering

| # | Question | What they're testing |
|---|----------|----------------------|
| 1.1 | Why split the app into routes, controllers, services, and repositories? What breaks if you don't? | Separation of concerns, testability |
| 1.2 | What is the dependency direction between layers, and why must it be one-way? | Coupling, circular dependencies |
| 1.3 | Where does input validation belong — controller, service, or middleware? Why? | Boundary thinking |
| 1.4 | Should a service ever know about `req`/`res`? Why or why not? | Transport-agnostic business logic |
| 1.5 | How would you unit-test `users.service.js` without a database? | Mocking the repository |
| 1.6 | How would you integration-test a route without binding a port? | `app.js` / `server.js` split, `supertest` |
| 1.7 | Where would you put a third-party integration (e.g., email sending)? | Service layer, dependency injection |
| 1.8 | The controller calls `Number(req.params.id)`. What's wrong with that? | Validation, `22P02` errors |
| 1.9 | How would you add a new module (e.g., `orders`) without touching `users`? | Modular structure, scalability |
| 1.10 | What's the difference between a controller and a service in one sentence? | Clarity of mental model |

---

## 2. Error Handling & Async

| # | Question | What they're testing |
|---|----------|----------------------|
| 2.1 | Why doesn't a `try/catch` inside an `async` route reach your error middleware in Express 4? | Promise rejection vs. sync throw |
| 2.2 | What exactly does `asyncHandler` do? Walk through the mechanics. | `Promise.resolve().catch(next)` |
| 2.3 | Why must the error handler have exactly four parameters? | Express arity detection |
| 2.4 | Why must the error handler be registered last? | Middleware ordering |
| 2.5 | What is the difference between an operational error and a programmer bug? How do you treat them differently? | `isOperational` flag, masking |
| 2.6 | Why should stack traces never appear in production responses? | Security, information leakage |
| 2.7 | Where do you map PostgreSQL error codes (`23505`, `23503`, etc.) to HTTP status? Why there? | Boundary translation |
| 2.8 | What happens to a request if an async error is never forwarded to `next`? | Hung request, timeout |
| 2.9 | How does Express 5 change the async error story? | Awareness of version differences |
| 2.10 | How would you attach a request ID to every error log line? | Observability, `async_hooks` / middleware |
| 2.11 | What's `entity.parse.failed` and when does it fire? | Body parser errors |

---

## 3. Express.js in Production

| # | Question | What they're testing |
|---|----------|----------------------|
| 3.1 | What does `helmet` actually do? Name three headers it sets. | Security headers (CSP, HSTS, X-Frame-Options) |
| 3.2 | Why is `cors({ origin: '*' })` dangerous in production? | Credential leakage, CSRF |
| 3.3 | How do you rate-limit an API? Where do you store counters in a multi-instance deploy? | Redis-backed rate limiting |
| 3.4 | Why can't you store sessions in process memory when scaling Express? | Statelessness, horizontal scaling |
| 3.5 | What is the event loop, and what blocks it? Give a concrete Express example. | Sync CPU work, `bcrypt`, large JSON |
| 3.6 | How would you offload CPU-heavy work from a request handler? | Worker threads, queues |
| 3.7 | What's the difference between `cluster` mode and running multiple containers? | Scaling strategies |
| 3.8 | How do you version an API, and when do you bump the version? | `/v1`, breaking changes |
| 3.9 | Offset vs. cursor pagination — trade-offs? | Performance at depth, consistency |
| 3.10 | What is an idempotency key and which endpoints need one? | Safe retries for POST |
| 3.11 | What does graceful shutdown require, and what happens without it? | `SIGTERM`, draining, pool close |
| 3.12 | Which HTTP status codes do interviewers expect you to know cold? | 200/201/204/400/401/403/404/409/422/500 |
| 3.13 | How do you prevent a slowloris-style attack on Express? | Timeouts, reverse proxy limits |
| 3.14 | Where do you terminate TLS — Node or a proxy? Why? | Nginx/ALB, cert management |

---

## 4. PostgreSQL — Schema & Indexing

| # | Question | What they're testing |
|---|----------|----------------------|
| 4.1 | When does PostgreSQL ignore an index and choose a seq scan? | Planner cost model, selectivity |
| 4.2 | Why is indexing a boolean column usually pointless? | Low selectivity |
| 4.3 | You have an index on `(customer_id, created_at)`. Do you also need one on `customer_id`? | Leftmost-prefix rule |
| 4.4 | What's the write cost of an index? Why does over-indexing hurt? | Insert/update amplification |
| 4.5 | How do you find unused indexes in production? | `pg_stat_user_indexes`, `idx_scan = 0` |
| 4.6 | Why use `CREATE INDEX CONCURRENTLY` / `DROP INDEX CONCURRENTLY`? | Locking, zero-downtime DDL |
| 4.7 | Unique index vs. unique constraint — any difference? | Constraint backed by index |
| 4.8 | What is a partial index and when would you use one? | `WHERE status = 'active'` |
| 4.9 | What is a covering index / index-only scan? | `INCLUDE`, visibility map |
| 4.10 | When is a GIN index appropriate? A GiST index? | JSONB, full-text, ranges |
| 4.11 | What's the difference between `SERIAL` and `IDENTITY`? | Modern defaults |
| 4.12 | Why prefer `timestamptz` over `timestamp`? | Timezone correctness |
| 4.13 | How do you enforce "no overlapping date ranges" at the DB level? | `EXCLUDE` + `btree_gist` |
| 4.14 | `VARCHAR(100)` vs `TEXT` — does the length limit matter for performance? | No; storage is the same |

---

## 5. Query Performance & EXPLAIN

| # | Question | What they're testing |
|---|----------|----------------------|
| 5.1 | Walk me through reading `EXPLAIN (ANALYZE, BUFFERS)` output. | Node types, actual vs. estimated rows |
| 5.2 | What does it mean when estimated rows differ wildly from actual rows? | Stale stats, `ANALYZE` |
| 5.3 | What is a "sort spilling to disk"? How do you fix it? | `work_mem`, index-backed ordering |
| 5.4 | What is the N+1 query problem? How do you detect and fix it? | JOIN or batched `IN` |
| 5.5 | How do you log slow queries in PostgreSQL? | `log_min_duration_statement`, `pg_stat_statements` |
| 5.6 | What are `BUFFERS` telling you? | Cache hit vs. disk read |
| 5.7 | Why can `SELECT *` be a performance problem? | TOAST, network, index-only scans |
| 5.8 | When would you denormalize on purpose? | Read-heavy trade-offs |

---

## 6. Transactions & Concurrency

| # | Question | What they're testing |
|---|----------|----------------------|
| 6.1 | What is PostgreSQL's default isolation level, and what anomalies does it allow? | `READ COMMITTED`, non-repeatable reads |
| 6.2 | When do you need `REPEATABLE READ`? `SERIALIZABLE`? | Trade-off with retries |
| 6.3 | How do you implement a money transfer atomically? | `BEGIN`, locking, `COMMIT` |
| 6.4 | What is a deadlock? How does PostgreSQL resolve it? | Detection, retry strategy |
| 6.5 | `SELECT ... FOR UPDATE` vs. `FOR UPDATE SKIP LOCKED` — when? | Job queues, contention |
| 6.6 | Your service does "check email exists, then insert." Is that safe? | TOCTOU race, unique constraint |
| 6.7 | Why is the unique constraint the real source of truth? | DB as arbiter under concurrency |
| 6.8 | What's optimistic vs. pessimistic locking? When do you pick each? | Version columns vs. row locks |
| 6.9 | What is a long-running transaction's impact? | Vacuum bloat, lock contention |
| 6.10 | How do you handle serialization failures in `SERIALIZABLE`? | Retry with backoff |

---

## 7. Connection Pooling

| # | Question | What they're testing |
|---|----------|----------------------|
| 7.1 | Why use a pool instead of one connection per request? | Handshake cost, `max_connections` |
| 7.2 | What is PostgreSQL's default `max_connections`, and what happens when exhausted? | 100, `too many clients` |
| 7.3 | How do 10 app instances × `pool.max=10` interact with the DB limit? | Multiplication problem |
| 7.4 | What's the rough formula for pool size? | `(cores × 2) + spindles` |
| 7.5 | What do `idleTimeoutMillis` and `connectionTimeoutMillis` control? | Leak prevention, fail-fast |
| 7.6 | When do you introduce PgBouncer, and in which mode? | Transaction pooling |
| 7.7 | What happens if you forget `pool.on('error')`? | Unhandled event crashes Node |
| 7.8 | How do you detect pool saturation? | `waitingCount`, latency metrics |
| 7.9 | Why must you close the pool on shutdown? | Graceful deploy |
| 7.10 | What's a connection leak, and how do you find one? | Missing `release` / client checkout |

---

## 8. System Design Scenarios

| # | Scenario | What they're testing |
|---|----------|----------------------|
| 8.1 | Design multi-tenancy. Compare shared-schema vs. schema-per-tenant vs. DB-per-tenant. | Isolation, pooling, ops cost |
| 8.2 | Add read replicas. How does the app route reads vs. writes? | Replica lag, consistency |
| 8.3 | Add caching. Where, and how do you invalidate it? | Redis, TTL vs. event-based |
| 8.4 | Make a POST endpoint safe under retries. | Idempotency keys |
| 8.5 | The API got slow at 10k users. Debug it end to end. | Methodical diagnosis |
| 8.6 | Design an audit log for every user change. | Triggers vs. app-level, immutability |
| 8.7 | Handle a DB outage without taking the whole API down. | Circuit breakers, retries, 503s |
| 8.8 | Prevent double-booking of a resource. | Constraints, locking, isolation |
| 8.9 | Zero-downtime schema migration on a live table. | `CONCURRENTLY`, backfill, expand/contract |
| 8.10 | Split a monolith service into two. What happens to the shared DB? | Data ownership, eventual consistency |

---

## ✅ What You Should Be Able to Defend Now

After the layered refactor, you should be able to defend each of these without notes:

### Architecture
1. **Why four layers?** Each has one reason to change — HTTP concerns, business rules, SQL, wiring. Testability follows: mock the repo, unit-test the service.
2. **Why one-way dependencies?** routes → controller → service → repository → pool. Nothing calls upward; this prevents circular imports and keeps layers swappable.
3. **Why is the service transport-agnostic?** It never touches `req`/`res`, so it can be reused by a CLI, a queue worker, or a gRPC handler.
4. **Why split `app.js` from `server.js`?** So `supertest` can import the app and test it without binding a port.

### Error Handling
5. **Why does `asyncHandler` exist?** Express 4 doesn't catch rejected promises; without it, async errors hang the request instead of reaching the handler.
6. **Why is the error handler last and four-parameter?** Ordering determines which middleware runs; arity is how Express detects an error handler at all.
7. **Why map PG codes centrally?** Transport semantics (409/400) belong at the boundary, not scattered across repositories.
8. **Why the `isOperational` flag?** It separates expected failures (404, 409 — safe to expose) from bugs (TypeError — must be masked).
9. **Why gate stack traces on `NODE_ENV`?** Information leakage; production clients never see internals.

### Data Layer
10. **Why keep the service-level duplicate check if the constraint protects us?** UX, not correctness. The DB is the arbiter under concurrency — the check-then-insert is a TOCTOU race that the unique constraint resolves.
11. **Why parameterized queries only?** SQL injection; `$1` placeholders let the driver handle escaping and enable plan reuse.
12. **Why `RETURNING`?** Avoids a second round-trip to fetch the inserted/updated row.
13. **Why does the repository return `null`, not throw?** Services decide whether "not found" is an error; the repo stays dumb.

### Operations
14. **Why graceful shutdown?** Stop accepting, drain in-flight requests, close the pool, then exit. Without it, deploys sever queries and clients see connection resets.
15. **Why `pool.on('error')`?** An idle client error emits an unhandled event and crashes Node; the handler contains it.
16. **Why cap `pool.max`?** Every instance multiplies it; unbounded pools exhaust `max_connections` and cause `too many clients`.

### Judgment
17. **Where does validation belong?** Middleware at the boundary (Zod), so controllers stay thin and the service receives typed, trusted input.
18. **What's the next thing you'd add?** Schema validation middleware, structured logging with request IDs, and integration tests against a real test DB.

---

## 📊 Self-Assessment Tracker

Rate yourself 1–5 per area. Anything below 3 is your next study target.

| Area | Confidence (1–5) | Notes |
|------|------------------|-------|
| Layered architecture | | |
| Async error propagation | | |
| Express production middleware | | |
| Indexing & selectivity | | |
| EXPLAIN / query plans | | |
| Transactions & isolation | | |
| Connection pooling | | |
| System design scenarios | | |
| Node event loop | | |

---

## 🗓️ Suggested Practice Order

1. Answer every question in **Section 1 & 2** out loud — these are the most commonly asked.
2. Run `EXPLAIN (ANALYZE, BUFFERS)` on every query in `users.repository.js` and explain the plan.
3. Deliberately introduce an N+1 query and fix it — then explain the before/after plans.
4. Practice the **double-booking** scenario (Section 6.6/8.8) end to end with a transaction.
5. Mock a **DB outage** and demonstrate your API returning a clean 503.
6. Do a timed **system design** drill from Section 8 — 20 minutes, whiteboard-style.
