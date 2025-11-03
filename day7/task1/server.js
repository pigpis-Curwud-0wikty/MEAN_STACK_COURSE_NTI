const express = require('express');
const path = require('path');

// Create Express app
const app = express();
const PORT = 3000;

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Optional: Add a root route that redirects to page.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'page.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Static server is running on http://localhost:${PORT}`);
    console.log(`Serving files from: ${path.join(__dirname, 'public')}`);
    console.log(`Visit http://localhost:${PORT} to see your static site`);
    console.log(` Image available at: http://localhost:${PORT}/image.jpg`);
});
