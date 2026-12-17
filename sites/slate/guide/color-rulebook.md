# Color Rulebook

Every language maps its TextMate scopes onto the same 22 semantic token roles. Themes assign one color per role, never per language.

| Role | Hue family |
| :--- | :--- |
| Control flow (`if`, `match`, `return`, `await`) | soft violet |
| Keywords and declarations (`fn`, `struct`, `let`, `class`) | coral red |
| Types, classes, traits, primitives | teal / cyan |
| Functions and methods | warm sand / gold |
| Macros | blue / lavender |
| Variables, parameters, properties | pale sky blue |
| Strings | terracotta / sage |
| String escapes | bright gold / aqua |
| Numbers and constants | soft mint / apricot |
| Comments and doc comments | muted slate gray |
| Operators and punctuation | neutral, low noise |

## Rules

1. One role, one color, in every language.
2. Core roles (keyword, control, type, function, string, number, comment) are pairwise distinct in every theme.
3. Core roles keep a WCAG contrast ratio of at least 4.5:1 against the editor background; comments at least 3:1 and never louder than identifiers.
4. Operators and punctuation never share a color with keywords, types or functions.

These rules are enforced by an automated test over every built-in theme, so a theme that breaks them fails the build. The full text lives in `docs/COLOR_RULEBOOK.md` in the [Slate repository](https://github.com/strataui/slate).
