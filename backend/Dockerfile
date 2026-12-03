FROM oven/bun:1 AS bun
FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY prisma ./prisma
RUN bun run generate
COPY tsconfig.json ./
COPY src ./src
RUN bun run build

EXPOSE 4000
CMD ["sh", "-c", "bun run migrate && exec node dist/main.js"]
