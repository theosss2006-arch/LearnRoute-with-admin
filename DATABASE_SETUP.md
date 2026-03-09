# LearnRoute Database Setup Guide

This document explains how to set up and manage the MongoDB database for the LearnRoute project.

## Prerequisites

- **MongoDB** installed and running locally OR
- **MongoDB Atlas** account (Cloud-based)
- **Node.js** v14 or higher
- Environment variables configured in `.env` file

## Database Structure

### Collections

1. **Users** - Stores user account information
   - firstName, lastName, email, password (hashed)
   - createdAt, lastLogin timestamps

2. **CareerAssessments** - Stores career questionnaire results
   - userId (reference to User)
   - answers (array of selected answers)
   - topCareers (recommended career paths)
   - careerScores (scores for each career)
   - selectedCareer (primary selected career)

3. **StudentProgress** - Tracks student learning progress
   - userId (reference to User)
   - careerPath (selected career)
   - coursesEnrolled (list of enrolled courses)
   - skillsCompleted, skillsInProgress
   - totalHoursLearned, learningStreak
   - certificatesEarned

## Setup Instructions

### Option 1: Local MongoDB

#### Windows
1. Download MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Run the installer and follow the installation wizard
3. MongoDB will run as a service on `localhost:27017`

#### Mac
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

#### Verify MongoDB is running:
```bash
mongo --version
# or
mongod --version
```

### Option 2: MongoDB Atlas (Cloud)

1. Visit https://www.mongodb.com/cloud/atlas
2. Create a free account and log in
3. Create a new cluster
4. Add a database user with a strong password
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/learnroute?retryWrites=true&w=majority`)
6. Copy this to your `.env` file as `MONGODB_URI`

## Configuration

### Update .env file

```dotenv
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/learnroute
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/learnroute

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
```

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/learnroute` |
| `PORT` | Server port | `5000` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_secure_key_here` |
| `JWT_EXPIRE` | Token expiration time | `7d` |
| `NODE_ENV` | Environment type | `development` |

## Initialize Database

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Database Collections
```bash
# Run the seed script to create test data
node scripts/seedDatabase.js
```

Output:
```
✅ MongoDB Connected: localhost
📦 Database: learnroute
✅ Cleared existing data
✅ Created 3 test users
✅ Created 3 career assessments
✅ Created 3 student progress records

📊 Database seeding completed successfully!
```

### 3. Verify Collections in MongoDB

#### Using MongoDB Compass (GUI)
1. Download MongoDB Compass from https://www.mongodb.com/products/compass
2. Connect to `mongodb://localhost:27017`
3. Navigate to `learnroute` database
4. View collections: `users`, `careerassessments`, `studentprogresses`

#### Using MongoDB Shell
```bash
# Connect to MongoDB
mongosh

# Switch to learnroute database
use learnroute

# View collections
show collections

# View users
db.users.find()

# View career assessments
db.careerassessments.find()

# View student progress
db.studentprogresses.find()
```

## Test Data

After running the seed script, you can use these credentials to test:

### Test Users
| Email | Password | Career |
|-------|----------|--------|
| john@example.com | Test@123456 | Software Developer |
| jane@example.com | Test@123456 | Data Scientist |
| rahul@example.com | Test@123456 | Web Developer |

## Database Operations

### Connect Database in Server

The server automatically connects to MongoDB when started:

```bash
npm start
# or for development with auto-reload
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
📦 Database: learnroute
🚀 Server running on http://localhost:5000
```

### Running Queries

#### Get all users
```javascript
const users = await User.find();
```

#### Get user by email
```javascript
const user = await User.findOne({ email: 'john@example.com' });
```

#### Get career assessment for user
```javascript
const assessment = await CareerAssessment.findOne({ userId: userId });
```

#### Get student progress
```javascript
const progress = await StudentProgress.findOne({ userId: userId });
```

## Troubleshooting

### MongoDB Not Running
```bash
# Check if MongoDB is running
# Windows: Check Services
# Mac: brew services list
# Linux: sudo systemctl status mongodb

# Start MongoDB
# Windows: services.msc → right-click MongoDB Server → Start
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongodb
```

### Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running and connection string is correct in `.env`

### Duplicate Key Error
```
E11000 duplicate key error
```
**Solution:** Clear data with `node scripts/seedDatabase.js` which removes and recreates collections

### Permission Denied Error
**Solution:** Check MongoDB user credentials and database access rights in `.env`

## Backup and Restore

### Backup Database
```bash
# Using mongodump
mongodump --db learnroute --out ./backup
```

### Restore Database
```bash
# Using mongorestore
mongorestore --db learnroute ./backup/learnroute
```

## Production Checklist

- [ ] Use MongoDB Atlas (cloud) instead of local MongoDB
- [ ] Set strong JWT_SECRET (use random secure key generator)
- [ ] Enable MongoDB authentication with strong passwords
- [ ] Use HTTPS connections for MongoDB Atlas
- [ ] Set NODE_ENV=production
- [ ] Configure IP whitelist in MongoDB Atlas
- [ ] Set up regular automated backups
- [ ] Monitor database performance and storage
- [ ] Use connection pooling for optimal performance
- [ ] Implement proper error logging

## Useful Commands

```bash
# View database size
db.stats()

# Create index on email field
db.users.createIndex({ email: 1 })

# Count documents
db.users.countDocuments()

# Delete all users (careful!)
db.users.deleteMany({})

# Update a user
db.users.updateOne({ email: "john@example.com" }, { $set: { firstName: "Jonathan" } })
```

## Additional Resources

- [MongoDB Official Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [MongoDB Compass Guide](https://www.mongodb.com/products/compass)

---

For more help or issues, contact the development team or check the project README.
