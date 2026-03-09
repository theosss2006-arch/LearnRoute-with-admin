const mongoose = require('mongoose');
require('dotenv').config();
const bcrypt = require('bcryptjs');
const User = require('../User');
const CareerAssessment = require('../models/CareerAssessment');
const StudentProgress = require('../models/StudentProgress');

const { connectDB, disconnectDB } = require('../config/db');

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        await User.deleteMany({});
        await CareerAssessment.deleteMany({});
        await StudentProgress.deleteMany({});
        console.log('✅ Cleared existing data');

        // Create test users
        const testUsers = [
            {
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@example.com',
                password: 'Test@123456'
            },
            {
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane@example.com',
                password: 'Test@123456'
            },
            {
                firstName: 'Rahul',
                lastName: 'Kumar',
                email: 'rahul@example.com',
                password: 'Test@123456'
            }
        ];

        const createdUsers = await User.create(testUsers);
        console.log(`✅ Created ${createdUsers.length} test users`);

        // Create career assessments for users
        const assessments = createdUsers.map((user, index) => ({
            userId: user._id,
            answers: ['logical-thinking', 'problem-solving', 'analytical', 'coding'],
            topCareers: ['software-developer', 'data-scientist', 'ai-ml-engineer'],
            alternativeCareers: ['web-developer', 'cybersecurity'],
            careerScores: {
                'software-developer': 95,
                'data-scientist': 88,
                'ai-ml-engineer': 85,
                'web-developer': 78
            },
            selectedCareer: index === 0 ? 'software-developer' : index === 1 ? 'data-scientist' : 'web-developer'
        }));

        const createdAssessments = await CareerAssessment.create(assessments);
        console.log(`✅ Created ${createdAssessments.length} career assessments`);

        // Create student progress for users
        const progressRecords = createdUsers.map((user, index) => ({
            userId: user._id,
            careerPath: index === 0 ? 'software-developer' : index === 1 ? 'data-scientist' : 'web-developer',
            coursesEnrolled: [
                {
                    courseId: 'course-001',
                    courseName: 'Introduction to Programming',
                    progress: 75
                },
                {
                    courseId: 'course-002',
                    courseName: 'Data Structures & Algorithms',
                    progress: 50
                }
            ],
            skillsCompleted: ['Basic JavaScript', 'HTML & CSS'],
            skillsInProgress: ['React.js', 'Node.js'],
            totalHoursLearned: 120,
            learningStreak: 15
        }));

        const createdProgress = await StudentProgress.create(progressRecords);
        console.log(`✅ Created ${createdProgress.length} student progress records`);

        console.log('\n📊 Database seeding completed successfully!');
        console.log(`
Total Records Created:
- Users: ${createdUsers.length}
- Career Assessments: ${createdAssessments.length}
- Student Progress: ${createdProgress.length}

Test Users:
${testUsers.map(u => `  - ${u.email} (Password: ${u.password})`).join('\n')}
        `);

        await disconnectDB();
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        await disconnectDB();
        process.exit(1);
    }
};

// Run the seeding function
seedDatabase();
