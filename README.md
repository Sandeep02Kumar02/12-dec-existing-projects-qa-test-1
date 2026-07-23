# hello_world

A minimal "Hello, World!" HTTP server built with Node.js and its built-in `http` module. Ordinary HTTP request methods (GET, POST, PUT, DELETE, …) for any URL path are handled by the same catch-all handler; body-bearing methods such as GET and POST receive the plain-text greeting, while a `HEAD` request receives the same status and headers without a response body. A raw `CONNECT` request is not handled — Node routes it to a separate `connect` event, so the connection is closed with no response. (Source: package.json:L4, server.js:L35-L39)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation / Setup](#installation--setup)
- [Running the Server](#running-the-server)
- [API Documentation](#api-documentation)
- [Configuration](#configuration)
- [Inline Code Explanation](#inline-code-explanation)
- [Project Structure](#project-structure)
- [Deployment Guide](#deployment-guide)
- [License](#license)

## Overview

`hello_world` (version 1.0.0) is a single-file Node.js application that starts an HTTP server on `127.0.0.1:3000` and routes ordinary HTTP requests (any method, any path) through a single catch-all handler; body-bearing methods such as GET and POST receive `Hello, World!`, while a `HEAD` request receives the same status and headers with no body. Special requests that Node dispatches to their own events instead of the `request` callback — notably `CONNECT` — are not handled. It has no third-party dependencies and relies solely on the Node.js standard library. (Source: package.json:L2-L4, server.js:L16, L18-L19, L35-L39)

### Architecture

```mermaid
flowchart LR
    A[Node.js runtime] --> B[server.js]
    B --> C[require built-in http]
    B --> D[bind 127.0.0.1:3000]
    D --> E[single request handler]
    E --> F[200 text/plain Hello, World!]
```
_Source: server.js:L16, L18-L19, L35-L39, L49-L51_

## Features

- **Catch-all HTTP endpoint** — every ordinary request method (GET, POST, PUT, DELETE, …) and URL path delivered to the `request` callback is handled identically, returning HTTP `200` with `Content-Type: text/plain`; body-bearing methods such as GET and POST receive the `Hello, World!\n` body, while `HEAD` returns the same status and header with no body. A raw `CONNECT` request is routed by Node to a separate `connect` event and is not handled. (Source: server.js:L35-L39)
- **Zero external dependencies** — only Node's built-in `http` module; the lockfile records no dependency tree. (Source: server.js:L16, package-lock.json:L1-L13)
- **Single-file runtime** — the entire server lives in `server.js`. (Source: server.js:L16-L51)
- **Plain-text responses** — `Content-Type: text/plain`. (Source: server.js:L37)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| HTTP | Node.js built-in `http` module (no frameworks) |
| Dependencies | None |
| License | MIT |

_Source: server.js:L16, package.json:L10, package-lock.json:L1-L13_

## Prerequisites

- **Node.js** (an active LTS release is recommended). Verify your installation:

```bash
node --version
```

No dependencies need to be installed because the project has none. (Source: package.json:L1-L11, package-lock.json:L1-L13)

## Installation / Setup

1. Clone the repository:

```bash
git clone <repository-url> hello_world
cd hello_world
```

2. (Optional) Run `npm install`. Because `package.json` declares no dependencies, this is effectively a **no-op** and creates no `node_modules`.

> **Note:** `package.json` defines only a placeholder `test` script (`echo "Error: no test specified" && exit 1`), so `npm test` intentionally fails — there is no automated test suite. (Source: package.json:L6-L7)

## Running the Server

Start the server directly with Node.js:

```bash
node server.js
```

On startup the process logs:

```
Server running at http://127.0.0.1:3000/
```

_Source: server.js:L49-L51_

The server listens on `127.0.0.1:3000` until the process is stopped (e.g. `Ctrl+C`).

## API Documentation

The server exposes a single **catch-all** endpoint and performs no routing: every ordinary HTTP request method and URL path that Node delivers to the `request` callback invokes the same handler, which sets status `200` and `Content-Type: text/plain`. Body-bearing methods such as GET and POST receive the `Hello, World!\n` body; a `HEAD` request receives the identical status and header but, per HTTP semantics, no response body. Requests that Node routes to a separate event instead of `request` — notably `CONNECT` — are not handled and receive no response. (Source: server.js:L35-L39)

| Property | Value |
|----------|-------|
| Methods | Ordinary request methods delivered to the `request` callback (GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD, …); `CONNECT` is not handled |
| Path | Any (`/`, `/anything`, …) |
| Status | `200 OK` |
| `Content-Type` | `text/plain` |
| Response body | `Hello, World!\n` (body-bearing methods such as GET/POST; see the HEAD note below) |

> **HEAD requests:** Because the handler is a catch-all, a `HEAD` request is still handled and returns the same `200` status and `Content-Type: text/plain` header, but — per HTTP semantics — Node sends **no response body and no `Content-Length`** for `HEAD`. (Source: server.js:L35-L39)

> **`CONNECT` requests:** A raw `CONNECT` request is **not** handled by this server. Node routes `CONNECT` to a separate `connect` event rather than the `request` callback; because no `connect` listener is registered, the connection is closed with **no HTTP response** (zero bytes). (Source: server.js:L35-L39)

### Request lifecycle

```mermaid
sequenceDiagram
    participant Client
    participant Server as Node http server (127.0.0.1:3000)
    participant Handler as Request handler
    Client->>Server: HTTP request (any method, any path)
    Server->>Handler: invoke callback(req, res)
    Handler-->>Client: 200 OK, Content-Type text/plain, "Hello, World!\n"
    Note over Handler,Client: Body shown is for GET/POST; a HEAD request returns the same status and header with no body
```
_Source: server.js:L35-L39_

### Example

Request:

```bash
curl -i http://127.0.0.1:3000/
```

Response:

```http
HTTP/1.1 200 OK
Content-Type: text/plain
Date: <varies>
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

The same response is returned for any path and for other body-bearing methods — for example, `curl -i -X POST http://127.0.0.1:3000/any/path` returns the identical `200`, `text/plain`, `Content-Length: 14` response. A `HEAD` request (`curl -I http://127.0.0.1:3000/`) returns the same `200` status and `text/plain` header but no response body and no `Content-Length`. A raw `CONNECT` request is the one exception: Node routes it to a separate `connect` event, so it is not handled and the connection closes with no response.

## Configuration

The host and port are **hardcoded constants** in `server.js`. There are **no environment variables or command-line flags** to override them. (Source: server.js:L18-L19)

| Constant | Value | Location |
|----------|-------|----------|
| `hostname` | `127.0.0.1` | server.js:L18 |
| `port` | `3000` | server.js:L19 |

To change the bind address or port, edit these constants in `server.js` and restart the server.

## Inline Code Explanation

Annotated walkthrough of the executable statements in `server.js` (Source: server.js:L16, L18-L19, L35-L39, L49-L51):

```javascript
const http = require('http');                     // L16: import Node's built-in HTTP module

const hostname = '127.0.0.1';                      // L18: loopback bind address (hardcoded)
const port = 3000;                                 // L19: TCP port (hardcoded)

const server = http.createServer((req, res) => {   // L35: create server; register request handler
  res.statusCode = 200;                            // L36: always respond 200 OK
  res.setHeader('Content-Type', 'text/plain');     // L37: plain-text response
  res.end('Hello, World!\n');                      // L38: write body and end the response
});                                                // L39: end of handler

server.listen(port, hostname, () => {              // L49: start listening on hostname:port
  console.log(`Server running at http://${hostname}:${port}/`); // L50: log the running URL
});                                                // L51: end of listen callback
```

- **L16** — Imports the standard-library `http` module; no third-party packages are used.
- **L18–L19** — Define the hardcoded loopback host and port.
- **L35–L39** — Create the HTTP server with a single handler that sets status `200`, a `text/plain` content type, and ends the response with `Hello, World!\n`.
- **L49–L51** — Bind the server to `hostname:port` and log the reachable URL once listening.

## Project Structure

```
hello_world/
├── server.js          # HTTP server implementation (actual entry point)
├── package.json       # Project manifest (name, version, scripts, license)
├── package-lock.json  # npm lockfile (no dependency tree)
└── README.md          # This documentation
```

> **Manifest inconsistency (documented, not fixed):** `package.json` declares `"main": "index.js"`, but no `index.js` exists. The actual runtime entry point is `server.js`. Correcting the manifest is outside the scope of this documentation. (Source: package.json:L5)

The repository also contains unrelated fixture files (`LoginTest.java`, `industry.csv`, `100Pages.pdf`, `demo.jpg`, `sample.doc`, `test.py.txt`, `test.txt.txt`) that are not part of the Node.js application.

## Deployment Guide

1. Ensure Node.js is installed on the target host.
2. Copy the project files (at minimum `server.js`) to the host.
3. Start the process:

```bash
node server.js
```

4. For long-running deployments, run under a process supervisor (e.g. `systemd`, `pm2`) or a container runtime to restart on failure.

> **Important — loopback bind:** The server binds to `127.0.0.1` (the loopback interface), so it is reachable **only from the same host** and is **not accessible from other machines or external networks**. Accepting remote connections would require changing the `hostname` constant in `server.js` (e.g. to `0.0.0.0`) — a code change outside this documentation's scope. There is also no built-in TLS/HTTPS or reverse proxy; production setups typically add these externally. (Source: server.js:L18, L49)

## License

This project is licensed under the **MIT License**. (Source: package.json:L10)
