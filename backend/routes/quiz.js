const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const { userAuth } = require('../middleware/Auth');

//Controller
const quizController = require('../Controllers/quizController');



router.get('/:id',userAuth, quizController.singleQuiz);
router.post('/',adminAuth, quizController.createQuiz);
router.put('/:id',adminAuth, quizController.updateQuiz);
router.delete('/:id',adminAuth, quizController.deleteQuiz);




module.exports = router;