# strata-terminal

Reusable VT100 / xterm-256color / 24-bit TrueColor terminal emulator, POSIX PTY backend and a
drop-in interactive `<TerminalWidget>` for Strata UI.

Repository: [`strataui/terminal`](https://github.com/strataui/terminal)

## Features

- **Headless core** (`--no-default-features`): screen grid (`TerminalEmulator`), alternate screen
  buffers (`vim`, `less`, `htop`), 3,000-line scrollback, OSC title tracking, DSR/DA replies,
  bracketed paste, DOM-key to PTY-byte encoding and shell profile discovery.
- **PTY sessions**: real POSIX PTYs (`PtyTerminal`) using only `libc` on Unix.
- **Strata widget** (default): `<TerminalWidget>`, `TerminalHandle`, `TerminalOptions`,
  `TerminalTheme` (`--strata-terminal-*` CSS variables and a customizable ANSI palette),
  `use_terminal`, `ResizeObserver`-driven grid sizing, wheel and keyboard scrollback, IME commits.

## Quick start

```rust
use strata::prelude::*;
use strata_terminal::prelude::*;

fn app() -> View {
    let term = use_terminal(TerminalProfile::default_profile(), ".");
    rsx! {
        <div class="w-full h-full flex flex-col">
            <TerminalWidget handle={term} />
        </div>
    }
}
```

The Slate IDE uses this crate for its integrated terminal panel.
