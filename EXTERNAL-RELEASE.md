# External distribution: RightSeek 1.3.0 candidate

This is preparation for updating existing listings, not a claim of publication. Use only the existing official MCP namespace `site.rightseek/travel` and LobeHub identifier `infocubatv-rightseek-travel-mcp`. The source site defines 18 tools. This candidate combines the previously synchronized two travel definitions, the 14 currently deployed analytical definitions, the price-research alias and route-history schema from the site source. The release checker must confirm exact parity with the live catalogue; if there is drift, refresh the static definitions from the canonical endpoint before publication.

## Release validation (no provider calls)

- `node --test tests/check-external-release.test.mjs`
- `node scripts/check-external-release.mjs`

The second command checks only initialize and tools/list; it does not change Sites, consume supplier quota or publish externally. If it fails, do not claim external availability or re-register a duplicate connector.

## Existing external listings

- Official MCP Registry: update the existing reverse-DNS namespace, using the publisher's existing domain-verification signing setup. Do not replace domain proof or use GitHub OIDC to create a new namespace. After validation, use the official mcp-publisher validate and authenticated publish commands and verify the version in the public registry API.
- LobeHub: update the existing identifier using the 18-tool lhm.plugin.json after exact live parity; check validation and listing state.
- OpenAI app/plugin: the root manifests retain the existing price-research-only scope. The proposed replacement pair in review/ preserves the plugin identifier, adds analytical capabilities and review examples, and uses the canonical endpoint. It is not an approved update. Follow the applicable app review process and only replace the active pair when the broader scope is authorized.
- Glama and other registry importers: refresh the existing entry if stale; do not create duplicates. No direct update, acceptance, indexing, traffic or ranking is implied.
- Wever: preserve the existing endpoint and ownership. No change to commercial routing, price, consent or proof is authorized by this release.

Official registry authentication: https://modelcontextprotocol.io/registry/authentication
Registry remote-only quickstart: https://modelcontextprotocol.io/registry/quickstart

## Review package and QA evidence (2026-12-15)

The review candidate `review/rightseek-unified-1.1.0.zip` contains only root plugin.json, root mcp.json and the existing assets/icon.png, copied byte-for-byte from the candidate sources. It is for updating the existing plugin, not registering another one. Its changed MCP path and metadata require the applicable OpenAI update/review flow; if the portal does not permit the path change, use the documented support process rather than replacing the published plugin. The active root manifests are unchanged.

Five Node regression tests passed (5/5) against eight GitHub blobs whose hashes matched the candidate commit `28f3a2173a6648559e615001f3de9544e2a9e5ac`. The external live check returned RELEASE NOT PRESENT (1.2.0), so no external 1.3.0 update was submitted. The existing registry identity and LobeHub listing remain intact. No credentials or payments were used.

Existing listings: https://lobehub.com/mcp/infocubatv-rightseek-travel-mcp and https://glama.ai/mcp/connectors/site.rightseek/travel. Glama imports official MCP Registry listings automatically (hourly according to its FAQ); do not submit a duplicate. See https://glama.ai/mcp/faq and https://developers.openai.com/plugins/deploy/submission for the current update procedures.
