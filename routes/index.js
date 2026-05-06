var express = require('express');
var router = express.Router();

// get the local JSON file
var data = require('../data/data.json');

router.get('/', function (req, res, next) {
    // pick a random number based on the length of the array
    var randomIndex = Math.floor(Math.random() * data.length);

    // use that random number to pick one item from the JSON file
    var randomItem = data[randomIndex];

    // send that random item into index.hbs
    res.render('index', {
        item: randomItem
    });
});

module.exports = router;