// ===== LOCAL AUTHENTICATION (No Server Required) =====

// ============================================
// SESSION PERSISTENCE & REDIRECT LOGIC
// ============================================

// Check if user is already logged in
function checkExistingSession() {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');
    
    // If user is already logged in
    if (token && currentUser) {
        const selectedCareer = localStorage.getItem('selectedCareer');
        const questionsAnswered = localStorage.getItem('questionsAnswered');
        
        // If they've completed the questionnaire, go to dashboard
        if (selectedCareer && questionsAnswered) {
            console.log('User already logged in with completed questionnaire, redirecting to dashboard');
            window.location.href = 'career-dashboard.html';
        } else {
            // If they haven't completed questionnaire, go to questionnaire
            console.log('User already logged in, redirecting to questionnaire');
            window.location.href = 'career-guidance.html';
        }
    }
}

// Get form elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Initialize test user in localStorage
function initializeTestUser() {
    if (!localStorage.getItem('users')) {
        const testUsers = [
            {
                id: '1',
                firstName: 'John',
                lastName: 'Doe',
                email: 'test@example.com',
                phone: '9876501234',
                password: 'Test@123456', // Simple password for testing
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('users', JSON.stringify(testUsers));
    }
}

// Generate simple JWT-like token
function generateToken(userId, email) {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({ 
        id: userId, 
        email: email,
        iat: Date.now(),
        exp: Date.now() + (7 * 24 * 60 * 60 * 1000)
    }));
    const signature = btoa('secret');
    return `${header}.${payload}.${signature}`;
}

// Toggle password visibility
togglePasswordBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? 'Show' : 'Hide';
});

// Email validation
emailInput.addEventListener('blur', function() {
    validateEmail();
});

emailInput.addEventListener('focus', function() {
    clearError(emailError);
});

// Password validation
passwordInput.addEventListener('blur', function() {
    validatePassword();
});

passwordInput.addEventListener('focus', function() {
    clearError(passwordError);
});

function validateEmail() {
    const email = emailInput.value.trim();
    
    if (!email) {
        showError(emailError, 'Email is required');
        addErrorClass(emailInput);
        return false;
    }
    
    if (!emailRegex.test(email)) {
        showError(emailError, 'Please enter a valid email address');
        addErrorClass(emailInput);
        return false;
    }
    
    removeErrorClass(emailInput);
    return true;
}

function validatePassword() {
    const password = passwordInput.value;
    
    if (!password) {
        showError(passwordError, 'Password is required');
        addErrorClass(passwordInput);
        return false;
    }
    
    if (password.length < 6) {
        showError(passwordError, 'Password must be at least 6 characters');
        addErrorClass(passwordInput);
        return false;
    }
    
    removeErrorClass(passwordInput);
    return true;
}

function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
}

function clearError(element) {
    element.textContent = '';
    element.style.display = 'none';
}

function addErrorClass(input) {
    input.parentElement.classList.add('error');
    input.parentElement.classList.remove('success');
}

function removeErrorClass(input) {
    input.parentElement.classList.remove('error');
    input.parentElement.classList.add('success');
}

// Form submission - Local authentication
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate both fields
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    
    if (isEmailValid && isPasswordValid) {
        // Show loading state
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;
        
        try {
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Get users from localStorage
            const usersJSON = localStorage.getItem('users');
            const users = usersJSON ? JSON.parse(usersJSON) : [];
            
            // Find user
            const user = users.find(u => u.email === email);
            
            if (!user) {
                showError(emailError, 'Invalid email or password');
                addErrorClass(emailInput);
            } else if (user.password !== password) {
                showError(passwordError, 'Invalid email or password');
                addErrorClass(passwordInput);
            } else {
                // Successful login - Save all user data
                const token = generateToken(user.id, user.email);
                localStorage.setItem('token', token);
                
                // Create student name from first and last name
                const studentFullName = `${user.firstName} ${user.lastName}`;
                
                // Store student name for dashboard display
                localStorage.setItem('studentName', studentFullName);
                
                // Store comprehensive user data
                localStorage.setItem('currentUser', JSON.stringify({
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    createdAt: user.createdAt
                }));
                
                // Store the entire user object for reference
                localStorage.setItem('userData', JSON.stringify(user));
                
                if (rememberMe) {
                    localStorage.setItem('email', email);
                }
                
                // Show success message
                alert(`Welcome back, ${user.firstName}!`);
                
                // Reset form
                loginForm.reset();
                removeErrorClass(emailInput);
                removeErrorClass(passwordInput);
                
                // Redirect directly to dashboard
                console.log('Login successful, redirecting to dashboard');
                window.location.href = 'career-dashboard.html';
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('An error occurred. Please try again.');
        } finally {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }
});

// Forgot password link
document.querySelector('.forgot-password').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Password reset functionality coming soon!');
});

// Sign up link
document.querySelector('.signup-link a').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'signup.html';
});

// Real-time validation on input
emailInput.addEventListener('input', function() {
    if (this.value.length > 3) {
        validateEmail();
    }
});

passwordInput.addEventListener('input', function() {
    if (this.value.length > 0) {
        validatePassword();
    }
});

// Admin Login Handler
const adminLoginLink = document.getElementById('adminLoginLink');

if (adminLoginLink) {
    adminLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Admin login clicked');
        // Redirect to admin area (top-level entry which further forwards to login)
        window.location.href = 'admin/index.html';
    });
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkExistingSession();
    
    // Initialize test user
    initializeTestUser();
    
    // Pre-fill email if "Remember me" was used
    const savedEmail = localStorage.getItem('email');
    if (savedEmail) {
        emailInput.value = savedEmail;
    }
});

