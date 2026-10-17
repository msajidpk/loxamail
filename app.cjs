/* eslint-disable */
// Recommended cPanel / Phusion Passenger startup file for LoxaMail.
//
// Set cPanel's "Application startup file" field to: app.cjs
//
// Why .cjs: package.json sets "type": "module", so a .js file in this directory
// is treated as an ES module. Passenger loads the startup file with CommonJS
// `require()`. A .cjs file is always CommonJS, so this is guaranteed to load on
// every supported Node.js version (app.js is the equivalent ES module, kept for
// hosts that insist on the name "app.js").
//
// Passenger uses reverse port binding: it hooks the first http.Server that calls
// listen() and binds it to its own internal socket, so the port value below is
// irrelevant in production. The app MUST call listen() or Passenger times out.

const { createServer } = require("node:http");
const next = require("next");

// Passenger does not set PORT to a number, and may not set it at all. Only use a
// real numeric value; anything else (undefined, a socket path) falls back to a
// harmless default that Passenger overrides anyway.
const rawPort = process.env.PORT;
const port = rawPort && /^[0-9]+$/.test(rawPort) ? Number(rawPort) : 3000;

// cPanel Production mode sets NODE_ENV=production. This startup file is only
// used to serve a production build, so treat anything else as a misconfiguration
// but still start (Next.js will surface a clear error if .next is missing).
const dev = process.env.NODE_ENV !== "production";

const app = next({ dev, dir: __dirname });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer(async (req, res) => {
      try {
        await handle(req, res);
      } catch (error) {
        console.error("Error handling request", req.url, error);
        if (!res.headersSent) {
          res.statusCode = 500;
        }
        res.end("Internal Server Error");
      }
    }).listen(port, () => {
      console.log(
        `> LoxaMail ready on http://localhost:${port} (NODE_ENV=${process.env.NODE_ENV ?? "unset"})`,
      );
    });
  })
  .catch((error) => {
    console.error("Failed to start Next.js:", error);
    process.exit(1);
  });
