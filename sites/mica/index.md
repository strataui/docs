---
layout: home

hero:
  name: "Mica"
  text: "JavaScript without a virtual machine to ship."
  tagline: "A pure-Rust ECMAScript runtime and DOM simulation engine with deterministic memory and instant startup."
  image:
    src: /logo.svg
    alt: Mica
  actions:
    - theme: brand
      text: Get Started
      link: /guide/runtime
    - theme: alt
      text: GitHub
      link: https://github.com/strataui/mica

features:
  - title: "Zero C and C++"
    details: "Built entirely in standard-library Rust. No V8, no QuickJS."
  - title: "Recursive-descent parser"
    details: "Full tokenization and AST parsing for control flow, functions and object literals."
  - title: "Scopes and closures"
    details: "Lexical scopes, hoisting, mutable closures and lexical `this`."
  - title: "Promises and event loop"
    details: "Microtask and macrotask queues with Promise resolution and chaining."
  - title: "W3C DOM simulation"
    details: "In-memory documents, nodes, attributes and event listeners."
  - title: "ESM code generation"
    details: "`strata-codegen-js` emits and bundles ESM for Strata component trees."
---
