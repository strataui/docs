# strata-mcp

`strata-mcp` is a Model Context Protocol (MCP) stdio server that lets AI agents and test tools
drive any running Strata desktop application without touching the real OS mouse or keyboard.

Repository: [`strataui/mcp`](https://github.com/strataui/mcp)

## How it works

Every Strata desktop app starts an in-process MCP dev bridge listener on launch
(`$XDG_RUNTIME_DIR/strata-dev.sock`). `strata-mcp` connects to that socket and exposes the app
over JSON-RPC 2.0 on stdio.

```text
AI agent / test tool  <-- JSON-RPC 2.0 (stdio) -->  strata-mcp  <-- dev socket -->  Strata app
```

## Capabilities

| Tool | What it does |
| :--- | :--- |
| `strata_inspect_element` | Resolve an element's layout rectangle, attributes and semantic role |
| `strata_click` | Click using an emulated cursor rendered inside the app |
| `strata_type` | Send keyboard input to the focused element |
| `strata_take_screenshot` | Capture the rendered surface |

## Quick start

```bash
git clone https://github.com/strataui/mcp.git
cd mcp
cargo run --release          # launches the demo target app
python3 mcp_click_test.py    # drives it through strata-mcp
```

The `examples/mcp_demo` application contains a counter, an accent toggle and a text input that the
bundled Python client discovers, clicks and types into.
