# Language Servers

Slate never starts a language server on its own. A server exists only when you install its extension from the [Marketplace](/guide/marketplace).

- **Install**: Slate downloads the server (or uses the one on your `PATH`), registers it and starts it for matching files.
- **Uninstall or disable**: Slate shuts the server down and removes its diagnostics.
- **Restart**: previously installed extensions are restored automatically.

Syntax highlighting and [syntax errors](/guide/syntax-errors) never depend on a server.

## Available language server extensions

| Extension | Server | Installed by |
| :--- | :--- | :--- |
| `slate.lsp-rust` | rust-analyzer | Slate (managed) |
| `slate.lsp-python` | Pyright | Slate (managed) |
| `slate.lsp-typescript` | typescript-language-server | Slate (managed) |
| `slate.lsp-cpp` | clangd | Slate (managed) |
| `slate.lsp-go` | gopls | `go install` |
| `slate.lsp-csharp` | csharp-ls | `dotnet tool` |
| `slate.lsp-web` | Biome (JSON and CSS) | `npm` |
| `slate.lsp-yaml` | yaml-language-server | `npm` |
| `slate.lsp-shell` | bash-language-server | `npm` |
| `slate.lsp-toml` | taplo | `cargo` |
| `slate.lsp-strata` | strata-lsp | `cargo` |
| `slate.lsp-zig`, `slate.lsp-lua`, `slate.lsp-java`, `slate.lsp-nix` | zls, lua-language-server, jdtls, nil | your `PATH` |
