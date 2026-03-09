# LearnRoute Database Quick Start

## 🚀 Quick Setup (5 minutes)

### 1. Install MongoDB Locally (Windows)

```bash
# Download and install from: https://www.mongodb.com/try/download/community
# Run the installer and follow the steps
# MongoDB will start automatically as a service
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create and Seed Database

```bash
# This will create the database and populate with test data
npm run seed
```

### 4. Start the Server

```bash
# Development mode with auto-reload
npm run dev

# OR production mode
npm start
```

✅ You should see:
```
✅ MongoDB Connected: localhost
📦 Database: learnroute
🚀 Server running on http://localhost:5000
```

---

## 💾 Database Collections

| Collection | Purpose |
|-----------|---------|
| `users` | Student accounts and authentication |
| `careerassessments` | Career questionnaire results |
| `studentprogresses` | Learning progress and achievements |

---

## 🔐 Test Credentials

```
Email: john@example.com
Password: Test@123456
Career: Software Developer
```

Or use jane@example.com and rahul@example.com with the same password.

---

## 📊 Verify Database Setup

### Using MongoDB Compass (GUI)
1. Download: https://www.mongodb.com/products/compass
2. Connect to: mongodb://localhost:27017
3. Explore the `learnroute` database

### Using Command Line
```bash
mongosh
use learnroute
show collections
db.users.find()
```

---

## ⚠️ Troubleshooting

**MongoDB not running?**
```bash
# Windows: Check Services → look for MongoDB
# Mac: brew services list
# Linux: sudo systemctl status mongodb
```

**Connection error?**
- Ensure MongoDB is installed and running
- Check MONGODB_URI in .env file
- Try: mongosh (to connect directly)

**Reset database?**
```bash
npm run seed  # This clears and recreates everything
```

---

## 📚 Full Documentation

See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for complete setup guide, troubleshooting, and advanced configuration.

---

## Next Steps

1. ✅ Database is ready
2. Next: Configure the frontend to use the backend API
3. Update API endpoints in career-guidance.js and script.js to call MongoDB endpoints
4. Deploy to production with MongoDB Atlas

For help, see DATABASE_SETUP.md or check the server logs.
