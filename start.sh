#!/usr/bin/env bash
set -euo pipefail

export APP_PORT="${APP_PORT:-${PORT:-3000}}"
export APP_HOSTNAME="${APP_HOSTNAME:-0.0.0.0}"
exec node server.js
