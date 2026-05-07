// URL Metadata Extractor - Node.js example
// Requires: Node 18+ (built-in fetch), APIFY_TOKEN env var

const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) {
    console.error('Set APIFY_TOKEN env var. Get one at https://console.apify.com/account/integrations');
    process.exit(1);
}

const url = process.argv[2] || 'https://example.com';

const apiUrl = `https://api.apify.com/v2/acts/george.the.developer~url-metadata-extractor/run-sync-get-dataset-items?token=${TOKEN}`;

const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
});

const items = await response.json();
console.log(JSON.stringify(items[0], null, 2));
