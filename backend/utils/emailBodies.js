const emailBodyVerify = (token) => `
    <div class="email-container">
    <div class="header">
    </div>
    <div class="content" style="width: 50%;">
        <p>Hello,</p>
        <p>Thank you for registering with us. Please click the button below to verify your email address:</p>

            <a href="http://localhost:5000/${token}"><button
                style="padding: 1rem 1rem">Verify Email Address</button></a>
                
        <p>If you didn't create an account, you can safely ignore this email.</p>
    </div>
    <div class="footer">
        <p>© 2023 Your Company Name. All rights reserved.</p>
        <p>If you're having trouble with the button, copy and paste this link into your browser:<br>
        {{verificationLink}}</p>
        </div>
    </div>
`;
const emailBodyPass = (token) => `
    <p>click the button to reset password</p>
    <a href="http://localhost:5000/user/${token}">
        <button style="padding: 1rem 1rem">Reset Password</button>
    </a>
    `;


module.exports = { emailBodyPass, emailBodyVerify }