# --- STAGE 1: Builder ---
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

# --- STAGE 2: Production Runtime ---
FROM node:20-alpine
WORKDIR /app

# Security: Run as non-root user (built into node image)
USER node

# Copy only production dependencies and source code with correct ownership
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node server.js ./

EXPOSE 5000

# Native container healthcheck
HEALTHCHECK --interval=15s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5000/health || exit 1

CMD ["node", "server.js"]