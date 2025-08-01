const nodeMailer = require('nodemailer');


async function verifyEmail(token,email,html) {

    const transporter = await nodeMailer.createTransport({
        host: 'smtp.gmail.com',
        service: 'gmail',
        port: 465,
        secure: true,
        auth: {
            user: 'louishunter070@gmail.com',
            pass: process.env.EMAIL_PASSWORD
        }
    });

    transporter.verify(async(error) => {
        if(!error) {
            const sendVerification = await transporter.sendMail({
                from: '<lifelive088@gmail.com>',
                to: email,
                subject: 'Verify Your Email to Get Started!',
                html: html,
            });
        }
        else {
            console.error('SMTP Failed');
        }
    });

    

}

module.exports = verifyEmail;