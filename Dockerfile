# ---------------------------------------------------------------------------
# TechNova EKS app - Dockerfile (two stages)
# Base image comes from Amazon ECR Public (not Docker Hub) to avoid Docker Hub
# pull rate limits in CodeBuild.
# ---------------------------------------------------------------------------

# Stage 1: "test" - installs ALL dependencies and runs the unit tests.
# buildspec.yml builds this stage first. If a test fails, the build stops here.
FROM public.ecr.aws/docker/library/node:24-alpine AS test
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci
COPY app ./app
RUN npm test

# Stage 2: "runtime" - the small image that is pushed to ECR and runs on EKS.
FROM public.ecr.aws/docker/library/node:24-alpine AS runtime
WORKDIR /usr/src/app
ENV NODE_ENV=production \
    PORT=3000
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY app ./app
RUN rm -f app/*.test.js

# Build information passed in by CodeBuild (docker build --build-arg ...)
ARG BUILD_NUMBER=local
ARG COMMIT_ID=local
ENV BUILD_NUMBER=$BUILD_NUMBER \
    COMMIT_ID=$COMMIT_ID

EXPOSE 3000
# Run as the non-root "node" user that ships with the official image
USER node
CMD ["node", "app/server.js"]
