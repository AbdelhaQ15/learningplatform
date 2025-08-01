const express = require('express');
const router = express.Router();



//Controller
const tokenController = require('../Controllers/tokenController');



router.post('/', tokenController.refreshtoken);



module.exports = router;