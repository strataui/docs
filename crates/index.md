---
outline: false
---

# Ecosystem Crate Catalog

Strata is a family of focused Rust crates published from thirteen repositories under
[github.com/strataui](https://github.com/strataui). Every crate is pure Rust, MIT licensed,
and independently versioned on [crates.io](https://crates.io).

## Core engine - `strataui/strata`

| Crate | Purpose |
| :--- | :--- |
| [`strata-ui`](/crates/core/strata) | Facade crate: runtime, event loop, `rsx!` prelude |
| [`strata-primitives`](/crates/core/strata-primitives) | Zero-dependency math, geometry, color and memory primitives |
| [`strata-dom`](/crates/core/strata-dom) | DOM, reactive signals, synthetic events |
| [`strata-style`](/crates/core/strata-style) | CSS engine, cascade solver, Tailwind JIT |
| [`strata-layout`](/crates/core/strata-layout) | Box model, Flexbox and Grid layout engine |
| [`strata-macro`](/crates/core/strata-macro) | `rsx!`, `#[component]`, `dynamic!` macros |
| [`strata-a11y`](/crates/ui/strata-a11y) | Screen-reader bridge and WCAG auditor |
| [`strata-render`](/crates/render/strata-render) | Display list, compositor, GPU rasterization |
| [`strata-ui-platform`](/crates/render/strata-platform) | Windowing HAL for Linux, macOS, Windows, Android, iOS, Web |
| [`strata-gpu-path`](/crates/render/strata-gpu-path) | Analytical GPU vector path engine |
| [`strata-audio`](/crates/render/strata-audio) | Audio I/O, spatial synth, voice DSP, MIDI |
| [`strata-media`](/crates/io/strata-media) | Camera and screen capture, A/V playback |
| [`strata-hardware`](/crates/io/strata-hardware) | Gamepad, haptics, serial, HID, Bluetooth LE |
| [`strata-tui`](/crates/render/strata-tui) | Terminal (TUI) render target |
| [`strata-vfs`](/crates/runtime/strata-vfs) | Sandboxed virtual file system |
| [`strata-storage`](/crates/runtime/strata-storage) | Bitcask WAL storage and keystore |
| [`strata-device`](/crates/runtime/strata-device) | Device introspection and telemetry signals |
| [`strata-web-api`](/crates/runtime/strata-web-api) | W3C Web Platform APIs in Rust |
| [`strata-parallel`](/crates/runtime/strata-parallel) | Parallel subtree reconciliation |
| [`strata-ffi`](/crates/state/strata-ffi) | C ABI for embedding Strata |
| [`strata-devtools`](/crates/tooling/strata-devtools) | In-process HUD, profiler, time-travel debugger |
| [`strata-hot-reload`](/crates/tooling/strata-hot-reload) | State-preserving native HMR |

## Components - `strataui/components`

[`strata-components`](/crates/ui/strata-ui) · [`strata-icons`](/crates/ui/strata-icons) · [`strata-aria`](/crates/core/strata-aria)

## App kit - `strataui/kit`

[`strata-router`](/crates/state/strata-router) · [`strata-i18n`](/crates/ui/strata-i18n) · [`strata-ui-store`](/crates/state/strata-store) · [`strata-crdt`](/crates/state/strata-crdt)

## Editor and terminal - `strataui/editor`, `strataui/terminal`

[`strata-editor`](/crates/ui/strata-editor) · [`strata-terminal`](/crates/ui/strata-terminal)

## Geospatial - `strataui/earth`

[`strata-earth`](/crates/geo/strata-earth) - also at [earth.larvance.com](https://earth.larvance.com).

## JavaScript runtime and browser - `strataui/mica`, `strataui/onyx`

[`mica`](/crates/runtime/mica) · [`strata-js`](/crates/runtime/strata-js) · [`strata-codegen-js`](/crates/runtime/strata-codegen-js) · [`strata-web-reader`](/crates/runtime/strata-web-reader) · [`onyx-reader` and `onyx-browser`](/crates/products/onyx)

## Slate IDE - `strataui/slate`

`slate`, `slate-workbench`, `slate-grammar`, `slate-icons`, `slate-plugin-api`, `slate-plugin-host` - see [Slate crates](/crates/products/slate) and [slate.larvance.com](https://slate.larvance.com).

## Tooling - `strataui/cli`, `strataui/mcp`, `strataui/docs`

[`strata-ui-cli`](/crates/tooling/strata-cli) · [`strata-mobile-test`](/harnesses/strata-mobile-test) · [`strata-sim`](/harnesses/strata-sim) · [`strata-mcp`](/crates/tooling/strata-mcp) · [`strata-lsp`](/crates/tooling/strata-lsp) · [`strata-mdbook`](/crates/tooling/strata-mdbook)
