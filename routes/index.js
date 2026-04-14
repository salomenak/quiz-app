const express = require('express');
const router = express.Router();

const questions = [
    {
        id: 1,
        text: "რა არის საქართველოს დედაქალაქი?",
        options: ["ბათუმი", "ქუთაისი", "თბილისი", "რუსთავი"],
        correctAnswerIndex: 2 // 'თბილისი' არის ინდექსზე 2
    },
    {
        id: 2,
        text: "Where in the United States is coffee grown?",
        options: ['ohio','hawaii','new york'],
        correctAnswerIndex: 1
    },
    {
        id: 3,
        text: "Grenada is part of which continent?",
        options: ['africa','asia','europe','north america'],
        correctAnswerIndex: 3

    }

];
/* GET home page. */
router.get('/', function(req, res, next) {
    res.render('index', { title: 'quiz app' , questions: questions });
});

router.post('/submit', function(req, res, next) {
    let score = 0;
    questions.forEach((question,index) => {
        const userAnswer = req.body['q' + (index + 1)];
        if (+(userAnswer) === question.correctAnswerIndex) {
            score++;
        }
    });

    res.render('results', {
        score: score,
        totalQuestions: questions.length,
    })


});

module.exports = router;
