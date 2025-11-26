// pdfValidation.js
// Validates that a requested PDF exists in the pdfs/ folder.

const fs = require('fs');
const path = require('path');

const pdfFolder = path.join(__dirname, 'pdfs');

function exists(filename) {
  const fullPath = path.join(pdfFolder, filename);
  return fs.existsSync(fullPath);
}

module.exports = {
  exists
};