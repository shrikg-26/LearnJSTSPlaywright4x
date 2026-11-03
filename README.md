# Learn JavaScript, TypeScript, and Playwright

<p align="center">
  <img src="./assets/js-hero.svg" alt="JavaScript, TypeScript, and Playwright learning banner" width="100%" />
</p>

A practical learning repository for JavaScript fundamentals, TypeScript concepts, and Playwright browser automation. The chapters are organized in a simple sequence so you can move from basic syntax into real-world automation examples.

## What is covered

- JavaScript syntax, literals, and identifiers
- Keywords, comments, and variable rules
- Arithmetic, assignment, comparison, logical, and ternary operators
- Increment/decrement logic and nullish coalescing
- Browser automation with Playwright
- Prompt-engineering references and testing templates

## Repository structure

<p align="center">
  <img src="./assets/repo-roadmap.svg" alt="Repository roadmap" width="100%" />
</p>

- `00_chapter_Prompt_Eng/` — prompt-engineering references and test-plan examples, including the RICE-POT framework.
- `01_chapter_JS_Basics/` — JavaScript fundamentals, including hello world and math examples.
- `02_chapter_JS_keywords_Identifiers/` — JavaScript engine, keywords, comments, and identifier examples.
- `03_chapter_JS_Literals/` — literal and value examples such as numbers, strings, undefined, and null cases.
- `04_chapter_JS_Operators/` — assignment, arithmetic, comparison, logical, ternary, and type-check examples.
- `05_chapter_JS_Incre_Decr_Op/` — increment/decrement logic and nullish handling examples.

## Quick start

Install [Node.js](https://nodejs.org/) and run an example from the repository root:

```powershell
node .\01_chapter_JS_Basics\01_HelloWorld.js
```

You can also run any chapter file directly:

```powershell
node .\05_chapter_JS_Incre_Decr_Op\45_Nullish.js
```

## Example snippet

```javascript
let value = input ?? "fallback";
console.log(value);
```

The nullish coalescing operator (`??`) keeps valid values like `0` and `false` instead of falling back to a default when the left side is `null` or `undefined`.

## Notes

- Examples are standalone files and can be executed individually.
- Some files are intentionally used for learning experiments or syntax demonstrations.
- Review each file before running it to avoid accidental mistakes in custom code.

## Learning flow

1. Start with basic JavaScript syntax and values.
2. Practice operators and conditional logic.
3. Understand type behavior and edge cases.
4. Move into automation examples with Playwright.
5. Use the prompt-engineering material for test-planning workflows.
