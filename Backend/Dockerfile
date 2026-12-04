FROM node:24-alpine AS base

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force


COPY server.js ./
COPY src ./src
COPY scripts ./scripts

RUN addgroup -S appgroup && adduser -S appuser -G appgroup && chown -R appuser:appgroup /app
USER appuser

EXPOSE 5000

# Backend entry point start kar rahe hain
CMD ["node", "server.js"]