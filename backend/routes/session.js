const express = require('express');
const router = express.Router();
const { userAuth } = require('../middleware/Auth')



//Controller
const sessionController = require('../Controllers/sessionController');


router.post('/start/:quizId', userAuth,sessionController.createSession);
router.post('/submit/:sessionId',userAuth, sessionController.submitQuiz);





module.exports = router;