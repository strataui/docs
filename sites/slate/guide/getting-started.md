# Introduction

Slate is a native, modular code editor and IDE. It is built on the [`strata-editor`](https://docs.rs/strata-editor) widget and the [Strata](https://strata.larvance.com) UI engine, so the entire workbench is rendered natively with no embedded browser.

## Run it

```bash
git clone https://github.com/strataui/slate.git
cd slate
cargo run --release --bin slate -- /path/to/workspace
```

## What you get out of the box

- Explorer, search, source control, outline, debug and remote panels
- Integrated terminal
- Syntax highlighting for [47 languages](/guide/languages)
- [Live syntax errors](/guide/syntax-errors) without any language server
- Themes that follow the [color rulebook](/guide/color-rulebook)

Language servers and extra themes come from the [Marketplace](/guide/marketplace).
