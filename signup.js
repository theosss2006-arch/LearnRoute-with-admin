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

// Configuration
const API_URL = 'http://localhost:5000/api';

// Signup form elements
const signupForm = document.getElementById('signupForm');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const emailInput = document.getElementById('signupEmail');
const phoneNumberInput = document.getElementById('phoneNumber');
const passwordInput = document.getElementById('signupPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');

const toggleSignupPasswordBtn = document.getElementById('toggleSignupPassword');
const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');

// Error elements
const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const emailError = document.getElementById('signupEmailError');
const phoneNumberError = document.getElementById('phoneNumberError');
const passwordError = document.getElementById('signupPasswordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const termsError = document.getElementById('termsError');

// Validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
const phoneRegex = /^[6-9]\d{9}$/;

// Toggle password visibility
toggleSignupPasswordBtn.addEventListener('click', function(e) {
    e.preventDefault();
    togglePasswordField(passwordInput, toggleSignupPasswordBtn);
});

toggleConfirmPasswordBtn.addEventListener('click', function(e) {
    e.preventDefault();
    togglePasswordField(confirmPasswordInput, toggleConfirmPasswordBtn);
});

function togglePasswordField(inputField, toggleBtn) {
    const type = inputField.getAttribute('type') === 'password' ? 'text' : 'password';
    inputField.setAttribute('type', type);
    toggleBtn.textContent = type === 'password' ? 'Show' : 'Hide';
}

// Validation functions
firstNameInput.addEventListener('blur', validateFirstName);
firstNameInput.addEventListener('focus', () => clearError(firstNameError));

lastNameInput.addEventListener('blur', validateLastName);
lastNameInput.addEventListener('focus', () => clearError(lastNameError));

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('focus', () => clearError(emailError));

phoneNumberInput.addEventListener('blur', validatePhoneNumber);
phoneNumberInput.addEventListener('focus', () => clearError(phoneNumberError));

passwordInput.addEventListener('blur', validatePassword);
passwordInput.addEventListener('focus', () => clearError(passwordError));
passwordInput.addEventListener('input', checkPasswordRequirements);

confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
confirmPasswordInput.addEventListener('focus', () => clearError(confirmPasswordError));

termsCheckbox.addEventListener('change', validateTerms);

function validateFirstName() {
    const firstName = firstNameInput.value.trim();
    
    if (!firstName) {
        showError(firstNameError, 'First name is required');
        addErrorClass(firstNameInput);
        return false;
    }
    
    if (firstName.length < 2) {
        showError(firstNameError, 'First name must be at least 2 characters');
        addErrorClass(firstNameInput);
        return false;
    }
    
    if (!/^[a-zA-Z\s'-]+$/.test(firstName)) {
        showError(firstNameError, 'First name can only contain letters, spaces, hyphens, and apostrophes');
        addErrorClass(firstNameInput);
        return false;
    }
    
    removeErrorClass(firstNameInput);
    return true;
}

function validateLastName() {
    const lastName = lastNameInput.value.trim();
    
    if (!lastName) {
        showError(lastNameError, 'Last name is required');
        addErrorClass(lastNameInput);
        return false;
    }
    
    if (lastName.length < 1) {
        showError(lastNameError, 'Last name is required');
        addErrorClass(lastNameInput);
        return false;
    }
    
    if (!/^[a-zA-Z\s'-]+$/.test(lastName)) {
        showError(lastNameError, 'Last name can only contain letters, spaces, hyphens, and apostrophes');
        addErrorClass(lastNameInput);
        return false;
    }
    
    removeErrorClass(lastNameInput);
    return true;
}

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

function validatePhoneNumber() {
    const phone = phoneNumberInput.value.trim();

    if (!phone) {
        showError(phoneNumberError, 'Phone number is required');
        addErrorClass(phoneNumberInput);
        return false;
    }

    if (!phoneRegex.test(phone)) {
        showError(phoneNumberError, 'Please enter a valid 10-digit Indian mobile number');
        addErrorClass(phoneNumberInput);
        return false;
    }

    removeErrorClass(phoneNumberInput);
    return true;
}

function validatePassword() {
    const password = passwordInput.value;
    
    if (!password) {
        showError(passwordError, 'Password is required');
        addErrorClass(passwordInput);
        return false;
    }
    
    if (password.length < 8) {
        showError(passwordError, 'Password must be at least 8 characters');
        addErrorClass(passwordInput);
        return false;
    }
    
    if (!/[a-z]/.test(password)) {
        showError(passwordError, 'Password must contain at least one lowercase letter');
        addErrorClass(passwordInput);
        return false;
    }
    
    if (!/[A-Z]/.test(password)) {
        showError(passwordError, 'Password must contain at least one uppercase letter');
        addErrorClass(passwordInput);
        return false;
    }
    
    if (!/\d/.test(password)) {
        showError(passwordError, 'Password must contain at least one number');
        addErrorClass(passwordInput);
        return false;
    }
    
    if (!/[@$!%*?&]/.test(password)) {
        showError(passwordError, 'Password must contain at least one special character (!@#$%^&*)');
        addErrorClass(passwordInput);
        return false;
    }
    
    removeErrorClass(passwordInput);
    validateConfirmPassword(); // Re-validate confirm password if it's filled
    return true;
}

function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (!confirmPassword) {
        showError(confirmPasswordError, 'Please confirm your password');
        addErrorClass(confirmPasswordInput);
        return false;
    }
    
    if (password !== confirmPassword) {
        showError(confirmPasswordError, 'Passwords do not match');
        addErrorClass(confirmPasswordInput);
        return false;
    }
    
    removeErrorClass(confirmPasswordInput);
    return true;
}

function validateTerms() {
    if (!termsCheckbox.checked) {
        showError(termsError, 'You must agree to the terms and conditions');
        return false;
    }
    
    clearError(termsError);
    return true;
}

function checkPasswordRequirements() {
    const password = passwordInput.value;
    
    // Check length
    const lengthReq = document.getElementById('req-length');
    if (password.length >= 8) {
        lengthReq.classList.add('met');
    } else {
        lengthReq.classList.remove('met');
    }
    
    // Check uppercase
    const uppercaseReq = document.getElementById('req-uppercase');
    if (/[A-Z]/.test(password)) {
        uppercaseReq.classList.add('met');
    } else {
        uppercaseReq.classList.remove('met');
    }
    
    // Check lowercase
    const lowercaseReq = document.getElementById('req-lowercase');
    if (/[a-z]/.test(password)) {
        lowercaseReq.classList.add('met');
    } else {
        lowercaseReq.classList.remove('met');
    }
    
    // Check number
    const numberReq = document.getElementById('req-number');
    if (/\d/.test(password)) {
        numberReq.classList.add('met');
    } else {
        numberReq.classList.remove('met');
    }
    
    // Check special character
    const specialReq = document.getElementById('req-special');
    if (/@$!%*?&/.test(password)) {
        specialReq.classList.add('met');
    } else {
        specialReq.classList.remove('met');
    }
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

// Form submission
signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate all fields
    const isFirstNameValid = validateFirstName();
    const isLastNameValid = validateLastName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhoneNumber();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isTermsValid = validateTerms();
    
    if (isFirstNameValid && isLastNameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmPasswordValid && isTermsValid) {
        // Show loading state
        const signupBtn = document.querySelector('.signup-btn');
        signupBtn.classList.add('loading');
        signupBtn.disabled = true;
        
        try {
            const firstName = firstNameInput.value.trim();
            const lastName = lastNameInput.value.trim();
            const email = emailInput.value.trim();
            const phoneNumber = phoneNumberInput.value.trim();
            const password = passwordInput.value;
            
            // Get existing users from localStorage
            const usersJSON = localStorage.getItem('users');
            const users = usersJSON ? JSON.parse(usersJSON) : [];
            
            // Check if email already exists
            const existingUser = users.find(u => u.email === email);
            if (existingUser) {
                showError(emailError, 'This email is already registered. Please use a different email or sign in.');
                addErrorClass(emailInput);
                signupBtn.classList.remove('loading');
                signupBtn.disabled = false;
                return;
            }
            
            // Create new user
            const newUser = {
                id: 'user-' + Date.now(),
                firstName: firstName,
                lastName: lastName,
                email: email,
                phone: phoneNumber,
                password: password,
                createdAt: new Date().toISOString()
            };
            
            // Add user to localStorage
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Create student name from first and last name
            const studentFullName = `${firstName} ${lastName}`;
            
            // Store student name for dashboard display
            localStorage.setItem('studentName', studentFullName);
            
            // Store user data
            localStorage.setItem('currentUser', JSON.stringify({
                id: newUser.id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                email: newUser.email
            }));
            
            // Generate token
            const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
            const payload = btoa(JSON.stringify({ 
                id: newUser.id, 
                email: newUser.email,
                iat: Date.now(),
                exp: Date.now() + (7 * 24 * 60 * 60 * 1000)
            }));
            const signature = btoa('secret');
            const token = `${header}.${payload}.${signature}`;
            localStorage.setItem('token', token);
            
            // Show success message
            alert(`Welcome to LearnRoute, ${firstName}!\nYour account has been created successfully.`);
            
            // Reset form
            signupForm.reset();
            
            // Remove all success/error classes
            [firstNameInput, lastNameInput, emailInput, phoneNumberInput, passwordInput, confirmPasswordInput].forEach(input => {
                input.parentElement.classList.remove('success', 'error');
            });
            
            // Clear password requirements
            document.querySelectorAll('.requirement').forEach(req => {
                req.classList.remove('met');
            });
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'career-guidance.html';
            }, 1500);
        } catch (error) {
            console.error('Signup error:', error);
            alert('An error occurred during signup. Please try again.');
            signupBtn.classList.remove('loading');
            signupBtn.disabled = false;
        }
    }
});

// Real-time validation
firstNameInput.addEventListener('input', function() {
    if (this.value.length > 1) {
        validateFirstName();
    }
});

lastNameInput.addEventListener('input', function() {
    if (this.value.length > 1) {
        validateLastName();
    }
});

emailInput.addEventListener('input', function() {
    if (this.value.length > 3) {
        validateEmail();
    }
});

phoneNumberInput.addEventListener('input', function() {
    if (this.value.length >= 10) {
        validatePhoneNumber();
    }
});

confirmPasswordInput.addEventListener('input', function() {
    if (this.value.length > 0) {
        validateConfirmPassword();
    }
});

// Social Sign-Up Handlers
const googleSignupBtn = document.getElementById('googleSignup');
const githubSignupBtn = document.getElementById('githubSignup');

if (googleSignupBtn) {
    googleSignupBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Google signup clicked');
        alert('Google Sign-Up integration coming soon!');
        // TODO: Implement OAuth with Google
    });
}

if (githubSignupBtn) {
    githubSignupBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('GitHub signup clicked');
        alert('GitHub Sign-Up integration coming soon!');
        // TODO: Implement OAuth with GitHub
    });
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkExistingSession();
    
    console.log('Signup page loaded successfully');
});
