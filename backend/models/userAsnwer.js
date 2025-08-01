const mongoose = require('mongoose');
const testSession = require('./testSession');

const userAnswerSchema = new mongoose.Schema(
    {
        testSession: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Testsessions',
        },
        question: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Questions',
        },
        selectedChoice: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Choices'
        },
        isCorrect: {
            type: Boolean,
            default: false,
        },
    }
)

const userAnswer = mongoose.model('Useranswers', userAnswerSchema);7

module.exports = userAnswer;