# Pre-Refactor Audit

The starter implementation worked, but its structure made safe changes unnecessarily difficult. The following issues were identified before editing:

1. `app.js` owned Express setup, routing, validation, business logic, storage, logging, and server startup in one file.
2. `handleAll(req, res, t)` selected five unrelated workflows through a mode string, making each branch difficult to test independently.
3. Variable names such as `x`, `d`, `r`, `arr`, `tmp`, `i`, `info`, `cats`, and `res2` did not communicate their purpose.
4. Request validation was deeply nested and mixed with persistence and response formatting.
5. The category list was recreated in multiple branches instead of being maintained as one source of truth.
6. The delete token was hardcoded in application logic, which is unsafe for deployment.
7. The port number was hardcoded in the server startup code, preventing deployment platforms from selecting their assigned port.
8. Routes performed indirect dispatch into a large function instead of delegating to focused controllers.
9. `confessions.sort()` mutated the backing store while serving a read request.
10. The category filter used a verbose callback where a direct predicate is clearer.
11. There were no automated endpoint checks or documentation of the refactoring decisions.
12. Comments explained very little about design intent, so future maintainers would have to infer why the boundaries exist.

Each item is addressed in the refactored structure, with behavior-preserving response messages retained where practical.
