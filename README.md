# RightSeek MCP — compare flights, hotels, family cruises, housing and vehicles

**Remote MCP endpoint** · `https://rightseek.site/api/travel-mcp` (Streamable HTTP). Free travel search with `rightseek_search`. For authorized prepaid comparisons use `rightseek_intelligence`.

**Español** · Busca vuelos, hoteles y cruceros gratis. Compara gastos de viaje, alquileres por código postal y costes de vehículos con análisis de pago.

[Worked examples](comparisons.md) · [Ejemplos en español](https://rightseek.site/es/for-agents) · [121 locales](languages.md)


RightSeek helps people compare travel, housing and vehicles. Search for flights, hotels and cruises and open available offer details for free. Travel reservations and payments take place directly with the supplier. Optional prepaid Intelligence is a separate analysis service.

[RightSeek](https://rightseek.site/) · [Intelligence workspace](https://rightseek.site/intelligence) · [Free access and payment help](https://rightseek.site/access-and-refunds) · [Ayuda en español](https://rightseek.site/es/desbloqueo-y-reembolsos)

## Find the right analysis · Encuentra el análisis adecuado

[Browse categories in 121 locales](languages.md) · [Machine-readable category names](https://rightseek.site/rightseek-categories.json) · [Languages](https://rightseek.site/languages)

| English | Español |
| --- | --- |
| Compare flight prices including baggage | Comparar precios de vuelos con equipaje |
| Compare hotel totals including taxes | Comparar el coste total de hoteles con impuestos |
| Compare family cruise fares for the same cabin and ages | Comparar cruceros familiares con el mismo camarote y edades |
| Compare housing costs and US rent by ZIP code | Comparar viviendas y alquileres por código postal en EE. UU. |
| Compare vehicle purchase and running costs | Comparar costes de compra y uso de vehículos |

Use rightseek_search for free travel searches. Use rightseek_intelligence for authorized paid comparisons of supplied quotes. Historical data varies by market. Language support does not guarantee inventory.

## Compare housing and vehicle costs / Compara costos de vivienda y vehículos

Visit [housing and vehicle cost examples](https://rightseek.site/market?utm_source=github#market-cost-guide) or [ejemplos en español](https://rightseek.site/market?lang=es&utm_source=github#market-cost-guide). These are public educational examples, not live inventory or guaranteed savings.

- Compare rent, utilities and commuting for the same month. Keep deposits and moving expenses separate. A HUD benchmark is not a rental offer.
- Compare purchase and running costs for the same annual mileage, fuel price and vehicle specifications. Insurance, financing, taxes and maintenance must be considered separately.

The [area comparison](https://rightseek.site/market?tab=move&utm_source=github) and [vehicle section](https://rightseek.site/market?tab=car&utm_source=github) are existing website tools. Optional prepaid analysis is separate; never spend a credit without explicit consent.

## Connect to RightSeek

Canonical remote Streamable HTTP endpoint: **https://rightseek.site/api/travel-mcp**.

The published endpoint was verified on December 19, 2026 as **2.0.0**, exposing two tools. This repository documents that live release; external directories and the official registry may still show an earlier version. Listing is not approval by a client or evidence of authenticated execution.

| Tool | Purpose and access |
| --- | --- |
| `rightseek_search` | Free flight, hotel and cruise search; up to three matches and ten searches per UTC day. No payment or booking. |
| `rightseek_intelligence` | Analysis using supported calculations and historical references. An authorized private bearer credential, explicit consent and a unique request UUID are required. One prepaid credit is used on a successful analysis. |

Supply the purchase country, dates, party and children's ages when relevant. Include infants and seating requirements. Hotel and cruise guest counts are adults, with children supplied separately. Do not substitute adult prices for missing family quotes. Coverage is eligibility, not inventory. Prices and temporary previews can expire; confirm the total, charges and availability with the provider.

### Which connection should I use?

Use `/api/travel-mcp` for the two-tool public contract across all five categories. The repository’s `mcp.json` uses `/api/travel-insights-mcp`, a compatibility endpoint that also lists three travel research tools. Listing an analysis tool does not authorize spending.

### Separate travel-price research

The dedicated endpoint **https://rightseek.site/api/travel-prices-mcp** exposes `rightseek_check_coverage`, `rightseek_search_travel` and `rightseek_research_travel_prices`. Use price research without preview links when only rounded price ranges are needed. The registered price-research endpoint and other existing compatibility aliases are not new installations of a separate paid product.

### Intelligence

Supported analysis includes saved-option cost comparisons, historical flight punctuality and fares, housing benchmarks and trends, vehicle efficiency and other dated factual references. The live input schema is authoritative; not every question has supported data. A historical reference is not current inventory, appraisal or a forecast.

The signed-in web workspace offers **100 monthly credits for USD 9.99** (monthly renewal; cancel future renewals through Stripe) or **100 credits for a one-time USD 10 purchase**. The agent credit flow is separate: use [agent credit setup](https://rightseek.site/agent-payments.txt) for authorization and explicitly approved one-time purchases. Do not send bearer credentials in URLs or tool arguments. Use a new requestId for each inquiry and reuse it only to retry the identical request. No analysis credit is consumed for an incomplete result.

## Connect using a compatible MCP client

For example, a Codex-style configuration can contain:

```toml
[mcp_servers.rightseek_travel]
url = "https://rightseek.site/api/travel-mcp"
```

See [connection examples](connections.json). These examples are not proof of compatibility or approval in every directory. Discover current tools without starting any searches or analysis:

```sh
curl -sS https://rightseek.site/api/travel-mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Privacy and boundaries

Do not include payment information, passwords, or unnecessary personal data in a question. The public service does not make travel bookings. The separate private commercial agent distribution service is credential-scoped, requires source permissions, and has billing disabled. Public documentation does not grant redistribution rights. The historical price-research plugin manifest is maintained separately from this unified MCP release and is not proof of an approved ChatGPT app.

[AI assistant integrations](https://rightseek.site/for-agents) · [Integraciones de IA en español](https://rightseek.site/es/for-agents) · [Privacy](https://rightseek.site/privacy) · [Travel research privacy](https://rightseek.site/travel-research-privacy) · [Terms](https://rightseek.site/terms) · [Support](https://rightseek.site/help)

## Traveler worksheet

- [Cruise quote comparison worksheet](community/cruise-quote-comparison-worksheet.md): compare two offers for the same sailing.
