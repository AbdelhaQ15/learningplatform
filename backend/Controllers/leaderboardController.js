const leaderBoard = require('../models/leaderBoard');


const viewLeaderBoard = async(req, res) => {

    try {
        const { quizId } = req.params;
        const allLeaderBoard = await leaderBoard.find({ quiz: quizId })
        .populate('user', 'name')
        .populate('quiz', 'title timelimit')
        .limit(10)
        .sort({ highestScore: -1 })
        .select('-__v')
        
        if(!allLeaderBoard.length)
            return res.status(200).json({
                success: true,
                message: 'No user has played yet'
            });

        res.status(200).json({
            success: true,
            data: allLeaderBoard
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

module.exports = {
    viewLeaderBoard,
}
