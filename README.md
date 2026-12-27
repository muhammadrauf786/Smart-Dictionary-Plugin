# Smart Dictionary Plugin: Context Definition Tooltip, Honest Limits

A Manifest V3 Chrome extension sketch: double-click one word on any webpage and a dark tooltip above the cursor shows a one or two sentence definition of that word in context. Right gesture. Sentence extraction, dictionary depth, and connection not yet finished.

Write-up with honest limits: https://muhammadrauf.com/smart-dictionary-plugin-context-dictionary-extension/

## Honest scope first

This is an educational sketch. Read this before trusting a definition.

- The manifest declares no host permission for the model API, so the background fetch is set up to be blocked in a clean Manifest V3 install. Test a clean install before trusting the tooltip.
- The sentence is never extracted. The whole text node or element inner text around the word is sent as context, with no sentence splitting, length cap, redaction, or notice. On email, dashboard, or document pages that block can include neighbouring private text.
- Selection must be one word, two characters or more, no spaces. Phrases, idioms, and short words get silence.
- No dictionary underneath: no part of speech, pronunciation, example, synonyms, source, second sense, uncertainty label, word history, or review list. A paraphrase you cannot verify or revisit.
- Word and context are interpolated into the prompt unfenced, so page text can steer the definition. Reply shape is trusted, first choice read unchecked. Older hardcoded model, language never specified.
- Content script matches all urls. Active tab and scripting permissions are declared but unused.
- No timeout, cache, or daily cap. Same word bills again on every double-click. Slow network leaves Loading hanging.
- Tooltip is absolute above the click point, maximum z-index, no viewport clamp, pointer events off so it cannot be copied. No Escape, keyboard, touch, or screen reader path.
- Race conditions: a slow earlier answer can overwrite a newer word, and a late answer can recreate a tooltip the reader dismissed.
- The key sits in plain local storage and is shown back in the popup. Saving an empty field still shows Saved. No validation or delete.
- The icon is eleven bytes of dummy text. No tests.

## What is genuinely good

- Double-click, one meaning, right where you are reading is the right shape.
- Definition shown as plain text, so model markup cannot become page markup.
- Low temperature for consistency.
- Maximum z-index tooltip floats over sticky bars.
- Click elsewhere dismisses.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Dictionary-Plugin.git
cd Smart-Dictionary-Plugin
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, and select this folder.
```

## Usage

Enter your API key in the popup, then double-click a single word on a webpage and read the tooltip above the cursor. Click elsewhere to dismiss.

## Testing

No tests exist in this repository. No browser, extension, webpage, or model was run in the 27 December 2026 check. This README is based on a static trace of the committed source.

## Build order

1. Declare API host permission, test clean install.
2. Extract the real sentence, cap length, show payload.
3. Allow phrases, idioms, and short words.
4. Fence context as data, validate reply shape.
5. Add part of speech, pronunciation, example, source.
6. Save word history with sentence for review.
7. Cache lookups, timeout, daily spend cap.
8. Ignore stale responses, respect dismissal.
9. Clamp tooltip, copyable, Escape and keyboard path.
10. Narrow permissions, real icon, tests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Smallest useful context comes first.

## License

MIT, see [LICENSE](LICENSE).
