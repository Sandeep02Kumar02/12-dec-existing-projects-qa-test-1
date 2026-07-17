/**
 * @file server.js
 * @module server
 * @description Minimal HTTP server built on Node.js's built-in `http` module.
 * It responds to every incoming request — regardless of HTTP method or URL path —
 * with the same catch-all handler; no routing is performed. The handler sets HTTP
 * status 200 and a `text/plain` Content-Type header and calls
 * `res.end('Hello, World!\n')`. Ordinary request methods such as GET and POST
 * therefore return the 14-byte "Hello, World!\n" body; per HTTP semantics a HEAD
 * request returns the same 200 status and `text/plain` header but no response body.
 * The server binds to the hardcoded loopback address 127.0.0.1 on port 3000; these
 * values are module-level constants and are not configurable via environment
 * variables or command-line flags.
 * @requires http
 */
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

/**
 * HTTP request handler invoked for every request received by the server.
 *
 * This callback is a catch-all: it ignores the request method and URL and performs
 * no routing or conditional logic. For every request it sets HTTP status 200 and a
 * `text/plain` Content-Type header and unconditionally calls
 * `res.end('Hello, World!\n')`. On the wire, ordinary request methods such as GET
 * and POST deliver the resulting 14-byte "Hello, World!\n" body; per HTTP semantics
 * a HEAD request returns the identical status and header but no response body.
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
