# rubberduck-runtime-public-test

Minimal Node.js HTTP server for RubberDuck runtime testing. Uses only Node.js built-in modules.

## Endpoints

- `GET /` — JSON info response
- `GET /health` — `{"status":"ok"}`

## Run locally

```bash
npm start
```

The server binds to `0.0.0.0` and uses `PORT` if set, otherwise `3000`.

```bash
curl http://127.0.0.1:3000/health
```

## Docker

```bash
docker build -t rubberduck-runtime-public-test .
docker run --rm -p 3000:3000 rubberduck-runtime-public-test
```
