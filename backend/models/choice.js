const mongoose = require('mongoose');

const choiceSchema = new mongoose.Schema(
    {
        question: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Questions'
        },
        text: {
            type: String,
            required: true,
            max: 30
        },
        isCorrect: {
            type: Boolean,
            default: false,
        }
    }
)

const choice = mongoose.model('Choices', choiceSchema);

module.exports = choice;