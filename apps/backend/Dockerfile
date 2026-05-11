# Build Stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY packages/shared packages/shared
COPY apps/backend apps/backend
RUN npm install
RUN npm run build --workspace=@silentsiren/shared
RUN npm run build --workspace=backend

# Production Stage
FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/packages/shared/package.json ./packages/shared/package.json
COPY --from=builder /app/apps/backend/dist ./apps/backend/dist
COPY --from=builder /app/apps/backend/package.json ./apps/backend/package.json
RUN npm install --omit=dev --workspace=backend
EXPOSE 3001
CMD ["npm", "start", "--workspace=backend"]
