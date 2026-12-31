#!/bin/sh
set -e
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --format=iife --target=es2019 --minify --legal-comments=none --outfile=game.js
