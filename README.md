## 📚 Notes
- This project is for learning purposes to understand **file handling in Node.js**.
- File handling (`fs` module) is **not part of core JavaScript**.  
  JavaScript by itself runs in the browser and does **not** have access to the file system.  
- Node.js provides extra modules like:
  - `fs` → for reading, writing, and managing files
  - `path` → for working with file and folder paths
  - `os` → for interacting with the operating system
  - `http` → for creating servers
- These features come from **Node.js runtime**, not from the JavaScript language itself.
- The `tasks` file stores all your tasks in plain text, one per line.
- 
### 🖥 How `process.argv` Picks Commands
- `process.argv` is an array containing all command-line arguments passed to the Node.js script.
- Structure:
- [
'/path/to/node', // Node.js executable path
'/path/to/script.js',// Script file path
'command', // e.g., "add", "list", "remove"
'argument1', // e.g., task name
'argument2', ...
]
- The first two elements are always:
1. Node.js executable path
2. Script file path  
Your **actual command starts at index 2**.
- Example:
```bash
node todo.js add "Buy milk"
const command = process.argv[2]; // 'add'
const task = process.argv[3];    // 'Buy milk'
