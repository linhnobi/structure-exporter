const fs = require("fs");
const path = require("path");

// Danh sách thư mục gốc cần loại trừ hoàn toàn
const excludeDirs = ["node_modules", ".git", "dist", ".angular"];
// Danh sách thư mục con: giữ cha nhưng bỏ con
const excludeSubDirs = [
  path.join("src", "assets"),
  path.join("src", "app", "directives", "m-daterangepicker")
];
// Danh sách file cần bỏ qua
const excludeFiles = [".DS_Store"];

function buildTree(dirPath, prefix = "", baseDir = dirPath) {
  const items = fs.readdirSync(dirPath, { withFileTypes: true });
  let result = "";

  items.forEach((item, index) => {
    const itemPath = path.relative(baseDir, path.join(dirPath, item.name));

    // Bỏ qua file không cần thiết
    if (excludeFiles.includes(item.name)) return;

    // Bỏ qua thư mục gốc trong danh sách excludeDirs
    if (item.isDirectory() && excludeDirs.includes(item.name)) return;

    const isLast = index === items.length - 1;
    const pointer = isLast ? "└── " : "├── ";
    const nextPrefix = prefix + (isLast ? "    " : "│   ");

    result += prefix + pointer + item.name + "\n";

    if (item.isDirectory()) {
      // Nếu thư mục này nằm trong excludeSubDirs → chỉ in tên cha, không duyệt con
      if (excludeSubDirs.some(ex => itemPath.startsWith(ex))) {
        return;
      }

      // Nếu không bị exclude → tiếp tục đệ quy
      result += buildTree(path.join(dirPath, item.name), nextPrefix, baseDir);
    }
  });

  return result;
}

// 📂 Nhận thư mục từ tham số dòng lệnh
const targetDir = process.argv[2];
if (!targetDir) {
  console.error("❌ Vui lòng nhập đường dẫn thư mục. Ví dụ:");
  console.error("   node export-structure.js /path/to/project");
  process.exit(1);
}

const rootDir = path.resolve(targetDir);

// Tạo nội dung cây thư mục
let treeContent = path.basename(rootDir) + "\n";
treeContent += buildTree(rootDir, "", rootDir);

// ✍️ Xuất ra file trong thư mục hiện tại
fs.writeFileSync("structure.txt", treeContent, "utf8");
const mdContent = "```text\n" + treeContent + "\n```";
fs.writeFileSync("structure.md", mdContent, "utf8");

console.log(`✅ Đã tạo structure.txt và structure.md cho thư mục: ${rootDir}`);
