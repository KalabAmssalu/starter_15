# Infrastructure

Docker, CI/CD, and deployment assets for this project.

## Layout

| File                        | Purpose                                           |
| --------------------------- | ------------------------------------------------- |
| `Dockerfile`                | Production multi-stage build (context: repo root) |
| `Dockerfile.dev`            | Development image with hot reload                 |
| `Dockerfile.local`          | Copy pre-built `.next/standalone` from host       |
| `docker-compose.yml`        | Production stack                                  |
| `docker-compose.dev.yml`    | Dev stack with volume mounts                      |
| `Jenkinsfile`               | CI/CD pipeline                                    |
| `Makefile`                  | Convenience commands                              |
| `DOCKER_TROUBLESHOOTING.md` | Build debugging notes                             |

## Commands

From the **repository root**:

```bash
make dev          # docker compose dev
make deploy       # build + up production
make health       # curl /api/health
```

Or from this folder:

```bash
make -f infra/Makefile dev
```

## Jenkins

Set the pipeline **Script Path** to `infra/Jenkinsfile` (Multibranch / Pipeline from SCM).

The root `Jenkinsfile` points Jenkins to this file for default discovery.

## Build context

All Dockerfiles use the **repository root** as build context (`context: ..` in compose files). `.dockerignore` lives at the repo root.

## Local fast prod image

```bash
pnpm build
docker build -f infra/Dockerfile.local -t nextjs-app:local .
docker run -p 3000:3000 nextjs-app:local
```
