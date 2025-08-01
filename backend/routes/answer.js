const express = require('express');
const router = express.Router();
const { userAuth } = require('../middleware/Auth');

//Controller
const answerController = require('../Controllers/answerController');


router.post('/', userAuth, answerController.insertAnswers);
router.get('/:sessionId',userAuth ,answerController.getAnswers);

module.exports = router;