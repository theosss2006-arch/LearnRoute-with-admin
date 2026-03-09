const mongoose = require('mongoose');

const studentProgressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Please provide a user ID']
    },
    careerPath: {
        type: String,
        default: null
    },
    coursesEnrolled: [{
        courseId: String,
        courseName: String,
        enrolledAt: {
            type: Date,
            default: Date.now
        },
        completedAt: Date,
        progress: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        }
    }],
    skillsCompleted: {
        type: [String],
        default: []
    },
    skillsInProgress: {
        type: [String],
        default: []
    },
    certificatesEarned: [{
        certificateId: String,
        certificateName: String,
        earnedAt: {
            type: Date,
            default: Date.now
        }
    }],
    totalHoursLearned: {
        type: Number,
        default: 0
    },
    learningStreak: {
        type: Number,
        default: 0
    },
    lastActivityAt: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
studentProgressSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('StudentProgress', studentProgressSchema);
