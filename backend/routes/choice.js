const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const { userAuth } = require('../middleware/Auth');


//Controller
const choiceController = require('../Controllers/choiceController');



router.post('/', adminAuth,choiceController.createChoices);
router.get('/:questionId',userAuth, choiceController.allChoices);


module.exports = router;