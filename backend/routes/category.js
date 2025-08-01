const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const { userAuth } = require('../middleware/Auth');

//Controller
const categoryController = require('../Controllers/categoryController');


router.post('/',adminAuth ,categoryController.createCategory);
router.get('/', userAuth, categoryController.allCategories);
router.get('/:categoryId',userAuth, categoryController.quizzesByCategory);


module.exports = router;