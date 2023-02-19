# Smart Dictionary Plugin

A Reading Utility Chrome Extension that completely revolutionizes the dictionary experience. Double-click any word, and instead of giving you 10 possible definitions, it uses AI to read the surrounding sentence and gives you the EXACT context-specific meaning.

## Features
- **Context Extraction:** Automatically grabs the word you double-clicked and the full sentence it resides in using DOM traversal.
- **Context-Aware Definitions:** An LLM determines exactly which definition of the word applies based on the sentence (e.g., "bank" of a river vs "bank" for money).
- **Z-Index Master Tooltip:** Injects a sleek Vanilla JS floating tooltip right next to your cursor with an ultra-high `z-index` so it never hides behind a sticky nav bar.

## Setup & Installation
1. Clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select this project directory.
5. Enter your OpenAI API Key in the extension popup.

## Usage
- Read an article on the web.
- Double-click a word you don't fully understand in context.
- The meaning will instantly pop up! Click anywhere else to dismiss.

> **White-Hat Educational Disclaimer:** This extension is for educational and productivity purposes only. All code is ethical and complies with GitHub's TOS.
