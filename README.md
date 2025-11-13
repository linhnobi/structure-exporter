# Project Structure Exporter

A simple Node.js tool that generates a **directory tree** of any project and exports it into both:

- `structure.txt` → plain text tree view
- `structure.md` → Markdown with code block (for documentation, GitHub, or wikis)

This is useful for documenting project structure in **README files**, **SDK docs**, or **technical specs**.

---

## Features

- Export project folder structure into `.txt` and `.md`.
- Supports **nested folders** (no depth limit).
- Excludes common directories: `node_modules`, `.git`, `dist`, `.angular` (configurable).
- Allows excluding **specific subdirectories** (e.g., `src/assets`).
  - Keeps the parent folder, but hides its children.
- Excludes unwanted files like `.DS_Store`.
- Works on **any directory path** you provide via CLI.
- Output is compatible with **Markdown** and **PlantUML** (can be extended for mindmaps).

---

## Installation

Clone this repository and install Node.js (>= 14 recommended).

```bash
git clone https://github.com/linhnobi/structure-exporter.git
cd structure-exporter
```

No dependencies required (uses Node.js built-in modules).

---

## Usage

Run the script with a target directory path:

```bash
node export-structure.js /path/to/your/project
```

### Example

```bash
node export-structure.js ~/Projects/my-angular-project
```

This generates two files in the current folder:

- **structure.txt**
- **structure.md**

---

## Example Output

### structure.txt

```text
my-angular-project
├── src
│   ├── app
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   └── index.html
├── angular.json
├── package.json
└── tsconfig.json
```

### structure.md

```markdown
\`\`\`text
my-angular-project
├── src
│   ├── app
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   └── index.html
├── angular.json
├── package.json
└── tsconfig.json
\`\`\`
```

---

## Configuration

You can customize excluded directories and files inside the script:

```js
const excludeDirs = ["node_modules", ".git", "dist", ".angular"];
const excludeSubDirs = [
  path.join("src", "assets"),
  path.join("src", "app", "directives", "m-daterangepicker")
];
const excludeFiles = [".DS_Store"];
```

- `excludeDirs` → Entire folder is excluded.  
- `excludeSubDirs` → Parent folder shown, but children are hidden.  
- `excludeFiles` → File types/names to skip.  

---

## Roadmap

- [ ] Add CLI options (e.g., `--exclude node_modules,dist`)
- [ ] Export directly to **PlantUML mindmap** format
- [ ] Export directly to **Markmap HTML**

---

## License

MIT License © 2025 [Your Name]
