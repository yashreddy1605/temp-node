const path = require('path');

console.log(path.sep); // Get the platform-specific path segment separator

const filePath = path.join('/content', 'subfolder', 'test.txt');
console.log(filePath); // Join multiple path segments

const baseName = path.basename(filePath);
console.log(baseName); // Get the last portion of a path

const absolutePath = path.resolve(__dirname, 'content', 'subfolder', 'test.txt');
console.log(absolutePath); // Resolve a sequence of paths to an absolute path