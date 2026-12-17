---
layout: home

hero:
  name: "Onyx"
  text: "A browser without Chromium."
  tagline: "A memory-safe web browser written in 100% Rust, rendering with Strata and scripting with Mica."
  image:
    src: /logo.svg
    alt: Onyx
  actions:
    - theme: brand
      text: Get Started
      link: /guide/architecture
    - theme: alt
      text: GitHub
      link: https://github.com/strataui/onyx

features:
  - title: "Zero Chromium"
    details: "No CEF, WebKit or system WebView. Documents are laid out and painted by the Strata engine."
  - title: "Pure-Rust networking"
    details: "HTTP/1.1 and HTTP/2 over rustls with the Mozilla trust anchors."
  - title: "Mica scripting"
    details: "Page scripts run in the Mica ECMAScript runtime: no JIT, no C++ virtual machine."
  - title: "Isolated tabs"
    details: "Each tab runs on its own worker with message-passing channels."
  - title: "Native compositing"
    details: "Wayland, X11, macOS and Windows window backends."
  - title: "Reader pipeline"
    details: "HTML and CSS are transpiled to Strata RSX blueprints in real time."
---
