var express = require('express');
var router = express.Router();

var data = require('../data/data.json');

router.get('/', function (req, res, next) {

    // Pick random answer
    var randomItem = data[Math.floor(Math.random() * data.length)];

    // Send answer to index.hbs
    res.render('index', {
        answer: randomItem
    });

});

module.exports = router;