# Authoring Extensions

An extension is a directory with a `manifest.json` and any files it ships. The packer turns it into a signed `.slx`, which is a plain ZIP archive.

## Runtimes

| `runtime` | What it is |
| :--- | :--- |
| `declarative` | JSON only: themes, icon themes, grammars, language server registrations |
| `lua` | A sandboxed Lua 5.4 script (`main.lua`) that renders sidebar views and handles commands |
| `wasm` | A fuel-limited WebAssembly module (`plugin.wasm`) |

> **Native and Rust code is not loaded.** Slate never injects native libraries into the editor process. An extension that declares `runtime: "native"` or `"rust"`, or that bundles `.so`, `.dylib`, `.dll`, `.node`, `.pyd`, `.rlib` or similar files, is rejected at install time with a warning.

## Lua extensions

`main.lua` defines two global functions:

```lua
function render_view(view_id)
  -- return a view tree, or nil
  return { type = "column", children = {
    { type = "text", text = "Hello from " .. slate.workspace.name() },
    { type = "button", label = "Refresh", command = "hello.refresh" },
  } }
end

function on_command(command_id, args)
  if command_id == "hello.refresh" then return true end
  error("unknown command")
end
```

Views are cached until a command runs, so a view may spawn processes without slowing down rendering. Node types: `column`, `row`, `text`, `tree-item`, `button`, `input`, `badge`, `code-block`, `divider`, `empty-state`.

The interpreter has only `table`, `string`, `math`, `utf8` and `coroutine`: no `os`, `io`, `load` or `require`. Each call has an instruction budget and the script has a 16 MB memory cap. Everything else goes through the `slate` table, gated by the capabilities in the manifest:

| API | Capability |
| :--- | :--- |
| `slate.workspace.root()`, `.name()` | none |
| `slate.workspace.exists`, `.read_file`, `.list_dir`, `.walk`, `.search` | `fs-read-workspace` |
| `slate.process.run(program, args, timeout_secs)`, `.which(program)` | `process-spawn` |
| `slate.home.read_file(rel)`, `.exists(rel)` (inside `$HOME` only) | `fs-read-outside-workspace` |
| `slate.log(message)` | none |

Declaring an API without its capability raises an error naming the missing capability.


```json
{
  "id": "acme.lsp-example",
  "name": "Example Language Server",
  "publisher": "acme",
  "version": "1.0.0",
  "categories": ["Language Servers"],
  "runtime": "declarative",
  "capabilities": ["process-spawn", "language-provider"],
  "contributes": {
    "lsp": [{
      "language": "example",
      "command": "example-ls",
      "args": ["--stdio"],
      "install_method": "npm:example-language-server"
    }]
  }
}
```

`install_method` is one of `managed`, `npm:<pkg>`, `cargo:<crate>`, `go:<module>`, `pip:<pkg>` or `dotnet:<tool>`. Omit it when the server must already be on the user's `PATH`.

## Pack and sign

```bash
cargo run -p slate-marketplace-packer -- keygen ~/.config/slate-marketplace/signing.key
cargo run -p slate-marketplace-packer -- build --source marketplace --out marketplace-dist --key-file ~/.config/slate-marketplace/signing.key
```

The output directory is fully static and can be hosted anywhere.
