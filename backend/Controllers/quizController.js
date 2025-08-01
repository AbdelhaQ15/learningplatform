const quizzes = require('../models/quiz');
const categories = require('../models/category');
const questions = require('../models/question');
const mongoose = require('mongoose');


const quizzesByCategory = async(req, res) => {

    const { categoryId } = req.params;
    const getQuizzes = await quizzes.find({ category: categoryId })
    .select('-__v')
    if(!getQuizzes.length)
        return res.status(404).json({
            success: false,
            message: 'No quiz found'
        });
    
    res.status(200).json({
        success: true,
        data: getQuizzes,
        request: {
            type: 'POST',
            url: `http://localhost:5000/quiz/`
        }
    });

}

const singleQuiz = async(req, res) => {

    const { id } = req.params;
    const getQuiz = await quizzes.findById(id);
    if(!getQuiz)
        return res.status(404).json({
            success: false,
            message: 'Quiz not found'
        });
    const category = await categories.findById(getQuiz.category);
    if(!category)
        return res.status(404).json({
            success: false,
            message: 'No category found'
        });
    res.status(200).json({
        success: true,
        data: getQuiz
    });
}

const createQuiz = async(req, res) => {

    

    try {
        const { title, description, difficulty, categoryId, timelimit } = req.body;

        if(!title || !description || !difficulty || !categoryId || !timelimit)
            return res.status(400).json({
                success: false,
                message: 'Fill the required fields'
            });

        if(!mongoose.isValidObjectId(categoryId)) 
            return res.status(400).json({
                success: false,
                message: 'Category ID is incorrect'
            });

        const newQuiz = await quizzes.create({
            title: title,
            description: description,
            category: categoryId,
            timelimit: timelimit,
        })
        if(!newQuiz)
            return res.status(404).json({
                success: false,
                message: 'Could not save the quiz'
            });
        res.status(201).json({
            success: true,
            message: 'The quiz been created successfully',
            data: {
                title: newQuiz.title,
                description: newQuiz.description,
                category: newQuiz.category,
                timelimit: newQuiz.timelimit,
                createdAt: newQuiz.createdAt,
            },
            request: {
                type: 'POST',
                url: `http://localhost:5000/quiz/${newQuiz._id}`
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}

const updateQuiz = async(req, res) => {

    try {
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id))
            return res.status(400).json({
                success: false,
                message: 'Quiz ID is incorrect'
            });

        const { title, description, difficulty, categoryId, timelimit } = req.body;

        if(!title || !description || !categoryId || !timelimit)
            return res.status(400).json({
                success: false,
                message: 'Fill all required fields before submitting'
            });
        
        if(!mongoose.isValidObjectId(categoryId)) 
            return res.status(400).json({
                success: false,
                message: 'Category ID is incorrect'
            });
        
            
        const updateQuiz = await quizzes.findByIdAndUpdate(id,{
            title: title,
            description: description,
            difficulty: difficulty,
            category: category,
            timelimit: timelimit,
        });
        if(!updateQuiz)
            return res.status(400).json({
                success: false, 
                message: 'Could not complete the update, please try again later',
            });
        res.status(201).json({
            success: true,
            message: 'Quiz been successfully updated',
            data: updateQuiz,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

const deleteQuiz = async(req, res) => {

    try {
        const { id } = req.params;
        const deleteQuiz = await quizzes.findByIdAndDelete(id);
        if(!deleteQuiz)
            return res.status(400).json({
                success: false,
                message: 'Could not delete the quiz, please try again later',
            });
        res.status(201).json({
            success: true,
            message: 'Quiz been successfully deleted',
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}



module.exports = {
    quizzesByCategory,
    singleQuiz,
    createQuiz,
    updateQuiz,
    deleteQuiz,
}