# DSR OGGY — CSC & Cyber Cafe Digital Studio (v95)

## Fixed in v95
- **`pdf-editor.html` Exact Original PDF Font Lock**: Restored PDF.js embedded `@font-face` (`loadedName`) priority in the font stack and disabled synthetic double-bolding (`font-synthesis: none`) so selecting or editing text preserves the exact original PDF font face, weight, and size without changing font style.
