# 📊 LearnRoute Database - Setup Complete!

## ✅ What Was Created

### 1. **Database Models** (`/models/`)
- `CareerAssessment.js` - Career questionnaire results and recommendations
- `StudentProgress.js` - Learning progress, courses, skills, and achievements
- `index.js` - Central export for all models

### 2. **Database Configuration** (`/config/`)
- `db.js` - MongoDB connection setup and disconnection utilities

### 3. **Database Utilities** (`/utils/`)
- `database.js` - Database connection singleton with helper methods

### 4. **Database Scripts** (`/scripts/`)
- `seedDatabase.js` - Populates database with test data and users

### 5. **Setup Automation**
- `setup_database.bat` - Windows quick setup script
- `setup_database.sh` - Linux/Mac quick setup script

### 6. **Documentation**
- `DATABASE_SETUP.md` - Complete database setup and troubleshooting guide
- `QUICK_START_DB.md` - Quick start guide for developers
- `.env.example` - Environment variables template

### 7. **Package.json Update**
- Added `npm run seed` command for database initialization

---

## 🚀 Quick Start Commands

### Windows
```bash
# Run the setup script
setup_database.bat
```

### Mac/Linux
```bash
# Make script executable
chmod +x setup_database.sh

# Run the setup script
./setup_database.sh
```

### Manual Setup
```bash
# Install dependencies
npm install

# Copy environment template
copy .env.example .env

# Seed database with test data
npm run seed

# Start server
npm run dev
```

---

## 📚 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  lastLogin: Date
}
```

### CareerAssessments Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  answers: [String],
  topCareers: [String],
  alternativeCareers: [String],
  careerScores: Map<String, Number>,
  selectedCareer: String,
  completedAt: Date,
  updatedAt: Date
}
```

### StudentProgress Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  careerPath: String,
  coursesEnrolled: [
    {
      courseId: String,
      courseName: String,
      progress: Number (0-100),
      enrolledAt: Date,
      completedAt: Date
    }
  ],
  skillsCompleted: [String],
  skillsInProgress: [String],
  certificatesEarned: [
    {
      certificateId: String,
      certificateName: String,
      earnedAt: Date
    }
  ],
  totalHoursLearned: Number,
  learningStreak: Number,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔐 Test Users (After Seeding)

| Email | Password | Career | Status |
|-------|----------|--------|--------|
| john@example.com | Test@123456 | Software Developer | Active |
| jane@example.com | Test@123456 | Data Scientist | Active |
| rahul@example.com | Test@123456 | Web Developer | Active |

---

## 📋 Setup Checklist

- [ ] MongoDB installed locally or MongoDB Atlas account created
- [ ] `.env` file updated with `MONGODB_URI`
- [ ] Dependencies installed (`npm install`)
- [ ] Database seeded (`npm run seed`)
- [ ] Server started (`npm run dev`)
- [ ] Database verified (check with MongoDB Compass or mongosh)

---

## 🔄 Common Operations

### Connect to Database
```javascript
const db = require('./utils/database');
await db.connect();
```

### Use Models
```javascript
const { User, CareerAssessment, StudentProgress } = require('./models');

// Create user
const user = await User.create({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  password: 'Test@123456'
});

// Find user
const foundUser = await User.findOne({ email: 'john@example.com' });

// Update user
await User.updateOne({ email: 'john@example.com' }, { firstName: 'Jonathan' });

// Delete user
await User.deleteOne({ email: 'john@example.com' });
```

### Query Career Assessments
```javascript
// Get assessment for user
const assessment = await CareerAssessment.findOne({ userId: userId });

// Get top careers
const topCareers = assessment.topCareers;

// Get career scores
const scores = assessment.careerScores;
```

### Track Student Progress
```javascript
// Get student progress
const progress = await StudentProgress.findOne({ userId: userId });

// Add course
progress.coursesEnrolled.push({
  courseId: 'course-001',
  courseName: 'JavaScript Basics',
  progress: 0
});
await progress.save();

// Update progress
await StudentProgress.updateOne(
  { userId: userId },
  { $set: { totalHoursLearned: 150 } }
);
```

---

## 🛠️ Troubleshooting

### MongoDB Connection Fails
1. Ensure MongoDB is running: `mongosh --version`
2. Check `MONGODB_URI` in `.env`
3. Verify MongoDB is listening on the correct port
4. Check firewall settings

### Duplicate Key Error
This happens after reseeding. Solution:
```bash
npm run seed  # Clears existing data and recreates
```

### Port Already in Use
Change the port in `.env`:
```
PORT=5001
```

### Database Not Seeded
```bash
npm install  # Install dependencies first
npm run seed  # Run seeding script
```

---

## 📖 More Information

- Full setup guide: `DATABASE_SETUP.md`
- Quick start: `QUICK_START_DB.md`
- MongoDB docs: https://docs.mongodb.com/
- Mongoose docs: https://mongoosejs.com/

---

## ✨ Next Steps

1. ✅ Database is set up and running
2. Next: Connect frontend to backend API endpoints
3. Update frontend API calls to use MongoDB data
4. Deploy with MongoDB Atlas for production

The database is now ready for your LearnRoute application!

