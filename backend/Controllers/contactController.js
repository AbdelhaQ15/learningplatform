const contacts = require('../models/contact');


const contactForm = (req, res) => {
    try {
        
        const { name, email, fullNumber, message } = req.body;

        if(!name || !email || !fullNumber || !message)
            return res.status(409).json({
                success: false,
                message: 'Fill all the required fields'
            });
        
        contacts.create({
            name: name,
            email: email,
            fullNumber: fullNumber,
            message: message
        })
        .then(contact => {
            res.status(201).json({
                success: true,
                message: `Dear ${contact.name}, Thank you for writing to us. We got your request and within 2 business days, we will get in touch.`,
                request: {
                    type: 'POST',
                    url: 'http://localhost:5000/contact'
                }
            })
        })
        .catch(() => {
            res.status(400).json({
                success: false,
                message: 'Something went wrong please try again later'
            });
        })

    } catch (err) {
        res.status(400).json({
            success: false,
            message: 'Something went wrong please try again later'
        });
    }
}

module.exports = {
    contactForm
}