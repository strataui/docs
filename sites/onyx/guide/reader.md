# Reader Pipeline

`onyx-reader` turns a fetched document into something Strata can lay out:

1. The HTML tokenizer and tree builder produce a DOM.
2. The CSS parser produces stylesheets that are matched against DOM nodes.
3. The transpiler emits Strata RSX blueprints with resolved styles.
4. Strata runs Flexbox and Grid layout and renders on the GPU.

Scripts are handed to the Mica runtime, which manipulates an in-memory DOM that feeds back into step 3.
