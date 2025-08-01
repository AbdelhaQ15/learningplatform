const userAnswers = require('../models/userAsnwer');
const mongoose = require('mongoose');



const insertAnswers = async(req, res) => {

    try {
        const { testSession, question, selectedChoice } = req.body;

        if(!mongoose.isValidObjectId(testSession)) 
            return res.status(400).json({
                success: false,
                message: 'Session ID is incorrect'
            });
        if(!mongoose.isValidObjectId(question)) 
            return res.status(400).json({
                success: false,
                message: 'Question ID is incorrect'
            });
        if(!mongoose.isValidObjectId(selectedChoice)) 
            return res.status(400).json({
                success: false,
                message: 'Choice ID is incorrect'
            });

        const newAnswer = await userAnswers.create({
            testSession: testSession,
            question: question,
            selectedChoice: selectedChoice
        });
        res.status(201).json({
            success: true,
            data: newAnswer,
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}


const getAnswers = async(req, res) => {

    try {
        const { sessionId } = req.params;
        
        const allAnswers = await userAnswers.find({ testSession: sessionId })
        .populate('question', 'questiontext explanation')
        .populate('selectedChoice', 'text isCorrect')

        if(!allAnswers.length)
            return res.status(400).json({
                success: false,
                message: 'No user Answeres were found'
            });
      
        res.status(200).json({
            success: true,
            data: allAnswers
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}

module.exports = {
    insertAnswers,
    getAnswers,
}