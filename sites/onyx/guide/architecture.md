# Architecture

```text
URL -> rustls HTTP/1.1 + HTTP/2 -> HTML/CSS parse -> RSX blueprint -> Strata layout + GPU
                                         \-> Mica runtime (page scripts, DOM)
```

Onyx removes hundreds of megabytes of process overhead by not embedding a browser engine. Rendering, layout and painting all come from [Strata](https://strata.larvance.com); scripting comes from [Mica](https://mica.larvance.com).

## Workspace

| Crate | Role |
| :--- | :--- |
| `onyx-reader` | HTML and CSS parsers, reader theme, HTML-to-RSX transpiler |
| `onyx-browser` | Browser application, tab runtime, window chrome |
| `strata-web-reader` | Shared document reader |
