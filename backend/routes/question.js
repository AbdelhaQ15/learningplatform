const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const { userAuth } = require('../middleware/Auth');

//Controller
const questionController = require('../Controllers/questionController');


router.post('/',adminAuth, questionController.createQuestion);
router.get('/:quizId',userAuth, questionController.getAllQuizQuestions);
router.put('/:id',adminAuth, questionController.updateQuestion);
router.delete('/:id',adminAuth, questionController.deleteQuestion);


module.exports = router;