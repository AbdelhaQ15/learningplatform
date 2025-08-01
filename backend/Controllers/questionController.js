const questions = require('../models/question');
const quiz = require('../models/question');
const mongoose = require('mongoose');


const createQuestion = async(req, res) => {

    try {
        const { quizId, questiontext, explanation, points } = req.body;
        if(!quizId || !questiontext || !explanation || !points)
            return res.status(400).json({
                success: false,
                message: 'Fill all required fields',
            });

        if(!mongoose.isValidObjectId(quizId)) 
            return res.status(400).json({
                success: false,
                message: 'Quiz ID is incorrect'
            });

        const newQuestion = await questions.create({
            quiz: quizId,
            questiontext: questiontext,
            explanation: explanation,
            points: points
        })
        if(!newQuestion)
            return res.status(400).json({
                success: false,
                message: 'Could not save question, please try again later',
            });
        res.status(201).json({
            success: true,
            message: 'Question has been successfully saved',
            data: newQuestion
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}


const getAllQuizQuestions = async(req, res) => {

    try {
        const { quizId } = req.params;
        const allQuizQuestions = await questions.find({ quiz: quizId })
        .select('-__v')
        if(!allQuizQuestions.length)
            return res.status(404).json({
                success: false,
                message: 'No questions found'
            });
        res.status(200).json({
            success: true,
            numberQuestions: allQuizQuestions.length,
            data: allQuizQuestions,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

const updateQuestion = async(req, res) => {

    try {
        const { id } = req.params;
        const { quizId, questiontext, explanation, points } = req.body;
        if(!quizId || !questiontext || !explanation || !points )
            return res.status(400).json({
                success: false,
                message: 'Fill all the required fields before submitting'
            });

        if(!mongoose.isValidObjectId(quizId)) 
            return res.status(400).json({
                success: false,
                message: 'Category ID is incorrect'
            });
        
        const updateQuestion = await questions.findByIdAndUpdate(id, {
            quiz: quiz,
            questiontext: questiontext,
            explanation: explanation,
            points: points,
        });
        if(!updateQuestion)
            return res.status(400).json({
                success: false,
                message: 'Could not update question, please try again later',
            });
        res.status(201).json({
            success: true,
            message: 'Question been successfully updated',
            data: updateQuestion,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

const deleteQuestion = async(req, res) => {

    try {
        const { id } = req.params;
        const deleteQuestion = await questions.findByIdAndDelete(id);
        if(!deleteQuestion)
            return res.status(400).json({
                success: false, 
                message: 'Could not delete question, please try again later',
            });
        res.status(201).json({
            success: true,
            message: 'Question been successfully deleted'
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}


module.exports = {
    createQuestion,
    getAllQuizQuestions,
    updateQuestion,
    deleteQuestion,
    
}