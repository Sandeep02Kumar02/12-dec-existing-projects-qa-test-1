/**
 * @file server.js
 * @module server
 * @description Minimal HTTP server built on Node.js's built-in `http` module.
 * It responds to every incoming request — regardless of HTTP method or URL path —
 * with an HTTP 200 `text/plain` "Hello, World!" greeting (a catch-all handler; no
 * routing is performed). The server binds to the hardcoded loopback address
 * 127.0.0.1 on port 3000; these values are module-level constants and are not
 * configurable via environment variables or command-line flags.
 * @requires http
 */
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

/**
 * HTTP request handler invoked for every request received by the server.
 *
 * This callback is a catch-all: it ignores the request method and URL and always
 * returns the same response — HTTP status 200, a `text/plain` Content-Type header,
 * and the body "Hello, World!\n". No routing or conditional logic is performed.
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
