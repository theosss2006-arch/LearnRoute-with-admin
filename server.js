require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

const app = express();

// In-memory user storage (for development)
let users = [];

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static('.'));

// Helper function to generate token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    });
};

// Validation middleware
const signupValidation = [
    body('firstName')
        .trim()
        .isLength({ min: 2 })
        .withMessage('First name must be at least 2 characters'),
    body('lastName')
        .trim()
        .isLength({ min: 2 })
        .withMessage('Last name must be at least 2 characters'),
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters')
        .matches(/[a-z]/)
        .withMessage('Password must contain at least one lowercase letter')
        .matches(/[A-Z]/)
        .withMessage('Password must contain at least one uppercase letter')
        .matches(/\d/)
        .withMessage('Password must contain at least one number')
        .matches(/[@$!%*?&]/)
        .withMessage('Password must contain at least one special character')
];

const loginValidation = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

// @route   POST /api/auth/google-login
// @desc    Login with Google OAuth
// @access  Public
app.post('/api/auth/google-login', async (req, res) => {
    try {
        const { token } = req.body;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: 'Token is required'
            });
        }

        // In production, verify the token with Google's API
        // For now, decode it locally (not secure for production)
        const decoded = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
        
        const email = decoded.email;
        let user = users.find(u => u.email === email);

        if (!user) {
            // Create new user from Google info
            const newUser = {
                id: Date.now().toString(),
                firstName: decoded.given_name || 'User',
                lastName: decoded.family_name || '',
                email: email,
                password: null, // OAuth users don't have passwords
                provider: 'google',
                createdAt: new Date(),
                lastLogin: new Date()
            };
            users.push(newUser);
            user = newUser;
        } else {
            user.lastLogin = new Date();
        }

        const authToken = generateToken(user.id);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token: authToken,
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Google login error:', error);
        res.status(500).json({
            success: false,
            message: 'Error logging in with Google'
        });
    }
});

// @route   POST /api/auth/google-signup
// @desc    Signup with Google OAuth
// @access  Public
app.post('/api/auth/google-signup', async (req, res) => {
    try {
        const { email, firstName, lastName, token } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        // Check if user already exists
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        // Create new user from Google info
        const newUser = {
            id: Date.now().toString(),
            firstName: firstName || 'User',
            lastName: lastName || '',
            email: email,
            password: null, // OAuth users don't have passwords
            provider: 'google',
            createdAt: new Date(),
            lastLogin: new Date()
        };

        users.push(newUser);

        const authToken = generateToken(newUser.id);

        res.status(201).json({
            success: true,
            message: 'Signup successful',
            token: authToken,
            user: {
                id: newUser.id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                email: newUser.email
            }
        });
    } catch (error) {
        console.error('Google signup error:', error);
        res.status(500).json({
            success: false,
            message: 'Error signing up with Google'
        });
    }
});

// @route   GET /api/auth/github/callback
// @desc    Handle GitHub OAuth callback
// @access  Public
app.get('/api/auth/github/callback', async (req, res) => {
    try {
        const { code } = req.query;

        if (!code) {
            return res.status(400).json({
                success: false,
                message: 'Authorization code is required'
            });
        }

        // In production, exchange code for GitHub access token
        // Then use access token to fetch user info from GitHub
        // For now, just redirect to frontend with error
        res.redirect('/index.html?error=github_oauth_not_configured');
    } catch (error) {
        console.error('GitHub callback error:', error);
        res.redirect('/index.html?error=github_auth_failed');
    }
});

// Original signup endpoint (email/password)
app.post('/api/auth/signup', signupValidation, async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array().map(error => ({
                    field: error.param,
                    message: error.msg
                }))
            });
        }

        const { firstName, lastName, email, password } = req.body;

        // Check if user already exists
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            firstName,
            lastName,
            email,
            password: hashedPassword,
            createdAt: new Date(),
            lastLogin: null
        };

        users.push(newUser);

        // Generate token
        const token = generateToken(newUser.id);

        // Return success response
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: newUser.id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                email: newUser.email
            }
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error registering user'
        });
    }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
app.post('/api/auth/login', loginValidation, async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array().map(error => ({
                    field: error.param,
                    message: error.msg
                }))
            });
        }

        const { email, password } = req.body;

        // Find user
        const user = users.find(u => u.email === email);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check password
        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Update last login
        user.lastLogin = new Date();

        // Generate token
        const token = generateToken(user.id);

        // Return success response
        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error logging in'
        });
    }
});

// @route   POST /api/auth/verify
// @desc    Verify token
// @access  Public
app.post('/api/auth/verify', (req, res) => {
    try {
        const { token } = req.body;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: 'Token is required'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = users.find(u => u.id === decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email
            }
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'Server is running' });
});

// Get all users (for testing only)
app.get('/api/debug/users', (req, res) => {
    res.status(200).json({
        totalUsers: users.length,
        users: users.map(u => ({
            id: u.id,
            firstName: u.firstName,
            lastName: u.lastName,
            email: u.email,
            createdAt: u.createdAt,
            lastLogin: u.lastLogin
        }))
    });
});

// Serve index.html for any unmatched routes (SPA fallback)
app.get('*', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// Start server
const PORT = process.env.PORT || 5000;

console.log('Starting LearnRoute backend server...');
console.log(`Server running on port ${PORT}`);

app.listen(PORT, () => {
    console.log(`✓ Server is running on http://localhost:${PORT}`);
    console.log(`✓ API endpoints available at http://localhost:${PORT}/api`);
    console.log(`✓ Test users endpoint: http://localhost:${PORT}/api/debug/users`);
    console.log('\nAvailable endpoints:');
    console.log('  POST   /api/auth/signup  - Register a new user');
    console.log('  POST   /api/auth/login   - Login user');
    console.log('  POST   /api/auth/verify  - Verify token');
    console.log('  GET    /api/health       - Health check');
});
