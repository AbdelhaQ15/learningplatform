const { checkToken } = require('./Auth');
const users = require('../models/users');

async function adminAuth(req, res, next) {

    try {
        const match = await checkToken(req, res);
        const checkAdmin = await users.findOne({ _id: match.id });
        console.log(checkAdmin)
        if(checkAdmin.role === 'admin') 
            next();
        else if(!checkAdmin)
            return res.status(404).json({
                success: false,
                message: 'You '
        })
        else
            return res.status(401).json({
                success: false,
                message: 'Not authorized by the user'
            });


    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token expired. Please refresh.' });
        }
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }

}


module.exports = {
    adminAuth,
}