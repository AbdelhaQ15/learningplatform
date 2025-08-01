const sessions = require('../models/testSession');
const userAnswers = require('../models/userAsnwer')
const questions = require('../models/question')
const choices = require('../models/choice')
const leaderBoard = require('../models/leaderBoard');



const createSession = async(req, res) => {

    try {
        const { id } = req.user;
        const { quizId } = req.params;
        const now = new Date();
        
        const newSession = await sessions.create({  
            user: id,
            quiz: quizId,
            startTime: now,
        });
        if(!newSession)
            return res.status(400).json({
                success: false,
                message: 'Could not save the Quiz values for start'
            });
        res.status(201).json({
            success: true,
            message: 'Quiz session just begin',
            data: newSession,
        });
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}


const submitQuiz = async(req, res) => {

    try {
        
        const { sessionId } = req.params;
        const { id } = await req.user;

        const session = await sessions.findOne({ _id: sessionId });
        if(!session)
            return res.status(400).json({
                success: false,
                message: 'Session does not exist'
            });

        
        const allQuizQuestions = await questions.find({ quiz: session.quiz });
        if(!allQuizQuestions.length)
            return res.status(400).json({
                success: false,
                message: 'No quiz question were found'
            });


        const questionId = allQuizQuestions.map(question => question._id.toString());
        const answers = await userAnswers.find({ 
            testSession: sessionId,
            question: {$in: questionId }
        });
        if(!answers.length)
            return res.status(400).json({
                success: false,
                message: 'No answer found'
            });
        
        const choiceId = answers.map(answer => answer.selectedChoice.toString());
        const choice = await choices.find({ _id: {$in: choiceId } });
     
        if(!choice.length)
            return res.status(400).json({
                success: false,
                message: 'No choice were found'
            });
        
        let finalScore = 0;
        choice.forEach(choice => {
            if(choice.isCorrect === true)
                finalScore += 1;
        });

        const submitAnswers = await sessions.findByIdAndUpdate(sessionId, {
            score: finalScore,
            completed: true,
            endTime: new Date(),
        });

        if(!submitAnswers)
            return res.status(400).json({
                success: false,
                message: 'Could not calculate score and time'
            })

        const quizPlayed = await leaderBoard.findOne({
            user: id,
            quiz: session.quiz
        });        
        
        let createLeaderBoard;
        if(!quizPlayed) {
            createLeaderBoard = await leaderBoard.create({
                user: id,
                quiz: session.quiz,
                highestScore: finalScore,
                attempts: 1,
            });
        }else {
            let score = 0;
            if(quizPlayed.highestScore > finalScore)
                score += quizPlayed.highestScore;
            else
                score += finalScore
            createLeaderBoard = await leaderBoard.findByIdAndUpdate(
                quizPlayed.id,
                {
                highestScore: score,
                attempts: quizPlayed.attempts +1,
            });
        }

        res.status(201).json({
            success: true,
            message: 'You submitted the answers successfully',
            data: {
                session: submitAnswers,
                leaderBoard: createLeaderBoard,
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}


module.exports = {
    createSession,
    submitQuiz,
}