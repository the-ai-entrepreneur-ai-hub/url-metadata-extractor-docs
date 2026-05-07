#!/usr/bin/env bash
# URL Metadata Extractor - curl example
# Requires: APIFY_TOKEN env var

set -euo pipefail

if [ -z "${APIFY_TOKEN:-}" ]; then
    echo "Set APIFY_TOKEN env var first. Get one at https://console.apify.com/account/integrations"
    exit 1
fi

URL="${1:-https://example.com}"

curl -s -X POST \
    "https://api.apify.com/v2/acts/george.the.developer~url-metadata-extractor/run-sync-get-dataset-items?token=${APIFY_TOKEN}" \
    -H "Content-Type: application/json" \
    -d "$(jq -n --arg u "$URL" '{url: $u}')" \
    | jq '.[0]'
