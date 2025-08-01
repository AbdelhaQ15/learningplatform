const express = require('express');
const router = express.Router();
const { userAuth } = require('../middleware/Auth');


//Controller
const leaderboardController = require('../Controllers/leaderboardController');



router.get('/quiz/:quizId',userAuth, leaderboardController.viewLeaderBoard);


module.exports = router;