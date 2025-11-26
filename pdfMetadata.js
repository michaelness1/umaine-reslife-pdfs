  // pdfMetadata.js
// Handles reading metadata about PDFs from a JSON file.

const fs = require('fs');
const path = require('path');

const metadataPath = path.join(__dirname, 'pdfData.json');

function getAllMetadata() {
  const raw = fs.readFileSync(metadataPath, 'utf8');
  return JSON.parse(raw);
}

function getMetadataFor(filename) {
  const all = getAllMetadata();
  return all.find(item => item.filename === filename);
}

module.exports = {
  getAllMetadata,
  getMetadataFor
};