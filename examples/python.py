"""URL Metadata Extractor - Python example.

Requires: requests, APIFY_TOKEN env var.
    pip install requests
"""

import json
import os
import sys

import requests

TOKEN = os.environ.get('APIFY_TOKEN')
if not TOKEN:
    print('Set APIFY_TOKEN env var. Get one at https://console.apify.com/account/integrations')
    sys.exit(1)

url = sys.argv[1] if len(sys.argv) > 1 else 'https://example.com'

api_url = (
    'https://api.apify.com/v2/acts/george.the.developer~url-metadata-extractor'
    f'/run-sync-get-dataset-items?token={TOKEN}'
)

response = requests.post(api_url, json={'url': url}, timeout=60)
response.raise_for_status()
items = response.json()
print(json.dumps(items[0], indent=2))
