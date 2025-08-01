const { verify, sign } = require('jsonwebtoken');


function createNewToken(userId, token, ExpireTime) {
    return sign(
        { id: userId },
        token,
        { expiresIn: ExpireTime }
    )

}


function checkCryptPassword(envKey, token) {
    
    try {
        const match = verify(envKey, token);
        return match
    } catch (err) {
        return  'TokenExpiredError'
        }
    
    
}

module.exports = { 
    checkCryptPassword,
    createNewToken
};