import "dotenv/config";
import express from "express";
import { createServer } from "http";
import fs from "fs";
import net from "net";
import path from "path";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { ENV } from "./env";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // #region agent log
  const adminDir = path.resolve(import.meta.dirname, "../../client/src/pages/admin");
  const adminFiles = fs.existsSync(adminDir) ? fs.readdirSync(adminDir) : [];
  const dashboardPath = path.join(adminDir, "AdminDashboard.tsx");
  const dashboardExists = fs.existsSync(dashboardPath);
  const altNames = adminFiles.filter((f) => /dashboard/i.test(f));
  fetch("http://127.0.0.1:7332/ingest/718797ae-1185-4138-915f-2c83413c00f0", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "0a29b0" },
    body: JSON.stringify({
      sessionId: "0a29b0",
      runId: "post-fix",
      hypothesisId: "A",
      location: "server/_core/index.ts:startServer",
      message: "AdminDashboard file existence check",
      data: { dashboardExists, dashboardPath, adminFiles, altNames },
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  fetch("http://127.0.0.1:7332/ingest/718797ae-1185-4138-915f-2c83413c00f0", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "0a29b0" },
    body: JSON.stringify({
      sessionId: "0a29b0",
      runId: "post-fix",
      hypothesisId: "D",
      location: "server/_core/index.ts:startServer",
      message: "Analytics and OAuth env check",
      data: {
        viteAnalyticsEndpoint: process.env.VITE_ANALYTICS_ENDPOINT ?? null,
        viteAnalyticsWebsiteId: process.env.VITE_ANALYTICS_WEBSITE_ID ?? null,
        oauthConfigured: Boolean(ENV.oAuthServerUrl),
        nodeEnv: process.env.NODE_ENV ?? null,
        analyticsScriptRemoved: true,
      },
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  // #endregion

  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // #region agent log
  app.use((req, _res, next) => {
    if (req.path === "/" || req.path.includes("App.tsx") || req.path.includes("umami") || req.path.includes("VITE_ANALYTICS")) {
      fetch("http://127.0.0.1:7332/ingest/718797ae-1185-4138-915f-2c83413c00f0", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "0a29b0" },
        body: JSON.stringify({
          sessionId: "0a29b0",
          runId: "post-fix",
          hypothesisId: "E",
          location: "server/_core/index.ts:requestLogger",
          message: "Incoming request related to page load",
          data: { method: req.method, path: req.path, originalUrl: req.originalUrl },
          timestamp: Date.now(),
        }),
      }).catch(() => {});
    }
    next();
  });
  // #endregion

  registerStorageProxy(app);
  registerOAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
