# NETWORK.md — Live website network analysis

Complete this after publishing your own site. Use screenshots from your own browser and terminal. Do not guess response codes, headers, cache behaviour or DNS output.

## 1. Page request
- Live URL:
- HTTP method observed:
- Status code observed:
- Screenshot file: `images/page-request.png`

## 2. data.json request
- Request URL:
- HTTP method observed:
- Status code observed:
- Screenshot file: `images/data-json-request.png`

## 3. Three response headers
Copy the actual response headers shown in DevTools.

| Header | Observed value | Meaning |
|---|---|---|
| Content-Type |  | Describes the type/format of the response body. |
| Cache-Control |  | Gives caching rules to browsers and shared caches. |
| ETag |  | An identifier that can help validate whether a cached response is still current. |

If one of these headers is absent, choose another header that is actually present and explain it.

## 4. Second load
- Did the browser show 304, “from memory cache”, “from disk cache”, or a normal response?
- Explain what you observed:
- Screenshot: `images/second-load.png`

## 5. URL anatomy
- Scheme:
- Host:
- Path:

## 6. DNS result
Run `nslookup YOUR-USERNAME.github.io` in a terminal and paste the actual output.  
Screenshot: `images/nslookup.png`

## 7. Static or dynamic?
Explain that GitHub Pages serves static files (HTML, CSS, JavaScript and JSON). Explain that search, filtering, form behaviour and localStorage run in the visitor's browser; the form does not send data to a server.
