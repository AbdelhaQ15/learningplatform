const choices = require('../models/choice');


const createChoices = async(req, res) => {

    try {
        const { questionId, text, isCorrect } = req.body;
        if(!questionId || !text)
            return res.status(400).json({
                success: false,
                message: 'Fill all required fields',
            });

        if(!mongoose.isValidObjectId(questionId))
            return res.status(400).json({
                success: false,
                message: 'Question ID is incorrect'
            });
        
        const newChoice = await choices.create({
            question: questionId,
            text: text,
            isCorrect: isCorrect
        });
        if(!newChoice)
            return res.status(400).json({
                success: false,
                message: 'Could not save the choice, please try again later'
            });
        res.status(201).json({
            success: true,
            data: newChoice,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

const allChoices = async(req, res) => {

    try {
        const { questionId } = req.params;
        const getQuestionChoices = await choices.find({ question: questionId  })
            .select('-__v')
        if(!getQuestionChoices.length)
            return res.status(404).json({
                success: false,
                message: 'No choice has been found'
            });
        res.status(200).json({
            success: true,
            totalChoices: getQuestionChoices.length,
            data: getQuestionChoices
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}






module.exports = {
    createChoices,
    allChoices
}