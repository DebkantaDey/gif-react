const fs = require("fs");
const path = require("path");

function walk(dir, callback) {
  fs.readdirSync(dir).forEach((f) => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

walk("./src", function (filePath) {
  if (filePath.endsWith(".tsx")) {
    const newPath = filePath.replace(/\.tsx$/, ".jsx");
    fs.renameSync(filePath, newPath);
    console.log(`Renamed: ${filePath} → ${newPath}`);
  } else if (filePath.endsWith(".ts")) {
    const newPath = filePath.replace(/\.ts$/, ".js");
    fs.renameSync(filePath, newPath);
    console.log(`Renamed: ${filePath} → ${newPath}`);
  }
});
