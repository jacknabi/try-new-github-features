
const fs = require('fs');

// Paths to the files
const file1 = 'first.txt';
const file2 = 'second.txt';
// Text to append
const textToAppend = 'I been here\n';

// Function to append text to a file
function appendToFile(filePath) {
    fs.appendFile(filePath, textToAppend, (err) => {
        if (err) {
            console.error(`Error writing to ${filePath}:`, err);
        } else {
            console.log(`Successfully appended to ${filePath}`);
            // Read and log the file content
            fs.readFile(filePath, 'utf8', (err, data) => {
                if (err) {
                    console.error(`Error reading ${filePath}:`, err);
                } else {
                    console.log(`Content of ${filePath}:\n${data}`);
                }
            });
        }
    });
}

// Example usage
appendToFile(file1);
appendToFile(file2);