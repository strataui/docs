# Build and Test

```bash
git clone https://github.com/strataui/onyx.git
cd onyx
cargo check --workspace --all-targets
cargo test --workspace
```

Onyx has no C or C++ dependencies. A recent stable Rust toolchain and a supported desktop platform are all that is needed.
