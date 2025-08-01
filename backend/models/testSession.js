const mongoose = require('mongoose');

const testSessionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Users',
        },
        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Quizzes',
        },
        score: {
            type: Number,
        },
        completed: {
            type: Boolean,
            default: false,
        },
        startTime: {
            type: String,
        },
        endTime: {
            type: String,
        }
    }
)

const testSession = mongoose.model('Testsessions', testSessionSchema);

module.exports = testSession;