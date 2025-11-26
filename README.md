# UMaine Residence Life PDF Server

This project is a secure PDF server built with Express and Nginx. It serves
Residence Life–themed PDF resources for UMaine students (housing guide, move-in
checklist, campus resources).

## Features

- Front-facing website with professional styling
- List of PDFs with titles, descriptions, and links
- Custom routing module
- Custom PDF discovery and validation modules
- PDF metadata stored in a JSON text file
- Designed to run behind an Nginx reverse proxy with HTTPS

## Routing Structure

- `/` – Home page (lists PDFs and explains the site)
- `/about` – About page
- `/api/pdfs` – JSON list of PDF metadata
- `/pdfs/:filename` – Serves a specific PDF using `sendFile()` after validation

## Custom Modules

- `routing.js`  
  Handles routes for pages, the JSON API, and PDF endpoints, plus 404 handling.

- `pdfDiscovery.js`  
  Scans the `pdfs/` folder, reads metadata, and returns a structured list of PDFs.

- `pdfValidation.js`  
  Ensures a requested PDF exists inside the `pdfs/` directory before it is served.

- `pdfMetadata.js`  
  Reads and returns metadata from `pdfData.json`.

## Metadata Storage

- `pdfData.json` is a single JSON file describing all PDFs.
- For each PDF:
  - `filename`
  - `title`
  - `description`

## Running Locally

```bash
npm install
node server.js