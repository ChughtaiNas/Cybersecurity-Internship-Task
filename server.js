const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const helmet = require('helmet');
const csrf = require('csurf');
const cookieParser = require('cookie-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const db = new sqlite3.Database(':memory:');

// --- 1. MIDDLEWARE & SECURITY HEADERS (Week 4) ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Helmet configures CSP, HSTS, and other security headers automatically
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "https://trustedscripts.com"],
        },
    },
    hsts: {
        maxAge: 31536000, // 1 year
        includeSubDomains: true,
        preload: true
    }
}));

// CORS Configuration
app.use(cors({
    origin: 'http://localhost:3000', 
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate Limiting (Max 15 requests per 15 mins per IP)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    message: { error: "Too many requests. Please try again later." }
});
app.use('/api/', apiLimiter);

// CSRF Protection Middleware
const csrfProtection = csrf({ cookie: true });

// Initialize a quick mock DB table
db.serialize(() => {
    db.run("CREATE TABLE users (id INT, username TEXT, password TEXT)");
    db.run("INSERT INTO users VALUES (1, 'anas', 'securepass123')");
});

// --- 2. SECURE ENDPOINTS (Week 5: SQLi prevention) ---

// SECURE: Using Prepared Statements to prevent SQL Injection
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
    
    db.get(query, [username, password], (err, row) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (row) {
            res.json({ message: "Login successful!", token: "mock-oauth-jwt-token" });
        } else {
            res.status(401).json({ error: "Invalid credentials" });
        }
    });
});

// CSRF Token Generation Route
app.get('/api/csrf-token', csrfProtection, (req, res) => {
    res.json({ csrfToken: req.csrfToken() });
});

// Protected route enforcing CSRF token validation
app.post('/api/update-profile', csrfProtection, (req, res) => {
    res.json({ message: "Profile updated securely!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🔒 Security Demo Server running on port ${PORT}`));