# RightSeek · Travel and decision intelligence

RightSeek helps people compare travel, homes, rentals and vehicles, and evaluate complete costs. On the [website](https://rightseek.site/) travel searches and all offer details are free. Travelers book and pay with the travel provider. RightSeek does not reserve travel or collect travel payment.

[English: Free offer details and previous purchases](https://rightseek.site/access-and-refunds) · [Español: Acceso gratuito y compras anteriores](https://rightseek.site/es/desbloqueo-y-reembolsos)

## Connect to RightSeek Travel

Use **https://rightseek.site/api/travel-mcp** with Streamable HTTP. This public endpoint requires no API key. Version 1.3.0 exposes 18 tools through one connection, verified on December 15, 2026. Source availability and quotas apply. External directories may show an earlier version.

Existing clients can continue using the dedicated endpoints for travel insights, coverage and intelligence. Only the unified endpoint is needed for a new installation.

## Travel tools

- `rightseek_check_coverage`: check a purchase market and category. Include the actual dates, party and route/destination to assess eligibility; coverage is not confirmation of inventory.
- `rightseek_search_travel`: search connected sources and return approximate price bands by currency. Results can include temporary preview links.
- `rightseek_research_travel_prices` returns price bands without individual preview links.

Travel searches can consume provider quota and save an anonymous search record. Include the purchase country explicitly, and each child’s age when traveling with children. Flight passenger counts include children; hotel and cruise guest counts are adults, with children supplied separately. Never substitute adult rates for missing family quotes. Links and prices can expire. Check the final price, charges, terms and availability with the seller.

## RightSeek Intelligence

The same connector includes 15 tools for comparing costs and reading dated references. Use [the interactive workspace](https://rightseek.site/intelligence) or the [live REST catalog with input schemas](https://rightseek.site/api/intelligence). Discover the actual installed tools through MCP `tools/list`; the deployed catalog is authoritative.

| Tool | Purpose |
| --- | --- |
| `rightseek_compare_options` | Complete or incomplete costs, budgets, refundable cash and time tradeoffs |
| `rightseek_optimize_bundles` | Bounded compatible combinations of supplied options |
| `rightseek_market_sample` | Descriptive comparisons of caller-supplied historical prices |
| `rightseek_compare_offer_identity` | Compare declared asset identities and economic terms |
| `rightseek_transport_reference` | Dated EIA fuel averages and BTS airport-origin fare means |
| `rightseek_flight_route_history` | Dated US route performance by direction and carrier |
| `rightseek_flight_punctuality` | Historical US airport and carrier performance |
| `rightseek_vehicle_costs` | Purchase and energy-cost scenarios |
| `rightseek_vehicle_efficiency` | Official vehicle efficiency lookup, dated archive fallback |
| `rightseek_vehicle_efficiency_archive` | Bundled EPA/DOE vehicle configuration snapshot |
| `rightseek_vehicle_safety` | Model recall campaigns and exact NCAP variants |
| `rightseek_housing_reference` | HUD ZIP-level gross-rent benchmarks |
| `rightseek_housing_trends` | Historical state/DC FHFA house-price indices |
| `rightseek_metro_trends` | Historical FHFA metropolitan indices |
| `rightseek_housing_budget` | Monthly housing-cost scenarios |

These fifteen tools were observed in the published catalog on December 15, 2026. Check the live catalog for changes. Arithmetic uses caller-supplied assumptions and cannot verify a quote, predict prices or certify a bargain. Historical datasets are not current inventory. Some official reference tools may fetch public data; others operate locally. Check each result's source, date and execution metadata. No analysis payment or booking occurs.

## Connect using a compatible MCP client

Use the remote HTTP URLs above in an MCP-capable client. For example, a Codex-style configuration can contain:

```toml
[mcp_servers.rightseek_travel]
url = "https://rightseek.site/api/travel-mcp"
```

For a client that accepts remote HTTP `mcpServers` JSON, see [the standalone connection examples](connections.json). These examples are not a claim that every client supports remote MCP, or that RightSeek is approved in every client's app directory.

Discover the current tools without executing supplier searches:

```sh
curl -sS https://rightseek.site/api/travel-mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Privacy and boundaries

Do not supply credentials, payment information or unnecessary personal information. Public travel research is not a booking service, and public analytical tools are not private commercial listing feeds. The private agent distribution service is separate, credential-scoped and has billing disabled. The public documentation does not grant source data redistribution rights or access to private code.

[RightSeek](https://rightseek.site/) · [Privacy](https://rightseek.site/privacy) · [Travel research privacy](https://rightseek.site/travel-research-privacy) · [Terms](https://rightseek.site/terms) · [Support](https://rightseek.site/help)

## Traveler worksheet

- [Cruise quote comparison worksheet](community/cruise-quote-comparison-worksheet.md): a copyable table for comparing two offers on the same sailing.
