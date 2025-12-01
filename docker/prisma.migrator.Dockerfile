FROM node:22-slim AS prisma-migrator

WORKDIR /app

RUN apt-get update && apt-get install -y openssl libssl3 libssl-dev ca-certificates netcat-openbsd \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./
COPY .env.docker ./.env

RUN npm ci

CMD ["sh", "-c", "\
    echo 'Esperando MySQL...'; \
    until nc -z mysql 3306; do \
        echo 'MySQL no está listo...'; \
        sleep 1; \
    done; \
    echo 'MySQL disponible ✔'; \
    npx prisma generate; \
    echo 'Aplicando migraciones...'; \
    npx prisma migrate deploy; \
    echo 'Migraciones completadas ✔'; \
"]
