# Product Requirements Document (PRD)

**Project Title:** Smart Dictionary Plugin
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Students, Readers.

## 1. Executive Summary & Objective
A more intelligent dictionary. If you look up the word "Bank" in a traditional dictionary, you get 10 definitions. The "Smart Dictionary Plugin" triggers when you double-click a word on a webpage. It sends the word *and the sentence it is in* to the AI, which returns the exact, context-specific definition instantly via a floating tooltip.

## 2. Core Features & Capabilities
- **Double-Click Listener:** Content script listens for `dblclick` events and uses `window.getSelection().anchorNode.parentNode` to extract the surrounding sentence for context.
- **Floating Tooltip:** A purely Vanilla JS tooltip is injected near the user's cursor (`e.pageX`, `e.pageY`) containing the definition.
- **Click-to-Close:** The tooltip disappears when the user clicks anywhere else on the page.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
Smart_Dictionary_Plugin/
├── Smart_Dictionary_Plugin_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Reading Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Smart Dictionary Plugin`.
  - **Commit 2:** Message: `Add double-click listener and surrounding context extraction`.
  - **Commit 3:** Message: `Add floating Vanilla JS tooltip and API call`.

## 5. Security & Edge Cases
- **Z-Index Conflicts:** Tooltips often get hidden behind website navigation bars. The injected tooltip MUST have a massively high `z-index` (e.g., `2147483647`) and be appended directly to `document.body` to ensure it floats above everything.
