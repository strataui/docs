# Built-in Languages

All of these are embedded in the Slate binary. They work from any directory with no extensions installed.

| Group | Languages |
| :--- | :--- |
| Systems | Rust, C, C++, Zig, Go, Swift, Kotlin, Java, C#, Scala, Dart |
| Scripting | Python, Ruby, PHP, Lua, Shell, PowerShell, Batch, R, Julia, Elixir, Haskell |
| Web | TypeScript, JavaScript, HTML, CSS, SCSS, Svelte, Vue, GraphQL |
| Data and config | JSON, JSONC, TOML, YAML, XML, INI, Dockerfile, Makefile, CMake, Nix, HCL (Terraform), Protobuf, Prisma |
| Shaders | WGSL, GLSL / HLSL |
| Docs and text | Markdown, LaTeX, Diff / Patch, SQL, Solidity |
| Strata | Strata DSL (`.sdsl`) |

Each language provides a TextMate grammar, bracket and comment configuration, snippets and a small set of local completions and outline patterns. Deeper features such as type-aware completion and go-to-definition come from [language server extensions](/guide/language-servers).

You can add more languages by dropping a standard `package.json` with a `.tmLanguage.json` grammar into `~/.slate/extensions`.
