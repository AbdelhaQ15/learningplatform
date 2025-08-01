const categories = require('../models/category');
const quizzes = require('../models/quiz');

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


const createCategory = async(req, res) => {

    try {
        const { name, description } = req.body;
    if(!name || !description)
        return res.status(400).json({
            success: false,
            message: 'Fill the required fields'
        });
        
    const newCategory = await categories.create({
        name: name,
        description: description,
    });
    if(!newCategory)
        return res.status(400).json({
            success: false,
            message: 'Could not save category, please try again later'
        });
    res.status(201).json({
        success: true,
        message: 'Category been successfully created',
        data: {
            name: newCategory.name,
            description: newCategory.description,
        },
        request: {
            type: 'GET',
            url: `http://localhost:5000/quiz/category/${newCategory._id}`
        }
    });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

const allCategories = async(req, res) => {

    try {
        const getAllCat = await categories.find()
            .select('-__v')
        if(!getAllCat.length)
            return res.status(404).json({
                success: false,
                message: 'No category found',
            });
        res.status(200).json({
            success: true,
            data: getAllCat,
            request: {
                type: 'GET',
                url: `http://localhost:5000/quiz/category/`
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}

module.exports = {
    quizzesByCategory,
    createCategory,
    allCategories,
}