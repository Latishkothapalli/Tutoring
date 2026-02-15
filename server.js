const express = require('express');
const path = require('path');
const app = express();

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Route to serve index.html for all routes (SPA setup)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Use the PORT environment variable provided by the hosting platform, or default to 3000
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n===============================================`);
    console.log(`TutorConnect server is running on port ${PORT}`);
    console.log(`===============================================`);
    console.log(`Server is accessible externally on port ${PORT}\n`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\nShutting down TutorConnect server...');
    process.exit(0);
});