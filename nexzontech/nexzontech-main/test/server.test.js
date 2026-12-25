const assert = require("node:assert/strict");
const { once } = require("node:events");
const { spawn } = require("node:child_process");
const { createServer } = require("node:http");
const net = require("node:net");
const path = require("node:path");
const test = require("node:test");

const projectDir = path.join(__dirname, "..");
const allowedOrigin = "https://nexzontechnologies-source.github.io";
let child;
let baseUrl;
let supabaseServer;
let supabaseUrl;
const supabaseRequests = [];
const savedInquiry = {
  id: 1,
  name: "Test Person",
  email: "test@example.com",
  service: "Basic Business Website",
  idea: "A test project description.",
  status: "new",
  created_at: "2026-01-01T00:00:00Z",
};

async function getFreePort() {
  const server = net.createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}

test.before(async () => {
  supabaseServer = createServer((req, res) => {
    const body = [];
    req.on("data", (chunk) => body.push(chunk));
    req.on("end", () => {
      supabaseRequests.push({
        url: req.url,
        apiKey: req.headers.apikey,
        authorization: req.headers.authorization,
        body: body.length ? JSON.parse(Buffer.concat(body).toString()) : null,
      });
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(req.method === "POST" ? [{ id: savedInquiry.id }] : [savedInquiry]));
    });
  });
  supabaseServer.listen(0, "127.0.0.1");
  await once(supabaseServer, "listening");
  supabaseUrl = `http://127.0.0.1:${supabaseServer.address().port}`;

  const port = await getFreePort();
  baseUrl = `http://127.0.0.1:${port}`;
  child = spawn(process.execPath, ["server.js"], {
    cwd: projectDir,
    env: {
      ...process.env,
      PORT: String(port),
      FRONTEND_ORIGIN: allowedOrigin,
      ADMIN_PASSWORD: "test-only-password",
      SUPABASE_URL: supabaseUrl,
      SUPABASE_SECRET_KEY: "sb_secret_test-key",
    },
    stdio: "ignore",
  });

  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (child.exitCode !== null) throw new Error(`Test server exited with code ${child.exitCode}`);
    try {
      const response = await fetch(`${baseUrl}/health`);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error("Test server did not become ready");
});

test.after(async () => {
  if (child && child.exitCode === null) {
    child.kill();
    await once(child, "exit");
  }
  if (supabaseServer?.listening) {
    await new Promise((resolve, reject) => supabaseServer.close((error) => error ? reject(error) : resolve()));
  }
});

test("health check responds for the hosting platform", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test("only the published site origin can make cross-origin requests", async () => {
  const response = await fetch(`${baseUrl}/api/inquiries`, {
    method: "OPTIONS",
    headers: {
      Origin: allowedOrigin,
      "Access-Control-Request-Method": "POST",
      "Access-Control-Request-Headers": "content-type",
    },
  });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), allowedOrigin);

  const rejected = await fetch(`${baseUrl}/api/inquiries`, {
    method: "OPTIONS",
    headers: { Origin: "https://attacker.example" },
  });
  assert.equal(rejected.status, 403);
  assert.equal(rejected.headers.get("access-control-allow-origin"), null);
});

test("inquiry records require an admin session", async () => {
  const previousRequestCount = supabaseRequests.length;
  const response = await fetch(`${baseUrl}/api/admin/inquiries`, { redirect: "manual" });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "/admin/login");
  assert.equal(supabaseRequests.length, previousRequestCount);

  const login = await fetch(`${baseUrl}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: "test-only-password" }),
  });
  assert.equal(login.status, 200);
  const cookie = login.headers.get("set-cookie").split(";")[0];
  const authorized = await fetch(`${baseUrl}/api/admin/inquiries`, {
    headers: { Cookie: cookie },
  });
  assert.equal(authorized.status, 200);
  assert.deepEqual(await authorized.json(), [savedInquiry]);
});

test("inquiry writes use the Supabase secret key as an API key, not a bearer token", async () => {
  const response = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: {
      Origin: allowedOrigin,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: savedInquiry.name,
      email: savedInquiry.email,
      service: savedInquiry.service,
      idea: savedInquiry.idea,
    }),
  });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: savedInquiry.id });
  const request = supabaseRequests.at(-1);
  assert.equal(request.apiKey, "sb_secret_test-key");
  assert.equal(request.authorization, undefined);
});
