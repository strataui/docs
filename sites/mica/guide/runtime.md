# Runtime

Mica evaluates JavaScript by parsing source into an AST and interpreting it. It has no JIT, which keeps memory use deterministic and removes a whole class of JIT vulnerabilities.

| Area | Details |
| :--- | :--- |
| Values | `JsValue`: numbers, strings, booleans, objects, arrays, functions, symbols, `null`, `undefined` |
| Scopes | Lexical scope resolution, variable hoisting, mutable closures, lexical `this` |
| Async | Promise resolution and chaining over microtask and macrotask queues |

Repository: [`strataui/mica`](https://github.com/strataui/mica).
