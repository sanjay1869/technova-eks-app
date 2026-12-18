// Starts the web server. Port 3000 must match containerPort in k8s/technova-eks-app.yaml
const app = require("./app");
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => console.log(`TechNova app listening on port ${PORT}`));

// Graceful shutdown: Kubernetes sends SIGTERM before stopping a Pod during a rolling update
process.on("SIGTERM", () => {
  console.log("SIGTERM received - closing server");
  server.close(() => process.exit(0));
});
