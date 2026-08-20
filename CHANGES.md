# Refactoring Changes

## Variable Renames

| Old Name | New Name | Why |
|---|---|---|
| `app` declared with `var` | `app` declared with `const` | The Express application reference is never reassigned. |
| `confessions` | `confessions` | Retained because it already clearly describes the in-memory collection; its scope is now isolated in the application composition layer. |
| `x` | `nextConfessionId` | Makes the identifier generator's purpose explicit. |
| `d` | `confessionData` | Describes the request body being validated and persisted. |
| `r` | `req.params` | Removes an unnecessary alias and uses the framework's descriptive name. |
| `arr` | `confessions` | Describes the sorted collection returned by the list operation. |
| `tmp` | `confession` | Identifies the object being created and stored. |
| `i` | `confessionIndex` or parsed identifier | Distinguishes a collection index from a request identifier. |
| `info` | `confession` | Describes the record returned to the client. |
| `cats` | `categories` | Matches the shared category vocabulary. |
| `res2` | `deletedConfession` | Identifies the record removed from the collection. |

## Function Splits

### `handleAll()` split into:

- `validateConfessionInput()` validates required fields and category values before any write.
- `createConfession()` creates and stores one confession.
- `listConfessions()` returns a non-mutating, newest-first collection.
- `findConfession()` retrieves one confession by identifier.
- `listConfessionsByCategory()` filters records by the requested category.
- `deleteConfession()` removes one record and returns the deleted record.
- Controller methods (`create`, `getAll`, `getOne`, `getCategory`, and `delete`) translate HTTP concerns into service calls.

The original function had five responsibilities mixed together. Separating HTTP orchestration from business operations makes each unit independently testable and makes the route layer immediately readable.

## MVC Structure

`routes/` now contains only endpoint declarations and delegation. `controllers/` owns HTTP status codes, request extraction, and response formatting. `services/` owns validation and collection operations. `config/` centralizes deployment-sensitive configuration.

## Environment Variables

The port is read from `PORT`, with a local `3000` fallback. The delete credential is read from `DELETE_TOKEN`, with the starter value retained only as a local compatibility fallback. Production deployments should always set both values explicitly.

## Behavior Preservation

All five starter endpoints remain available under `/api/v1/confessions`. The original response shapes and status messages are retained so existing clients continue to work while the internal organization becomes safer to maintain.
