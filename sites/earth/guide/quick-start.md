# Quick Start

Add `strata-earth` and build one scene per frame:

```rust
use strata_earth::{EarthCamera, EarthInput, EarthScene, Geodetic, MemoryTileSource};
use strata_layout::Rect;

let input = EarthInput {
    camera: EarthCamera {
        focus: Geodetic::new(37.7749, -122.4194, 0.0),
        eye_offset_m: [0.0, 0.0, 12_000.0],
        ..Default::default()
    },
    viewport: Rect::new(0.0, 0.0, 1440.0, 900.0),
    ..Default::default()
};

let mut source = MemoryTileSource::new();
let mut scene = EarthScene::new();
scene.build(&input, &mut source);
```

Rebuild one `EarthScene` per frame. Its buffers keep their capacity, so a steady-state rebuild does not allocate. Terrain is one batched textured mesh and buildings are one mesh, so a populated frame is roughly ten draws.

Crate reference: [strata.larvance.com/crates/geo/strata-earth](https://strata.larvance.com/crates/geo/strata-earth).
