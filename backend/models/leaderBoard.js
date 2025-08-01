const mongoose = require('mongoose');

const leaderBoardSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Users'
        },
        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Quizzes',
        },
        highestScore: {
            type: Number,
            required: true,
            default: 0,
        },
        attempts: {
            type: Number,
            required: true,
            default: 0,
        }
    },
    { timestamps: true }
)

const leaderBoard = mongoose.model('leaderBoard', leaderBoardSchema);

module.exports = leaderBoard;