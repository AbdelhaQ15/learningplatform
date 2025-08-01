const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
    {
        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'quizzes'
        },
        questiontext: {
            type: String,
            required: true,
        },
        explanation: {
            type: String,
            required: true,
        },
        points: {
            type: Number,
            required: true,
        },
    },
    { timestamps: true }
)

const question = mongoose.model('Questions', questionSchema);

module.exports = question;