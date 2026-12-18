// TechNova web application (Express). Shows version, build, commit and the Pod that served the request.
const express = require("express");
const os = require("os");
const APP_VERSION = require("./version");

const app = express();

// Values baked into the image by CodeBuild (Docker build arguments) or set by Kubernetes
const info = () => ({
  version: APP_VERSION,
  build: process.env.BUILD_NUMBER || "local",
  commit: process.env.COMMIT_ID || "local",
  pod: process.env.POD_NAME || os.hostname(),
  node: process.env.NODE_NAME || "n/a",
});

// Health check used by Kubernetes readiness/liveness probes and by the tests
app.get("/health", (req, res) => res.json({ status: "ok", version: APP_VERSION }));

// Main page
app.get("/", (req, res) => {
  const i = info();
  res.send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>TechNova Solutions on Amazon EKS</title>
<style>
 body{margin:0;font-family:Segoe UI,Arial,sans-serif;background:linear-gradient(135deg,#232f3e,#37475a 60%,#4b2e05);color:#fff;min-height:100vh;display:flex;flex-direction:column}
 header{display:flex;justify-content:space-between;align-items:center;padding:18px 40px;background:rgba(0,0,0,.25)}
 header b{color:#ff9900} .badge{background:#ff9900;color:#232f3e;font-weight:700;padding:6px 14px;border-radius:20px;font-size:13px}
 main{flex:1;text-align:center;padding:50px 20px}
 .ver{display:inline-block;background:#1abc9c;padding:6px 18px;border-radius:20px;font-weight:700;margin-bottom:16px}
 h1{font-size:42px;margin:0 0 10px} p.t{color:#d5dde6;font-size:18px;margin:0 0 30px}
 table{margin:0 auto;border-collapse:collapse;background:rgba(255,255,255,.08);border-radius:12px;min-width:460px}
 td{padding:9px 18px;border-bottom:1px solid rgba(255,255,255,.12);text-align:left} td:first-child{color:#c9d4df}
 footer{text-align:center;padding:14px;font-size:13px;color:#c9d4df;background:rgba(0,0,0,.25)}
</style></head>
<body>
<header><span style="font-size:22px">TechNova <b>Solutions</b></span><span class="badge">CodePipeline &rarr; Amazon EKS</span></header>
<main>
 <div class="ver">Version <span id="version">${i.version}</span></div>
 <h1>Welcome to TechNova Solutions</h1>
 <p class="t">Built by AWS CodeBuild, stored in Amazon ECR, running on Amazon EKS.</p>
 <table>
  <tr><td>Build number</td><td>${i.build}</td></tr>
  <tr><td>Git commit</td><td>${i.commit}</td></tr>
  <tr><td>Served by Pod</td><td id="pod">${i.pod}</td></tr>
  <tr><td>Worker node</td><td>${i.node}</td></tr>
  <tr><td>Region</td><td>ap-south-1 (Mumbai)</td></tr>
 </table>
</main>
<footer>&copy; 2026 TechNova Solutions &middot; AWS CI/CD to EKS Project &middot; Trainer: Sanjay Sharma</footer>
</body></html>`);
});

module.exports = app;
