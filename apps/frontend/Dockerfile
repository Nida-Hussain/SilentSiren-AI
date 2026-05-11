# Build Stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY packages/shared packages/shared
COPY apps/frontend apps/frontend
RUN npm install
RUN npm run build --workspace=@silentsiren/shared
RUN npm run build --workspace=frontend

# Production Stage
FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/apps/frontend/.next ./apps/frontend/.next
COPY --from=builder /app/apps/frontend/public ./apps/frontend/public
COPY --from=builder /app/apps/frontend/package.json ./apps/frontend/package.json
RUN npm install --omit=dev --workspace=frontend
EXPOSE 3000
CMD ["npm", "start", "--workspace=frontend"]
