# Node.js Express Server With Docker

Minimal Express API server using JavaScript.

## Requirements

- Node.js
- npm
- Docker

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

For production-style local execution:

```bash
npm start
```

## API

```http
GET /
```

Returns a welcome JSON response.

```http
GET /health
```

Returns a JSON health check.

## Docker

Build the image:

```bash
docker build -t node-server .
```

Run the container:

```bash
docker run --rm -p 3000:3000 node-server
```

Then open:

- `http://localhost:3000/`
- `http://localhost:3000/health`
