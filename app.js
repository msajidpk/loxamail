/* eslint-disable */
// Alternative cPanel / Phusion Passenger startup file for LoxaMail.
//
// Prefer app.cjs (set cPanel's "Application startup file" to app.cjs). Use this
// file only if your cPanel/Passenger setup requires the startup file to be named
// app.js.
//
// Because package.json sets "type": "module", this file is an ES module. Node.js
// >= 20.19 / >= 22.12 can require() a *synchronous* ES module, so this loads on
// cPanel's Node.js 22. There is intentionally no top-level await here.
//
// Passenger uses reverse port binding: it hooks the first http.Server that calls
// listen() and binds it to its own internal socket, so the port value below is
// irrelevant in production. The app MUST call listen() or Passenger times out.

import { createServer } from "node:http";
import next from "next";

// Only use a real numeric PORT; anything else falls back to a harmless default
// that Passenger overrides anyway.
const rawPort = process.env.PORT;
const port = rawPort && /^[0-9]+$/.test(rawPort) ? Number(rawPort) : 3000;

const dev = process.env.NODE_ENV !== "production";

const app = next({ dev, dir: import.meta.dirname });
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
