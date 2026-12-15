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
