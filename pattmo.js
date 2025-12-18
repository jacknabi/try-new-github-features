const path = require('path');

// Get the absolute path of the current file
const filePath = __filename;

console.log('The path of pattmo.js is:', filePath);

const absolutePath = path.resolve('server.js');
console.log(absolutePath);