# TechNova Solutions - CI/CD to Amazon EKS

Demo Node.js (Express) web app for the **AWS CI/CD Pipeline to Amazon EKS** class project.
Trainer: **Sanjay Sharma**.

## Flow
GitHub -> CodePipeline (V2) -> CodeBuild (test, docker build, push to ECR, render manifest)
-> EKS deploy action (kubectl apply) -> EKS Auto Mode cluster -> Network Load Balancer -> browser

## Folders and files
| Path | Purpose |
|------|---------|
| `app/app.js` | Express web app (page + `/health`) |
| `app/server.js` | Starts the server on port 3000 |
| `app/version.js` | App version shown on the page - change it to release a new version |
| `app/app.test.js` | Unit tests (run by `npm test`) |
| `package.json` / `package-lock.json` | Node.js project and locked dependencies |
| `Dockerfile` | Two-stage image: `test` stage runs tests, `runtime` stage is pushed to ECR |
| `.dockerignore` | Files not sent to docker build |
| `buildspec.yml` | CodeBuild instructions |
| `k8s/technova-eks-app.yaml` | Namespace + Deployment (2 replicas) + LoadBalancer Service |

## Release a new version
1. Change `app/version.js` from `v1.0` to `v2.0`.
2. `git add . && git commit -m "Release v2.0" && git push`
3. Watch the pipeline, then refresh the Load Balancer URL.

## Run locally (optional, needs Node.js 22+)
```
npm install
npm test
npm start        # http://localhost:3000
```
