const { checkCryptPassword } = require('../utils/jsonwebtoken');



function checkToken(req, res) {
    const authorization = req.headers.authorization;

    if(!authorization)
        return res.status(401).json({ message: 'No token provided' })
    const token = authorization.split(' ')[1];
    if(!token)
        return res.status(404).json({ message: 'No token found' });
    const match = checkCryptPassword(token, process.env.SECRET_KEY_TOKEN);
    if(!match)
        return res.status(401).json({
            message: 'Could not verify token',
            token: ''
        });
    
    req.user = match;

    return match;
}

function userAuth(req, res, next) {

    try {
    const match = checkToken(req, res);
    console.log(match)
    if(match === 'TokenExpiredError')
        return res.status(401).json({
            success: false,
            message: 'Token expired. Please refresh.'
        });
    next();
    
    } catch (err) {
        
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}


module.exports = {
    userAuth,
    checkToken,
};