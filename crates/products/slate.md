# Slate crates

Slate is a native, modular code editor and IDE built on [`strata-editor`](/crates/ui/strata-editor)
and Strata UI. Full product site: [slate.larvance.com](https://slate.larvance.com).

Repository: [`strataui/slate`](https://github.com/strataui/slate)

| Crate | Role |
| :--- | :--- |
| `slate` (`apps/slate`) | Desktop IDE binary and composition root |
| `slate-workbench` | Workbench shell: title bar, activity bar, editor groups, panels, themes, settings |
| `slate-grammar` | TextMate grammars, `language-configuration.json`, snippets and the built-in syntax validator |
| `slate-icons` | Codicon-compatible glyphs and file icon themes |
| `slate-plugin-api` | Plugin manifest, capabilities, declarative views, WASM ABI |
| `slate-plugin-host` | `.slx` verifier, hot-install host and sandboxed WASM runtime |

## Built-in intelligence, no extensions required

Slate ships 47 languages with TextMate highlighting and a built-in syntax validator that reports
errors live: unbalanced delimiters, unterminated strings and comments, invalid numeric literals,
and strict JSON, TOML, YAML and XML/HTML checks. All token colors follow one
[color rulebook](https://slate.larvance.com/guide/color-rulebook).

## Language servers are extensions

A language server is only ever active when its extension is installed from the online
Marketplace. Installing the extension downloads and enables the server; uninstalling it shuts the
server down.

## Online-only Marketplace

The Marketplace is a static, Ed25519-signed index served over HTTPS at
`https://marketplace.slate.larvance.com`. There is no local registry, in development or in release.
