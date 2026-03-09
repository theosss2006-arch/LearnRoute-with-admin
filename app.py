from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import jwt
import os
from datetime import datetime, timedelta
from dotenv import load_dotenv
import re

load_dotenv()

app = Flask(__name__)
CORS(app, origins='*', methods=['GET', 'POST', 'PUT', 'DELETE'])

# Configuration
app.config['JWT_SECRET'] = os.getenv('JWT_SECRET', 'your_jwt_secret_key_change_this_in_production')
JWT_EXPIRE = os.getenv('JWT_EXPIRE', '7d')

# In-memory user storage (for development)
users = []

def generate_token(user_id):
    """Generate JWT token"""
    payload = {
        'id': user_id,
        'exp': datetime.utcnow() + timedelta(days=7)
    }
    return jwt.encode(payload, app.config['JWT_SECRET'], algorithm='HS256')

def validate_email(email):
    """Validate email format"""
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return re.match(pattern, email) is not None

def validate_signup(data):
    """Validate signup data"""
    errors = []
    
    if not data.get('firstName') or len(data.get('firstName', '')) < 2:
        errors.append({'field': 'firstName', 'message': 'First name must be at least 2 characters'})
    
    if not data.get('lastName') or len(data.get('lastName', '')) < 2:
        errors.append({'field': 'lastName', 'message': 'Last name must be at least 2 characters'})
    
    email = data.get('email', '')
    if not validate_email(email):
        errors.append({'field': 'email', 'message': 'Please provide a valid email'})
    
    password = data.get('password', '')
    if len(password) < 8:
        errors.append({'field': 'password', 'message': 'Password must be at least 8 characters'})
    elif not re.search(r'[a-z]', password):
        errors.append({'field': 'password', 'message': 'Password must contain at least one lowercase letter'})
    elif not re.search(r'[A-Z]', password):
        errors.append({'field': 'password', 'message': 'Password must contain at least one uppercase letter'})
    elif not re.search(r'\d', password):
        errors.append({'field': 'password', 'message': 'Password must contain at least one number'})
    elif not re.search(r'[@$!%*?&]', password):
        errors.append({'field': 'password', 'message': 'Password must contain at least one special character'})
    
    return errors

def validate_login(data):
    """Validate login data"""
    errors = []
    
    email = data.get('email', '')
    if not validate_email(email):
        errors.append({'field': 'email', 'message': 'Please provide a valid email'})
    
    if not data.get('password'):
        errors.append({'field': 'password', 'message': 'Password is required'})
    
    return errors

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    """Signup endpoint"""
    try:
        data = request.get_json()
        
        # Validate input
        validation_errors = validate_signup(data)
        if validation_errors:
            return jsonify({
                'success': False,
                'errors': validation_errors
            }), 400
        
        email = data.get('email')
        firstName = data.get('firstName')
        lastName = data.get('lastName')
        password = data.get('password')
        
        # Check if user already exists
        if any(u['email'] == email for u in users):
            return jsonify({
                'success': False,
                'message': 'Email is already registered'
            }), 400
        
        # Hash password
        hashed_password = generate_password_hash(password)
        
        # Create new user
        new_user = {
            'id': str(int(datetime.now().timestamp() * 1000)),
            'firstName': firstName,
            'lastName': lastName,
            'email': email,
            'password': hashed_password,
            'createdAt': datetime.now().isoformat(),
            'lastLogin': None
        }
        
        users.append(new_user)
        
        # Generate token
        token = generate_token(new_user['id'])
        
        return jsonify({
            'success': True,
            'message': 'User registered successfully',
            'token': token,
            'user': {
                'id': new_user['id'],
                'firstName': new_user['firstName'],
                'lastName': new_user['lastName'],
                'email': new_user['email']
            }
        }), 201
        
    except Exception as error:
        return jsonify({
            'success': False,
            'message': str(error) or 'Error registering user'
        }), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    """Login endpoint"""
    try:
        data = request.get_json()
        
        # Validate input
        validation_errors = validate_login(data)
        if validation_errors:
            return jsonify({
                'success': False,
                'errors': validation_errors
            }), 400
        
        email = data.get('email')
        password = data.get('password')
        
        # Find user
        user = next((u for u in users if u['email'] == email), None)
        
        if not user:
            return jsonify({
                'success': False,
                'message': 'Invalid credentials'
            }), 401
        
        # Check password
        if not check_password_hash(user['password'], password):
            return jsonify({
                'success': False,
                'message': 'Invalid credentials'
            }), 401
        
        # Update last login
        user['lastLogin'] = datetime.now().isoformat()
        
        # Generate token
        token = generate_token(user['id'])
        
        return jsonify({
            'success': True,
            'message': 'Login successful',
            'token': token,
            'user': {
                'id': user['id'],
                'firstName': user['firstName'],
                'lastName': user['lastName'],
                'email': user['email']
            }
        }), 200
        
    except Exception as error:
        return jsonify({
            'success': False,
            'message': str(error) or 'Error logging in'
        }), 500

@app.route('/api/auth/google-login', methods=['POST'])
def google_login():
    """Google login endpoint"""
    try:
        data = request.get_json()
        token = data.get('token')
        
        if not token:
            return jsonify({
                'success': False,
                'message': 'Token is required'
            }), 400
        
        # In production, verify the token with Google's API
        # For now, just create/update user
        email = data.get('email')
        if not email:
            return jsonify({
                'success': False,
                'message': 'Email is required'
            }), 400
        
        user = next((u for u in users if u['email'] == email), None)
        
        if not user:
            new_user = {
                'id': str(int(datetime.now().timestamp() * 1000)),
                'firstName': data.get('firstName', 'User'),
                'lastName': data.get('lastName', ''),
                'email': email,
                'password': None,
                'provider': 'google',
                'createdAt': datetime.now().isoformat(),
                'lastLogin': datetime.now().isoformat()
            }
            users.append(new_user)
            user = new_user
        else:
            user['lastLogin'] = datetime.now().isoformat()
        
        auth_token = generate_token(user['id'])
        
        return jsonify({
            'success': True,
            'message': 'Login successful',
            'token': auth_token,
            'user': {
                'id': user['id'],
                'firstName': user['firstName'],
                'lastName': user['lastName'],
                'email': user['email']
            }
        }), 200
        
    except Exception as error:
        return jsonify({
            'success': False,
            'message': 'Error logging in with Google'
        }), 500

@app.route('/api/auth/google-signup', methods=['POST'])
def google_signup():
    """Google signup endpoint"""
    try:
        data = request.get_json()
        email = data.get('email')
        
        if not email:
            return jsonify({
                'success': False,
                'message': 'Email is required'
            }), 400
        
        # Check if user already exists
        if any(u['email'] == email for u in users):
            return jsonify({
                'success': False,
                'message': 'Email is already registered'
            }), 400
        
        # Create new user from Google info
        new_user = {
            'id': str(int(datetime.now().timestamp() * 1000)),
            'firstName': data.get('firstName', 'User'),
            'lastName': data.get('lastName', ''),
            'email': email,
            'password': None,
            'provider': 'google',
            'createdAt': datetime.now().isoformat(),
            'lastLogin': datetime.now().isoformat()
        }
        
        users.append(new_user)
        
        auth_token = generate_token(new_user['id'])
        
        return jsonify({
            'success': True,
            'message': 'Signup successful',
            'token': auth_token,
            'user': {
                'id': new_user['id'],
                'firstName': new_user['firstName'],
                'lastName': new_user['lastName'],
                'email': new_user['email']
            }
        }), 201
        
    except Exception as error:
        return jsonify({
            'success': False,
            'message': 'Error signing up with Google'
        }), 500

@app.route('/api/auth/verify', methods=['POST'])
def verify():
    """Verify token endpoint"""
    try:
        data = request.get_json()
        token = data.get('token')
        
        if not token:
            return jsonify({
                'success': False,
                'message': 'Token is required'
            }), 400
        
        decoded = jwt.decode(token, app.config['JWT_SECRET'], algorithms=['HS256'])
        user = next((u for u in users if u['id'] == decoded['id']), None)
        
        if not user:
            return jsonify({
                'success': False,
                'message': 'User not found'
            }), 401
        
        return jsonify({
            'success': True,
            'user': {
                'id': user['id'],
                'firstName': user['firstName'],
                'lastName': user['lastName'],
                'email': user['email']
            }
        }), 200
        
    except jwt.ExpiredSignatureError:
        return jsonify({
            'success': False,
            'message': 'Token has expired'
        }), 401
    except jwt.InvalidTokenError:
        return jsonify({
            'success': False,
            'message': 'Invalid token'
        }), 401
    except Exception as error:
        return jsonify({
            'success': False,
            'message': 'Invalid token'
        }), 401

@app.route('/api/auth/github/callback', methods=['GET'])
def github_callback():
    """GitHub OAuth callback endpoint"""
    try:
        code = request.args.get('code')
        
        if not code:
            return jsonify({
                'success': False,
                'message': 'Authorization code is required'
            }), 400
        
        # In production, exchange code for GitHub access token
        # For now, just redirect to frontend with error
        return jsonify({
            'success': False,
            'message': 'GitHub OAuth not configured'
        }), 501
        
    except Exception as error:
        return jsonify({
            'success': False,
            'message': 'GitHub auth failed'
        }), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'Server is running'}), 200

@app.route('/api/debug/users', methods=['GET'])
def get_users():
    """Get all users (for testing only)"""
    return jsonify({
        'totalUsers': len(users),
        'users': [
            {
                'id': u['id'],
                'firstName': u['firstName'],
                'lastName': u['lastName'],
                'email': u['email'],
                'createdAt': u['createdAt'],
                'lastLogin': u['lastLogin']
            }
            for u in users
        ]
    }), 200

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        'success': False,
        'message': 'Endpoint not found'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({
        'success': False,
        'message': 'Internal server error'
    }), 500

if __name__ == '__main__':
    PORT = int(os.getenv('PORT', 5000))
    print('Starting LearnRoute backend server...')
    print(f'Server running on port {PORT}')
    app.run(host='localhost', port=PORT, debug=True)
    print(f'✓ Server is running on http://localhost:{PORT}')
    print(f'✓ API endpoints available at http://localhost:{PORT}/api')
    print(f'✓ Test users endpoint: http://localhost:{PORT}/api/debug/users')
    print('\nAvailable endpoints:')
    print('  POST   /api/auth/signup  - Register a new user')
    print('  POST   /api/auth/login   - Login user')
    print('  POST   /api/auth/verify  - Verify token')
    print('  GET    /api/health       - Health check')
