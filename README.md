# Dev Confessions

Dev Confessions is an anonymous confession API for developers to share bugs, deadline stress, imposter syndrome, and vibe-coding sessions. This version preserves the starter API while organizing the code into a maintainable MVC-style structure.

## Live Deployment

The verified public demo is available at https://3000-ijht42efkm8olqr1lnmhy-2f5d8a99.sg1.manus.computer. The endpoint is intentionally ephemeral for this sandbox session; a persistent deployment can use the same `PORT` and `DELETE_TOKEN` configuration.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/confessions` | Return all confessions newest first with a count. |
| `POST` | `/api/v1/confessions` | Create a confession with `text` and one supported `category`. |
| `GET` | `/api/v1/confessions/:id` | Return one confession by numeric identifier. |
| `GET` | `/api/v1/confessions/category/:cat` | Return confessions in `bug`, `deadline`, `imposter`, or `vibe-code`. |
| `DELETE` | `/api/v1/confessions/:id` | Delete a confession using the `x-delete-token` header. |

## Structure

The route layer in `routes/` declares HTTP paths and delegates immediately. Controllers in `controllers/` handle request and response concerns. Services in `services/` contain validation and confession operations. Deployment-sensitive settings live in `config/` and are documented in `.env.example`.

## Run Locally

```bash
npm install
cp .env.example .env
npm start
```

The server listens on `PORT` or defaults to `3000` for local development. Set `DELETE_TOKEN` to a private value before using the delete endpoint outside a local test environment.

## Verification

The endpoint smoke test is documented in `scripts/smoke-test.sh`. It exercises creation, listing, lookup, category filtering, authorization, and deletion. Run it after starting the server:

```bash
bash scripts/smoke-test.sh
```

## Refactoring Record

Read [`AUDIT.md`](AUDIT.md) for the pre-change findings and [`CHANGES.md`](CHANGES.md) for the complete variable-rename and function-split paper trail.
