# URL Metadata Extractor Docs

[![Runs](https://img.shields.io/badge/runs-801-blue)](https://apify.com/george.the.developer/url-metadata-extractor?fpr=bbquoh)
[![Users](https://img.shields.io/badge/users-3-green)](https://apify.com/george.the.developer/url-metadata-extractor?fpr=bbquoh)
[![Apify Store](https://img.shields.io/badge/Apify-Store-orange)](https://apify.com/george.the.developer/url-metadata-extractor?fpr=bbquoh)
[![License](https://img.shields.io/badge/license-MIT-lightgrey)](LICENSE)

Consumer documentation and examples for the URL Metadata Extractor actor on Apify. Single-endpoint API. URL in, structured head metadata out. Pay per call.

The actor lives on Apify Store: https://apify.com/george.the.developer/url-metadata-extractor?fpr=bbquoh

This repo contains documentation, request/response shape, and integration examples in curl, Node, and Python. The actor source itself is not in this repo.

## What it does

You send a URL. The actor fetches the page head section and returns a structured JSON object with title, description, OpenGraph tags, Twitter card tags, canonical URL, language, charset, and favicon URL.

## Architecture

```mermaid
flowchart LR
    A[Your agent / classifier] -->|POST url| B[Apify Standby]
    B --> C[Target page HEAD]
    C -->|HTML head only| B
    B -->|parse + normalize| D[JSON metadata]
    D --> A
```

## Request flow

```mermaid
sequenceDiagram
    participant App as Your App
    participant API as Apify API
    participant Actor as Metadata Actor
    participant Page as Target URL
    App->>API: POST /acts/.../run-sync-get-dataset-items
    API->>Actor: Spin up standby instance
    Actor->>Page: HEAD/GET request
    Page-->>Actor: HTML head section
    Actor->>Actor: Parse OG, Twitter, canonical
    Actor-->>API: Validated JSON record
    API-->>App: Single record array
```

## Response shape

```json
{
  "url": "https://example.com/article",
  "title": "Example Article Title",
  "description": "A short description of the article",
  "og": {
    "title": "Example Article Title",
    "description": "OG description",
    "image": "https://example.com/og-image.jpg",
    "type": "article",
    "url": "https://example.com/article"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Twitter title",
    "description": "Twitter description",
    "image": "https://example.com/twitter-image.jpg"
  },
  "canonical": "https://example.com/article",
  "language": "en",
  "charset": "utf-8",
  "favicon": "https://example.com/favicon.ico"
}
```

Missing fields return as null, not omitted, so consumer code can rely on a stable schema.

## Pricing

- $0.003 per URL
- No subscription
- No minimum monthly
- Failed extractions do not charge

If the actor cannot return a validated metadata record (target unreachable, non-HTML response, invalid URL), no charge event fires.

## Use cases

1. Content classifiers enriching a feed of inbound links with structured metadata.
2. Agents that want to know what a URL points at before fetching the body and burning tokens on the full page.
3. Link previewers in chat products and bookmarking tools.
4. RSS-to-feed transformers that need OpenGraph images for thumbnails.
5. SEO audit pipelines that compare canonical and OG tags across a set of URLs.

## Examples

See [examples/curl.sh](examples/curl.sh), [examples/node.js](examples/node.js), [examples/python.py](examples/python.py) for working consumer-side snippets that call the public Apify API.

## Authentication

You need an Apify API token. Get one at https://console.apify.com/account/integrations.

```
APIFY_TOKEN=apify_api_xxxxxxxxxxxxxxxxxxxxx
```

The examples in this repo read from `APIFY_TOKEN`.

## Honest tradeoffs

If you only need the page title and you already fetch the page body downstream, parsing the head yourself is free and faster. The actor is worth its price when you specifically want metadata WITHOUT fetching the body, when you need consistent OG fallback rules, or when you want a stable schema across thousands of mixed-source URLs.

JavaScript-rendered metadata (set by client-side scripts) is not captured. Server-rendered head tags only.

## Related actors

- [Domain WHOIS Lookup](https://github.com/the-ai-entrepreneur-ai-hub/domain-whois-lookup-docs) - registrar info as JSON
- [AI Content Detector](https://github.com/the-ai-entrepreneur-ai-hub/ai-content-detector-docs) - score AI-generated text

## License

MIT, see [LICENSE](LICENSE).

The actor source is hosted on Apify and is not included in this repo. This repo is for consumer documentation and examples only.
