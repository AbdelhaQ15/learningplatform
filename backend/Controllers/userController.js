const users = require('../models/users');
const verifyEmail = require('../middleware/emailVerification');
const { emailBodyPass } = require('../utils/emailBodies');
const { createNewToken, checkCryptPassword } = require('../utils/jsonwebtoken');


//Outils
const { hashPassword, comparePassword } = require('../utils/bcrypt');

const registerUser = (req, res) => {
    try {

        const { name, email, password, fullNumber } = req.body;

        if(!name || !email || !password)
            return res.status(409).json({
                success: false,
                message: 'Fill all the required fields'
            });
        
        users.findOne({ email: req.body.email })
            .then(async(user) => {
                if(user)
                    return res.status(409).json({
                        success: false,
                        message: 'Email already exists',
                        error: {
                            code: 'EMAIL_CONFLICT',
                            suggestions: "Please use different email or reset your password"
                        }
                    });

                const hashedPassword = await hashPassword(req.body.password);

                users.create({
                    name: name,
                    email: email,
                    password: hashedPassword,
                    fullNumber: fullNumber
                })
                .then(user => {
                    res.status(201).json({
                        success: true,
                        message: `Congratulations, your account has been successfully created ${user.name}`,
                        request: {
                            type: 'POST',
                            url: 'http://localhost:5000/login'
                        }
                    });
                    })
                .catch(err => {
                    res.status(400).json({
                        success: false, 
                        message: 'Invalid input data. Please check your request.',
                        error: err.message
                    });
                });
        });

    } catch (error) {
        res.status(400).json({
            success: false, 
            message: 'Something went wrong, please try again later',
            error: error.message
        });
    }
}

const loginUser = (req, res) => {
    try {
        if(!req.body.email || !req.body.password)
            return res.status(400).json({
                success: false,
                message: 'Fill all required fields'
            });
        
        users.findOne({ email: req.body.email })
            .then(async user => {
                if(!user)
                    return res.status(409).json({
                        success: false,
                        message: 'Incorrect email'
                    });
                const match = await comparePassword(req.body.password,user.password);
                if(!match)
                    return res.status(401).json({
                        success: false,
                        message: 'Incorrect password'
                    });

                
                const token = createNewToken(user._id, process.env.SECRET_KEY_TOKEN, '15m');
                const refreshtoken = createNewToken(user._id, process.env.REFRESH_KEY_TOKEN, '7d');

                
                
                res.cookie(
                    'refreshtoken',
                    refreshtoken,
                    {
                        httpOnly: true,
                        path: '/refresh_token'
                    }
                );

                res.status(200).json({
                    success: true,
                    message: `You successfully logged in ${user.name}`,
                    accesstoken: token,
                    request: {
                        type: 'POST',
                        url: `http://localhost:5000/users/${user._id}`
                    }
                })
            })
        
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
    }
}

const forgotPassword = (req, res) => {
    if(!req.body.email)
        return res.status(400).json({
            success: false,
            message: 'Fill the required email section'
        });
    
    users.findOne({ email: req.body.email })
        .then(user => {
            if(!user)
                return res.status(404).json({
                    success: false,
                    message: 'The user does not exist, please register'
                })
            const token = createNewToken(user.id, process.env.FORGET_PASSWORD_TOKEN, '1d' );

            res.cookie(
                'passwordreset',
                token,
                {
                    httpOnly: true,
                    path: `/user/${token}`
                }
            )

            verifyEmail(token, user.email, emailBodyPass(token));
            
            return res.status(200).json({
                success: true,
                message: 'Please check the emails for instructions to reset your password.'
            });

        }).catch(err => {
            return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
        })
}

const resetPassword = async(req, res) => {
    const token = req.cookies.passwordreset;
    if(!token)
        return res.status(401).json({
            success: false,
            message: 'Link is expired, Please try again later'
        })

    if(!req.body.password)
        return res.status(400).json({
            success: false,
            message: 'Please fill the required field'
        });
    
    const match = checkCryptPassword(token, process.env.FORGET_PASSWORD_TOKEN);
    if(!match)
        return res.status(401).json({
            success: false,
            message: 'unauthorized User, Please try again later'
        });
    const hashedPassword = await hashPassword(req.body.password);
    
    users.findOneAndUpdate(match._id,{
        password: hashedPassword,
    }).then(user => {
        return res.status(201).json({
            success: true,
            message: `Password reset successfully ${user.name}`,
            request: {
                type: 'POST',
                url: 'http://localhost:5000/login'
            }
        })
    }).catch((err) => {
        return res.status(500).json({
            success: false,
            message: '500 Internal Server Error'
        });
        
    })

}

module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword
}