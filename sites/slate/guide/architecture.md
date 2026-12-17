# Architecture

| Layer | Crate |
| :--- | :--- |
| Editor widget | `strata-editor` |
| Workbench shell | `slate-workbench` |
| Grammars, configuration, syntax validator | `slate-grammar` |
| Icons | `slate-icons` |
| Plugin API and host | `slate-plugin-api`, `slate-plugin-host` |
| Internal plugins | explorer, search, git, outline, languages, lsp, debug, remote, marketplace |

The plugin host verifies and hot-activates `.slx` bundles with no restart. WebAssembly extensions run in a fuel-limited `wasmtime` sandbox with explicit capabilities. Lifecycle hooks let an installed extension bind to its runtime, which is how a language server extension starts and stops its server.

Crate reference: [strata.larvance.com/crates/products/slate](https://strata.larvance.com/crates/products/slate).
