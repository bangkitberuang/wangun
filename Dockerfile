FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm install --include=dev --no-audit --no-fund

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3050
ENV APP_DOMAIN=wangun.bangkit.io
ENV WORKSPACE_ROOT=/workspace
ENV KARAKTER_JABAR_DIR=/workspace/karakter-jabar

EXPOSE 3050

CMD ["node", "server/index.mjs"]
