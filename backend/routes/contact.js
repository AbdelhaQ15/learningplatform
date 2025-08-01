const express = require('express');
const router = express.Router();




//Controllers
const contactController = require('../Controllers/contactController');


router.post('/', contactController.contactForm);



module.exports = router;