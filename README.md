# RightSeek Travel MCP

Use the hosted connector to check where RightSeek can search for flights, hotels, and cruises and to research price ranges for specific travel dates and purchase countries.

Public MCP URL: https://rightseek.site/api/travel-mcp

Transport: Streamable HTTP. No account is required to run a search. Availability and current prices vary by dates, purchase country, and inventory.

## Official site and guide

[RightSeek](https://rightseek.site/) searches for flights, hotels, and cruises using your specific travel dates, travelers, and purchase market. RightSeek charges to unlock the details of the selected result from that exact search; it does not reserve or sell the trip. The travel supplier handles any booking and travel payment separately.

- [English: What the RightSeek unlock fee covers and when it is refunded](https://rightseek.site/en/how-rightseek-works/)
- [Español: Qué pagas al desbloquear un resultado y cuándo se reembolsa](https://rightseek.site/es/desbloqueo-y-reembolsos)

## Tools

- `rightseek_check_coverage` checks a two-letter purchase-country code and category. For hotel or cruise searches, include the number of guests.
- `rightseek_search_travel` returns rounded price ranges. It needs the country of purchase and the dates and locations relevant to the category. It returns separate results for each quote currency.

The public connector can return a temporary link to an individual RightSeek preview. Preview links expire within 30 minutes or sooner if the quote expires. The preview is free. RightSeek shows the fee before checkout if you choose to unlock that exact result on the website. Airlines, hotels, cruise operators, and booking partners handle the travel reservation.

The [free price research connector](https://rightseek.site/api/travel-insights-mcp) returns price ranges and coverage without transactional links. The [coverage connector](https://rightseek.site/api/travel-coverage-mcp) offers only the country and category coverage check.

[RightSeek](https://rightseek.site/) · [Privacy](https://rightseek.site/privacy) · [Support](https://rightseek.site/help)

## Traveler worksheet

- [Cruise quote comparison worksheet](community/cruise-quote-comparison-worksheet.md): a copyable table for comparing two offers on the same sailing.
