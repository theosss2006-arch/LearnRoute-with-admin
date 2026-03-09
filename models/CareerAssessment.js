const mongoose = require('mongoose');

const careerAssessmentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Please provide a user ID']
    },
    answers: {
        type: [String],
        required: [true, 'Please provide assessment answers'],
        default: []
    },
    topCareers: {
        type: [String],
        required: [true, 'Please provide top career recommendations'],
        default: []
    },
    alternativeCareers: {
        type: [String],
        default: []
    },
    careerScores: {
        type: Map,
        of: Number,
        default: new Map()
    },
    selectedCareer: {
        type: String,
        default: null
    },
    selectedCareers: {
        type: [String],
        default: []
    },
    completedAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
careerAssessmentSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('CareerAssessment', careerAssessmentSchema);
