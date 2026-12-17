# mica

Pure-Rust ECMAScript runtime, AST parser and W3C DOM simulation engine. No C or C++ dependencies,
no V8, deterministic memory. Full product site: [mica.larvance.com](https://mica.larvance.com).

Repository: [`strataui/mica`](https://github.com/strataui/mica)

## Workspace crates

| Crate | Role |
| :--- | :--- |
| `mica` | Core runtime: tokenizer, recursive-descent parser, evaluator, `JsValue`, DOM simulation |
| [`strata-js`](/crates/runtime/strata-js) | Strata integration of the runtime |
| [`strata-codegen-js`](/crates/runtime/strata-codegen-js) | ESM code generation for Strata component trees |
| `strata-mica` | Facade that unifies the runtime and codegen for the Strata ecosystem |

## Capabilities

- Lexical scopes, hoisting, closures and lexical `this`
- Promises with microtask and macrotask queues
- In-memory `Document`, `DomNode`, attributes and event listeners
- Used by [Onyx](/crates/products/onyx) to run page scripts without a JIT
