#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -f ".env" ] && [ -f ".env.example" ]; then
  cp .env.example .env
fi

HOST_PORT_VAL="$(grep -E '^[[:space:]]*HOST_PORT=' .env 2>/dev/null | head -n1 | cut -d= -f2- | tr -d '\r[:space:]' || true)"
HOST_PORT_VAL="${HOST_PORT_VAL:-3050}"

if command -v docker >/dev/null 2>&1; then
  echo "[WANGUN] Membangun & menyalakan container wangun-app (https://wangun.bangkit.io)..."
  docker compose up -d --build --force-recreate
  if [ -d "/data/coolify/proxy/dynamic" ]; then
    cp traefik/wangun.yaml /data/coolify/proxy/dynamic/wangun.yaml
    echo "[WANGUN] Konfigurasi Traefik disalin ke /data/coolify/proxy/dynamic/wangun.yaml"
  fi
  docker compose ps
else
  echo "[WANGUN] Menjalankan build & server langsung di port ${HOST_PORT_VAL}..."
  npm run build
fi

echo "[WANGUN] Memverifikasi /api/health pada http://127.0.0.1:${HOST_PORT_VAL}/api/health ..."
for _ in $(seq 1 15); do
  if curl -fsS "http://127.0.0.1:${HOST_PORT_VAL}/api/health"; then
    echo ""
    echo "[OK] WANGUN UI Manager & WYSIWYG Studio aktif di https://wangun.bangkit.io (port ${HOST_PORT_VAL})!"
    exit 0
  fi
  sleep 1
done

echo "[WARN] Layanan belum merespons di port ${HOST_PORT_VAL}."
