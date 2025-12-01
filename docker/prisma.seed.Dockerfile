FROM node:22-slim AS prisma-seeder

WORKDIR /app

RUN apt-get update && apt-get install -y openssl libssl3 libssl-dev ca-certificates netcat-openbsd \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./
COPY .env.docker ./.env
COPY libs ./libs
COPY generated ./generated

RUN npm ci

CMD ["sh", "-c", "\
    echo 'Esperando MySQL...'; \
    until nc -z mysql 3306; do \
        echo 'MySQL no está listo...'; \
        sleep 1; \
    done; \
    echo 'MySQL disponible ✔'; \
    echo 'Generando Prisma Client...'; \
    npx prisma generate; \
    echo 'Ejecutando seeds...'; \
    npx prisma db seed; \
    echo 'Seeds completados ✔'; \
"]
