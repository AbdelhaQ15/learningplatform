const { verify,sign } = require('jsonwebtoken');


const refreshtoken = async(req, res) => {
    try {
        
        const token = req.cookies.refreshtoken;
        if(!token)
            return res.status(401).json({
                success: false,
                message: 'No token be provided'
            });

        const match = await verify(token, process.env.REFRESH_KEY_TOKEN);
        if(!match)
            return res.status(401).json({
                success: false,
                message: 'Token has expired'
            })

        const accesstoken = sign(
            { id:  match.id},
            process.env.SECRET_KEY_TOKEN,
            { expiresIn: '15m' }
        );
        res.status(200).json({
            success: true,
            message: 'token been generated',
            token: accesstoken
        });

    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ 
                message: 'Token expired. Please refresh.'
            });
        }
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

module.exports = {
    refreshtoken,
}