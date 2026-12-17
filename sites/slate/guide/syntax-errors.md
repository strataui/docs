# Syntax Errors

Slate reports syntax errors as you type, using a built-in validator. No language server is involved, so it works the moment a file opens.

## What is checked

| Check | Languages |
| :--- | :--- |
| Unbalanced or mismatched `()`, `[]`, `{}` | C-family, Rust, Go, TypeScript, JavaScript, Java, C#, Kotlin, Swift, Zig, Dart, Scala, PHP, Lua, SQL, CSS, Python |
| Unterminated strings and block comments | the same languages |
| Invalid numeric literals (`0x`, `0b2`) and string escapes | C-family, Rust, Go, TypeScript, Java and similar |
| Strict parsing with exact line and column | JSON, TOML |
| Indentation, quotes and flow collections | YAML |
| Mismatched or unclosed tags (HTML void elements understood) | HTML, XML, SVG |
| Mixed tabs and spaces, missing `:` on block headers | Python |

Comments and strings are skipped before delimiters are counted, so `"("` or `// }` never produce false errors. Rust lifetimes and character literals are handled.

Errors appear as squiggles in the editor and in the **Problems** panel. Language server extensions add deeper diagnostics on top.
