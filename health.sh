#!/usr/bin/env bash
set -euo pipefail

PORT_TO_CHECK="${APP_PORT:-${PORT:-3000}}"
curl -fsS "http://127.0.0.1:${PORT_TO_CHECK}/health" >/dev/null
