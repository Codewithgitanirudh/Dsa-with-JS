# Copilot Instructions for AI Coding Agents

## Project Overview
This codebase currently consists of a single file: `Arrays.js`. It is likely focused on array-related algorithms or data structure exercises, typical for DSA (Data Structures and Algorithms) practice.

## Architecture & Patterns
- **Single-file structure:** All logic is contained in `Arrays.js`. There are no modules, folders, or external dependencies at present.
- **JavaScript (Node.js):** The project runs with Node.js. Use `node Arrays.js` to execute the code.
- **No build/test system:** There are no test files, build scripts, or configuration files detected. All code is run directly.

## Developer Workflows
- **Run code:**
  ```powershell
  node Arrays.js
  ```
- **Debugging:**
  Use Node.js debugging tools or VS Code's built-in debugger for JavaScript.

## Conventions & Practices
- **File organization:** All code is in a single file. If expanding, keep related algorithms together and use clear function names.
- **No external libraries:** Only standard JavaScript features are used.
- **Comments:** Add inline comments to explain algorithm steps, especially for complex logic.

## Integration Points
- **No external APIs or dependencies** are present. If integrating, document new dependencies in this file and update these instructions.

## Examples
- To add a new algorithm, define a function in `Arrays.js` and invoke it at the bottom of the file for demonstration.
- Example function pattern:
  ```js
  // ...existing code...
  function exampleAlgorithm(arr) {
    // Step-by-step explanation
    // ...algorithm logic...
  }
  // ...existing code...
  exampleAlgorithm([1,2,3]);
  // ...existing code...
  ```

## Key File
- `Arrays.js`: Main and only source file. All logic and examples should be placed here.

---
If the project expands, update this file to reflect new workflows, conventions, or architectural changes.
