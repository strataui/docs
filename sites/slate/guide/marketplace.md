# Marketplace

The Slate Marketplace is fully online. It is a static site at [marketplace.slate.larvance.com](https://marketplace.slate.larvance.com) that serves:

- `index.json`: the catalog of language servers, themes and tools
- `extensions/*.slx`: the extension bundles
- `public-key.json`: the signing key

Slate fetches the index over HTTPS in the background, so startup never waits on the network, and filters it locally as you type. Plain HTTP and local hosts are refused, in development builds as well. There is no local registry.

## Trust

Every `.slx` is signed with Ed25519 and listed with its SHA-256. Slate pins the signing key inside the binary and rejects a bundle whose signature or hash does not match, even if the site itself were tampered with.

## Categories

All, Language Servers, Themes, Languages, Icon Themes, Tools.

## What ships

30 extensions: 15 language servers, 6 color themes, 3 file icon themes and 6 tools written in sandboxed Lua (Containers, Python Environments, C/C++ and CMake Tools, Remote Explorer, TODO Tree, Word and Line Counter). Remote Explorer, Containers, Python and C/C++ are extensions, so a fresh Slate shows only Explorer, Search, Source Control, Run and Debug and Extensions.
