module.exports = (req, res) => {
    // Vercel serverless functions natively handle CORS based on project settings, 
    // but we can explicitly set headers if needed.
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    // Handle OPTIONS request for CORS preflight
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // req.body is automatically parsed by Vercel
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    // In a real scenario, you'd save it to a database or send an email here.
    console.log(`[Vercel Serverless] Received contact submission from ${name} (${email}): ${message}`);

    // Return success response
    res.status(200).json({ message: 'Thank you! Your message has been received successfully.' });
};
