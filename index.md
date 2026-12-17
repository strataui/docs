---
layout: home

hero:
  name: "Strata"
  text: "Zero Chromium. Pure Rust. Native 120 FPS."
  tagline: "The high-performance universal frontend engine and UI framework. Compiles declarative RSX to native Desktop, Mobile, Web, and Terminal with sub-3MB memory footprint."
  image:
    src: /logo.svg
    alt: Strata Engine
  actions:
    - theme: brand
      text: Get Started
      link: /guide/quick-start
    - theme: alt
      text: Architecture
      link: /architecture/overview
    - theme: alt
      text: GitHub
      link: https://github.com/strataui/strata

features:
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/></svg>'
    title: Zero Chromium Architecture
    details: Eliminates heavy WebViews, CEF, and V8 runtimes. Starts up in under 8ms with an idle memory footprint below 3MB.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6h8M7 8l4 8M17 8l-4 8"/></svg>'
    title: Reactive Signals DAG
    details: Fine-grained reactivity via use_signal and use_effect. Direct node mutation without virtual DOM dirty reconciliation overhead.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>'
    title: Pixel-Perfect Layout Parity
    details: Spec-compliant CSS Box Model, Flexbox Level 1, and Grid Level 2 solvers with subpixel text shaping and HarfBuzz fonts.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/><path d="M9 3v6M15 9v6M9 15v6"/></svg>'
    title: Multi-Threaded Subtrees
    details: Parallel subtree reconciliation across Rayon work-stealing threads based on the 5 Axioms of Layout Containment.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>'
    title: Analytical GPU & SDF Pipeline
    details: Direct Vulkan, Metal, Direct3D 12, and WebGPU backends with Slug-tier cubic Bezier font and curve rasterization.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="13" height="10" rx="1.5"/><rect x="14" y="10" width="7" height="10" rx="1.5"/><path d="M7 18h4"/></svg>'
    title: Universal Multi-Target Engine
    details: Write once in RSX and compile to native Desktop (macOS/Win/Linux), Mobile (iOS/Android), Web (WASM/JS), and Terminal (TUI).
---

<div class="strata-scorecard">
  <div class="strata-card">
    <div class="card-label">Cold Start Latency</div>
    <div class="card-value">&lt; 8 ms</div>
    <div class="card-desc">Instantaneous native binary launch with pre-compiled layout state.</div>
  </div>
  <div class="strata-card">
    <div class="card-label">Idle Memory Footprint</div>
    <div class="card-value">2.8 MB</div>
    <div class="card-desc">Zero embedded browser or runtime VM overhead.</div>
  </div>
  <div class="strata-card">
    <div class="card-label">Layout Throughput</div>
    <div class="card-value">100k nodes / 2.95ms</div>
    <div class="card-desc">Rayon multi-threaded work-stealing layout engine.</div>
  </div>
  <div class="strata-card">
    <div class="card-label">Rendering Target</div>
    <div class="card-value">120 FPS</div>
    <div class="card-desc">Direct GPU presentation pipeline with zero frame tearing.</div>
  </div>
</div>

<div class="strata-products">
  <a class="product-card" href="https://slate.larvance.com">
    <div class="product-name">Slate</div>
    <div class="product-tag">Code editor and IDE</div>
    <p>47 built-in languages, live syntax errors, language servers as installable extensions and an online signed Marketplace.</p>
  </a>
  <a class="product-card" href="https://onyx.larvance.com">
    <div class="product-name">Onyx</div>
    <div class="product-tag">Web browser</div>
    <p>A zero-Chromium browser in pure Rust, rendering through Strata and scripting through Mica.</p>
  </a>
  <a class="product-card" href="https://mica.larvance.com">
    <div class="product-name">Mica</div>
    <div class="product-tag">JavaScript runtime</div>
    <p>A pure-Rust ECMAScript runtime with a W3C DOM simulation and no V8.</p>
  </a>
  <a class="product-card" href="https://earth.larvance.com">
    <div class="product-name">Earth</div>
    <div class="product-tag">Geospatial engine</div>
    <p>f64 WGS84 geodesy, quadtree tile streaming and orbital-to-street-level cameras.</p>
  </a>
</div>

## One Engine, Many Products

Strata powers a family of independent products. Each has its own site and documentation, and every crate they use is cataloged in the [Ecosystem Crate Catalog](/crates/).

---

## Declarative RSX Meets Pure Rust Performance

Strata combines the developer velocity of modern JSX/TSX with the safety and memory efficiency of idiomatic Rust. Component trees are verified at compile time, eliminating runtime type mismatches and missing CSS utility classes.

```rust
use strata::prelude::*;

#[component]
pub fn TelemetryDashboard() -> View {
    let (active_tab, set_active_tab) = use_state(|| "overview");
    let (metrics, set_metrics) = use_signal(|| SystemMetrics::default());

    use_effect(move || {
        let interval = set_interval(move || {
            set_metrics.update(|m| m.refresh());
        }, 100);
        move || clear_interval(interval)
    });

    rsx! {
        <div class="flex h-screen w-screen bg-neutral-950 text-neutral-100 font-sans">
            <!-- Sidebar Navigation -->
            <aside class="w-64 border-r border-neutral-800 p-6 flex flex-col justify-between">
                <div class="space-y-6">
                    <div class="flex items-center gap-3">
                        <div class="w-3 h-3 rounded-full bg-indigo-500 animate-pulse" />
                        <span class="font-mono text-sm font-semibold tracking-wider text-neutral-200">
                            STRATA // NODE-01
                        </span>
                    </div>

                    <nav class="space-y-1">
                        <TabButton label="Overview" active={active_tab() == "overview"} on_click={move |_| set_active_tab.set("overview")} />
                        <TabButton label="Workloads" active={active_tab() == "workloads"} on_click={move |_| set_active_tab.set("workloads")} />
                        <TabButton label="Storage" active={active_tab() == "storage"} on_click={move |_| set_active_tab.set("storage")} />
                    </nav>
                </div>

                <div class="text-xs text-neutral-500 font-mono">
                    UPTIME: 99.998% // 120 FPS
                </div>
            </aside>

            <!-- Main Workstation Viewport -->
            <main class="flex-1 p-8 overflow-y-auto">
                <header class="flex items-center justify-between pb-6 border-b border-neutral-800">
                    <div>
                        <h1 class="text-2xl font-semibold tracking-tight text-white">Cluster Telemetry</h1>
                        <p class="text-sm text-neutral-400 mt-1">Real-time distributed execution nodes</p>
                    </div>
                    <Badge variant="emerald">ALL SYSTEMS OPERATIONAL</Badge>
                </header>

                <div class="grid grid-cols-3 gap-6 mt-6">
                    <MetricCard title="Frame Budget" value={format!("{:.2} ms", metrics().frame_time)} status="nominal" />
                    <MetricCard title="Resident Memory" value={format!("{:.1} MB", metrics().resident_mem)} status="nominal" />
                    <MetricCard title="Compute Nodes" value={format!("{}", metrics().node_count)} status="nominal" />
                </div>
            </main>
        </div>
    }
}
```

---

## Architectural Comparison

| Dimension | Strata | Electron | Tauri | Flutter |
| :--- | :--- | :--- | :--- | :--- |
| **Runtime Engine** | Pure Rust Native Kernel | Chromium + Node.js | System WebView (WebKit/WebView2) | Dart VM + Skia/Impeller |
| **Cold Start Latency** | **&lt; 8 ms** | 450 - 1,200 ms | 150 - 400 ms | 80 - 250 ms |
| **Idle Memory Footprint** | **2.8 MB** | 120 - 350 MB | 45 - 90 MB | 35 - 75 MB |
| **Binary Size (Stripped)** | **4.8 MB** | 85 - 160 MB | 12 - 25 MB | 20 - 45 MB |
| **Layout Solver** | Multi-threaded Rayon Flex/Grid | Chromium Blink (Single Thread) | Blink / WebKit | Single-threaded Dart RenderObject |
| **Tailwind CSS** | Built-in JIT SIMD Engine | PostCSS / Webpack | PostCSS / Vite | Unsupported (Custom Widgets) |
| **Terminal (TUI) Target** | **Native Delta ANSI Engine** | Unsupported | Unsupported | Unsupported |
| **Dual Web Compilation** | **WASM + Pure JS ESM** | Web Only (Via DOM) | Web Only (Via DOM) | WASM CanvasKit Only |

---

## Quick Installation

Install the Strata CLI toolchain directly via Cargo from crates.io:

```bash
cargo install strata-ui-cli --locked
```

Or clone the CLI repository and build from source:

```bash
git clone https://github.com/strataui/cli.git
cd cli
cargo install --path . --locked
```

Initialize your first production application:

```bash
# Initialize a new high-performance project
strata new my-app

# Navigate to project directory
cd my-app

# Launch instantaneous HMR dev environment
strata dev
```
