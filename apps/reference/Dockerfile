# ---- Builder Stage ----
FROM node:22-slim AS builder

# Establecer el directorio de trabajo
WORKDIR /app


COPY package.json package-lock.json ./
COPY nest-cli.json ./
COPY tsconfig*.json ./


# Copiar el código de la aplicación y librerías
COPY apps ./apps
COPY libs ./libs
COPY config ./config
COPY protos ./protos
COPY generated ./generated
COPY prisma ./prisma

COPY prisma.config.ts ./prisma.config.ts
COPY .env.docker ./.env
RUN npm ci
RUN npm run build:reference

# ---- Runtime Stage ----
FROM node:22-slim AS runner

# Establecer el directorio de trabajo
WORKDIR /app

COPY --from=builder /app/config ./config
COPY --from=builder /app/protos ./protos

COPY package.json package-lock.json ./

RUN npm install 

COPY --from=builder /app/node_modules/.bin/prisma ./node_modules/.bin/prisma
COPY --from=builder /app/node_modules/prisma ./node_modules/prisma

COPY --from=builder /app/dist/apps/reference ./dist
COPY --from=builder /app/prisma ./prisma

COPY --from=builder /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder /app/.env ./.env

# Copiar protos
COPY --from=builder /app/protos ./protos

EXPOSE 50051


CMD ["node", "dist/apps/reference/src/main.js"]


