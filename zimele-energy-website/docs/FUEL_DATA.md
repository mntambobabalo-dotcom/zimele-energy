# Fuel pricing connection

The default feed is `public/fuel-prices.json`. Vite copies it into `dist/`. The app reads it when opened and refreshes it every fifteen minutes. Publishing updated JSON does not require changing the React code; a static build still needs the updated JSON uploaded.

The shipped data is `{ "prices": [] }`. That is intentional. No current, verified price source was supplied, and the source material does not establish a supplier quote.

## Feed shape

Each element of `prices` needs these fields:

| Field | Required value |
| --- | --- |
| `grade` | `50ppm` or `500ppm` |
| `region` | `coastal` or `inland` |
| `priceZarPerLitre` | A positive JSON number containing the verified price |
| `effectiveDate` | Actual effective date as `YYYY-MM-DD` |
| `sourceUrl` | An HTTPS link to the source supporting that specific quote |

Do not copy a monthly increase into the absolute price field. Do not convert cents/litre to rand/litre twice. Publish a separate record for each grade and region actually supported by the source. No quote is fabricated when a region is missing. Dates in the future and impossible dates are rejected; records older than 45 days show “Previous published update”.

## Adding a server later

Change `siteConfig.fuel.feedUrl` to your own public endpoint returning the same shape. Prefer the website's own origin. A different origin must allow your site through CORS. Keep upstream keys on the server, not in `siteConfig.js`, a `VITE_` environment variable or the JSON file.

The interface labels these as latest published wholesale reference prices, not a second-by-second exchange. The source, effective date and selected region appear with every quote. A supplier's actual quote may differ. Confirm all labels with the client before launch.

The current implementation has no automatic government-site scraper and no paid data subscription. It cannot promise live prices until a reliable authorised source and update process are connected.
