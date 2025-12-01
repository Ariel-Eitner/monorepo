# ---- Builder Stage ----
FROM node:22-slim AS builder

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar archivos de configuración de dependencias y TypeScript
COPY package.json package-lock.json ./
COPY nest-cli.json ./
COPY tsconfig*.json ./

# Copiar el código de la aplicación y librerías
COPY apps ./apps
COPY libs ./libs
COPY config ./config
COPY protos ./protos
COPY generated ./generated

# Instalar todas las dependencias (incluyendo devDependencies) para la construcción
RUN npm ci

# Compilar la aplicación gateway-https (esto genera los archivos en dist/apps/gateway-https)
RUN npm run build:gateway

# ---- Runtime Stage ----
FROM node:22-slim AS runner

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar la aplicación compilada desde la etapa builder
# Nota: Se copia solo la aplicación gateway-https (desde dist/apps/gateway-https) al directorio dist en el runner
COPY --from=builder /app/dist/apps/gateway-https ./dist

# Copiar la carpeta config que puede ser necesaria para la ejecución
COPY --from=builder /app/config ./config
COPY --from=builder /app/protos ./protos

# Copiar package.json y package-lock.json para instalar solo dependencias de producción
COPY package.json package-lock.json ./

# Instalar solo las dependencias de producción
RUN npm install --omit=dev

EXPOSE 3000

CMD ["node", "dist/apps/gateway-https/src/main.js"]

