// routing.js
// Custom routing module for pages and PDF endpoints.

const express = require('express');
const path = require('path');
const router = express.Router();

const pdfDiscovery = require('./pdfDiscovery');
const pdfValidation = require('./pdfValidation');

// Homepage
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// About page
router.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// JSON API: list of PDFs with metadata
router.get('/api/pdfs', (req, res) => {
  const list = pdfDiscovery.getPDFListWithMetadata();
  res.json(list);
});

// Serve a specific PDF after validation
router.get('/pdfs/:filename', (req, res) => {
  const filename = req.params.filename;

  if (!pdfValidation.exists(filename)) {
    return res.status(404).send('PDF not found');
  }

  res.sendFile(path.join(__dirname, 'pdfs', filename));
});

// IMPORTANT: export the router itself, not an object.
module.exports = router;