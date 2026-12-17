# onyx-reader and onyx-browser

Onyx is a memory-safe web browser written in 100% Rust on Strata and Mica, with no Chromium,
WebKit or system WebView. Full product site: [onyx.larvance.com](https://onyx.larvance.com).

Repository: [`strataui/onyx`](https://github.com/strataui/onyx)

| Crate | Role |
| :--- | :--- |
| `onyx-reader` | HTML and CSS parsers, reader theme and the HTML-to-RSX transpiler |
| `onyx-browser` | Browser application, tab runtime and window chrome |
| [`strata-web-reader`](/crates/runtime/strata-web-reader) | Shared document reader used by the browser |

## Architecture

```text
URL -> rustls HTTP/1.1 + HTTP/2 -> HTML/CSS parse -> RSX blueprint -> Strata layout + GPU
                                         \-> Mica runtime (page scripts, DOM)
```

- Networking uses `rustls` with the Mozilla trust anchors.
- Each tab runs on an isolated worker with message-passing channels.
- Native compositing on Wayland, X11, macOS and Windows.
