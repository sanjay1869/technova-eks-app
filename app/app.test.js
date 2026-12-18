// Tests run by CodeBuild (npm test). If any test fails, the build fails and nothing is deployed.
const test = require("node:test");
const assert = require("node:assert");
const app = require("./app");
const APP_VERSION = require("./version");

let server, base;
test.before(() => new Promise((resolve) => {
  server = app.listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; resolve(); });
}));
test.after(() => server.close());

test("version looks like v1.0, v2.0 ...", () => {
  assert.match(APP_VERSION, /^v\d+\.\d+$/);
});

test("GET /health returns 200 and status ok", async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.status, "ok");
});

test("GET / returns the TechNova page with the version", async () => {
  const res = await fetch(`${base}/`);
  assert.strictEqual(res.status, 200);
  const html = await res.text();
  assert.ok(html.includes("TechNova"), "page must mention TechNova");
  assert.ok(html.includes(APP_VERSION), "page must show the version");
});
