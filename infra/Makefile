# Docker & deployment commands (run from repo root via `make` or from here)

INFRA_DIR := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))
ROOT_DIR := $(abspath $(INFRA_DIR)/..)
COMPOSE := docker compose
COMPOSE_DEV := $(COMPOSE) -f $(INFRA_DIR)/docker-compose.dev.yml
COMPOSE_PROD := $(COMPOSE) -f $(INFRA_DIR)/docker-compose.yml

.PHONY: help dev dev-build dev-down build up down restart logs logs-app ps health clean clean-cache clean-volumes test lint type-check format-check format test-all deploy deploy-quick shell-app backup install update buildx-setup buildx-build info env-example

.DEFAULT_GOAL := help

help:
	@echo "Infrastructure commands (repo root: $(ROOT_DIR))"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

dev: ## Start development environment
	$(COMPOSE_DEV) up

dev-build: ## Build and start development environment
	$(COMPOSE_DEV) up --build

dev-down: ## Stop development environment
	$(COMPOSE_DEV) down

build: ## Build production Docker image
	$(COMPOSE_PROD) build

up: ## Start production services
	$(COMPOSE_PROD) up -d

down: ## Stop production services
	$(COMPOSE_PROD) down

restart: ## Restart production services
	$(COMPOSE_PROD) restart

logs: ## View logs from all services
	$(COMPOSE_PROD) logs -f

logs-app: ## View Next.js app logs
	$(COMPOSE_PROD) logs -f nextjs-app

ps: ## Show running containers
	$(COMPOSE_PROD) ps

health: ## Check /api/health
	@curl -f http://localhost:3000/api/health && echo " OK" || echo " FAILED"

clean: ## Remove containers, volumes, and images
	$(COMPOSE_PROD) down -v --rmi all
	$(COMPOSE_DEV) down -v --rmi all
	docker system prune -f

clean-cache: ## Prune Docker build cache
	docker builder prune -af

clean-volumes: ## Remove compose volumes
	$(COMPOSE_PROD) down -v

test: ## Run Jest
	cd $(ROOT_DIR) && pnpm test

lint: ## ESLint
	cd $(ROOT_DIR) && pnpm lint

type-check: ## TypeScript
	cd $(ROOT_DIR) && pnpm check-types

format-check: ## Prettier check
	cd $(ROOT_DIR) && pnpm check-format

format: ## Format code
	cd $(ROOT_DIR) && pnpm format

test-all: ## Types, format, lint, test, build
	cd $(ROOT_DIR) && pnpm test-all

deploy: build up ## Build and start production
	@$(MAKE) health

deploy-quick: ## Pull and restart production
	$(COMPOSE_PROD) pull
	$(COMPOSE_PROD) up -d
	@$(MAKE) health

shell-app: ## Shell into production container
	docker exec -it nextjs-app sh

backup: ## Backup env and compose files
	@mkdir -p $(ROOT_DIR)/backups
	tar -czf $(ROOT_DIR)/backups/backup-$$(date +%Y%m%d-%H%M%S).tar.gz -C $(ROOT_DIR) .env infra/docker-compose.yml

install: ## Install dependencies locally
	cd $(ROOT_DIR) && pnpm install

update: ## Interactive dependency updates
	cd $(ROOT_DIR) && pnpm update

buildx-setup: ## Setup Docker Buildx
	docker buildx create --name nextjs-builder --use || true
	docker buildx inspect --bootstrap

buildx-build: ## Multi-platform build with cache
	docker buildx build \
		--platform linux/amd64,linux/arm64 \
		-f $(INFRA_DIR)/Dockerfile \
		--cache-from type=registry,ref=nextjs-app:buildcache \
		--cache-to type=registry,ref=nextjs-app:buildcache,mode=max \
		-t nextjs-app:latest \
		--load \
		$(ROOT_DIR)

info: ## Show toolchain versions
	@node --version
	@pnpm --version
	@docker --version
	@$(COMPOSE) version

env-example: ## Create .env from example
	cp $(ROOT_DIR)/.env.example $(ROOT_DIR)/.env
