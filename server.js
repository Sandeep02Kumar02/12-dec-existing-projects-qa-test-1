/**
 * @file server.js
 * @module server
 * @description Minimal HTTP server built on Node.js's built-in `http` module.
 * Its request callback is a catch-all for ordinary request methods Node delivers
 * to the `request` event: regardless of method (GET, POST, PUT, DELETE, ...) or
 * URL path, it sets status 200 and a `text/plain` header and calls
 * `res.end('Hello, World!\n')`. GET/POST return the 14-byte body; a HEAD request
 * returns the same status and header with no body. A raw `CONNECT` request is NOT
 * handled — Node routes it to the separate `connect` event (no listener here), so
 * the connection closes with no response. The server binds to the hardcoded
 * loopback address 127.0.0.1 on port 3000; these module-level constants are not
 * configurable via environment variables or command-line flags.
 * @requires http
 */
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

/**
 * HTTP `request` handler invoked for the ordinary requests Node routes to the server.
 *
 * This callback is a catch-all across method and path: it ignores the request
 * method and URL and performs no routing. For every request delivered to it, it
 * sets HTTP status 200 and a `text/plain` Content-Type header and unconditionally
 * calls `res.end('Hello, World!\n')`. GET/POST deliver the 14-byte body; a HEAD
 * request returns the identical status and header but no body. Note that a raw
 * `CONNECT` request never reaches this handler (Node emits a separate `connect` event).
 *
 * @param {http.IncomingMessage} req - The incoming HTTP request object (unused).
 * @param {http.ServerResponse} res - The HTTP response object used to send the reply.
 * @returns {void}
 */
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!\n');
});

/**
 * Server startup callback.
 *
 * Invoked once the server has successfully bound to `hostname:port` and is
 * listening for connections. Logs the URL at which the server is reachable.
 *
 * @returns {void}
 */
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
