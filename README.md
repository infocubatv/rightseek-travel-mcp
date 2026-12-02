# RightSeek Travel MCP

Use the hosted connector to check where RightSeek can search for flights, hotels, and cruises and to research price ranges for specific travel dates and purchase countries.

Public MCP URL: https://rightseek.site/api/travel-mcp

Transport: Streamable HTTP. No account is required to run a search. Availability and current prices vary by dates, purchase country, and inventory.

## Tools

- `rightseek_check_coverage` checks a two-letter purchase-country code and category. For hotel or cruise searches, include the number of guests.
- `rightseek_search_travel` returns rounded price ranges. It needs the country of purchase and the dates and locations relevant to the category. It returns separate results for each quote currency.

The public connector can return a temporary link to an individual RightSeek preview. Preview links expire within 30 minutes or sooner if the quote expires. The preview is free. Any optional research fee is disclosed before payment on the RightSeek website. Airlines, hotels, cruise operators, and booking partners handle the travel reservation.

The [free price research connector](https://rightseek.site/api/travel-insights-mcp) returns price ranges and coverage without transactional links. The [coverage connector](https://rightseek.site/api/travel-coverage-mcp) offers only the country and category coverage check.

[RightSeek](https://rightseek.site/) · [Privacy](https://rightseek.site/privacy) · [Support](https://rightseek.site/help)
