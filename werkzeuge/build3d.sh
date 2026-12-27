#!/bin/sh
# Baut gw3d.js aus quelle-3d/ (braucht three und esbuild; Ordner mit node_modules als erster Wert, sonst wird er unter /tmp/gw3d-bau angelegt)
cd "$(dirname "$0")/.." || exit 1
N="${1:-/tmp/gw3d-bau}"
[ -d "$N/node_modules/three" ] || { mkdir -p "$N" && (cd "$N" && npm init -y >/dev/null && npm i three@0.188.0 esbuild >/dev/null) || exit 1; }
NODE_PATH="$N/node_modules" "$N/node_modules/.bin/esbuild" quelle-3d/haupt.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=gw3d.js --banner:js="/* Goetterwacht 3D. Enthaelt three.js (MIT-Lizenz, Copyright 2010-2026 three.js authors, https://threejs.org/license). Quelle: quelle-3d/ */"
