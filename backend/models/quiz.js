const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            unique: true
        },
        description: {
            type: String,
            min: 30,
            max: 100,
            required: true,
        },
        difficulty: {
            type: String,
            enum: ['easy', 'medium', 'hard'],
            default: 'easy',
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'category',
        },
        timelimit: {
            type: Number,
            min: 10,
            max: 60,
            required: true,
        },

    },
    { timestamps: true }
)

const quiz = mongoose.model('Quizzes', quizSchema);

module.exports = quiz;