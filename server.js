const express = require('express');
const path = require('path');
const routing = require('./routing');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static assets (HTML, CSS, client JS)
app.use(express.static(path.join(__dirname, 'public')));

// Use custom routing module
app.use('/', routing);

// 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});