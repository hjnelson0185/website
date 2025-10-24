const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Simple health endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// Serve a tiny index page
app.get('/', (req, res) => {
    res.send(`
        <!doctype html>
        <html>
        <head>
            <meta charset="utf-8" />
            <title>Getting Started App</title>
            <style>body{font-family:Arial,Helvetica,sans-serif;padding:2rem}</style>
        </head>
        <body>
            <h1>Getting Started App</h1>
            <p>This is a minimal server created so the Docker container can run.</p>
            <p>Environment: ${process.env.NODE_ENV || 'development'}</p>
            <p>Port: ${PORT}</p>
        </body>
        </html>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
});

module.exports = app;
