"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");

const { initDb } = require("./db");
const { routes } = require("./routes");
const {
  MIME,
  readBody,
  parseCookies,
  sendJson,
  sendText,
  setCookie,
  HttpError
} = require("./http-utils");
const {
  COOKIE_NAME,
  SESSION_TTL_DAYS,
  getSessionUser
} = require("./auth");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.resolve(__dirname, "..");
const BLOCKED_DIRS = ["backend", "node_modules", ".git"];

/* ------------------------- compile route paths ------------------------ */

const compiled = routes.map((r) => {
  const keys = [];
  const pattern = r.path
    .replace(/\/:([A-Za-z0-9_]+)/g, (_, key) => {
      keys.push(key);
      return "/([^/]+)";
    });
  return { ...r, regex: new RegExp(`^${pattern}/?$`), keys };
});

function matchRoute(method, pathname) {
  for (const route of compiled) {
    if (route.method !== method) continue;
    const match = pathname.match(route.regex);
    if (match) {
      const params = {};
      route.keys.forEach((k, i) => (params[k] = decodeURIComponent(match[i + 1])));
      return { route, params };
    }
  }
  return null;
}

/* ------------------------------ static ------------------------------- */

function isBlocked(pathname) {
  const parts = pathname.split("/").filter(Boolean);
  return parts.some((p) => BLOCKED_DIRS.includes(p));
}

function serveStatic(req, res, pathname) {
  if (isBlocked(pathname)) {
    sendText(res, 403, "Forbidden");
    return;
  }
  let rel = decodeURIComponent(pathname);
  if (rel === "/" || rel === "") rel = "/index.html";
  const filePath = path.join(ROOT, rel);
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(ROOT)) {
    sendText(res, 403, "Forbidden");
    return;
  }

  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      const notFound = path.join(ROOT, "404.html");
      fs.readFile(notFound, (nfErr, html) => {
        if (nfErr) {
          sendText(res, 404, "Not found");
          return;
        }
        res.writeHead(404, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Length": Buffer.byteLength(html)
        });
        res.end(html);
      });
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "no-cache"
    });
    fs.createReadStream(resolved).pipe(res);
  });
}

/* ------------------------------ server ------------------------------- */

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;

  const origin = req.headers.origin;
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": req.headers.origin || "*",
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    });
    res.end();
    return;
  }

  const matched = matchRoute(req.method, pathname);
  if (!matched) {
    if (pathname.startsWith("/api/")) {
      sendJson(res, 404, { error: "Endpoint not found." });
    } else {
      serveStatic(req, res, pathname);
    }
    return;
  }

  try {
    const cookies = parseCookies(req);
    const token = cookies[COOKIE_NAME] || null;
    const user = getSessionUser(token);
    const body = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method)
      ? await readBody(req)
      : {};

    const ctx = {
      req,
      res,
      params: matched.params,
      query: Object.fromEntries(url.searchParams),
      body,
      token,
      user,
      setSessionCookie: (t) =>
        setCookie(res, COOKIE_NAME, t, {
          maxAge: SESSION_TTL_DAYS * 24 * 60 * 60
        }),
      clearSessionCookie: () =>
        setCookie(res, COOKIE_NAME, "", { maxAge: 0 })
    };

    const data = await matched.route.handler(ctx);
    if (data !== undefined) sendJson(res, 200, data);
  } catch (err) {
    if (res.headersSent) return;
    const status = err instanceof HttpError ? err.status : 500;
    if (status === 500) console.error("[BeautyNest API]", err);
    sendJson(res, status, {
      error: status === 500 ? "Internal server error." : err.message
    });
  }
});

initDb();

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error("");
    console.error(`  Port ${PORT} is already in use.`);
    console.error("  Either close the other program, or start on another port:");
    console.error("    PowerShell:  $env:PORT=4000; node server.js");
    console.error("    CMD:         set PORT=4000 && node server.js");
    console.error("");
  } else {
    console.error("[BeautyNest] Failed to start:", err);
  }
  process.exit(1);
});

server.listen(PORT, () => {
  console.log("");
  console.log("  BeautyNest backend running");
  console.log(`  → http://localhost:${PORT}`);
  console.log(`  → API base: http://localhost:${PORT}/api`);
  console.log("");
  console.log("  Keep this window open while using the site.");
  console.log("  Press Ctrl+C to stop.");
  console.log("");
});
