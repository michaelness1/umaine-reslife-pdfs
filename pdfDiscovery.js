// pdfDiscovery.js
// Discovers PDF files and combines them with metadata.

const fs = require('fs');
const path = require('path');
const pdfMetadata = require('./pdfMetadata');

const pdfFolder = path.join(__dirname, 'pdfs');

function getPDFListWithMetadata() {
  const files = fs.readdirSync(pdfFolder).filter(f => f.endsWith('.pdf'));
  const allMeta = pdfMetadata.getAllMetadata();

  return files.map(filename => {
    const meta = allMeta.find(m => m.filename === filename) || {};
    return {
      filename,
      title: meta.title || filename,
      description: meta.description || ''
    };
  });
}

module.exports = {
  getPDFListWithMetadata
};