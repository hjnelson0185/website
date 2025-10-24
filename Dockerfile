# Multi-stage Dockerfile for a small Node.js app
# Build minimal production image

FROM node:18-alpine AS deps
WORKDIR /app

# Install only production dependencies to keep image small
COPY package.json package-lock.json* ./
RUN npm install --only=production --no-audit --no-fund || true

FROM node:18-alpine AS runner
WORKDIR /app

# Copy installed modules and app source
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000

# Use the built-in entrypoint
CMD ["node", "src/index.js"]

