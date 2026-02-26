const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// Serve static files from the 'ai_portfolio' directory
app.use(express.static(__dirname));

// Default route to serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API Endpoint to handle contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    // Basic server-side validation
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    // In a real application, you would save this to a database or send an email here.
    console.log(`Received contact form submission from ${name} (${email}): ${message}`);

    // Respond with success
    res.status(200).json({ message: 'Thank you! Your message has been received successfully.' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running locally at http://localhost:${PORT}`);
});
