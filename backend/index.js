const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const cors = require('cors');

dotenv.config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
        origin: 'http://localhost:5173',
        credentials: true
    }));


mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Database successfully connected');
    })
    .catch(err => {
        console.error({ message: err.message });
    });


//routes
const userRoute = require('./routes/users');
const contactRoute = require('./routes/contact');
const quizRoute = require('./routes/quiz');
const categoryRoute = require('./routes/category');
const questionRoute = require('./routes/question');
const choiceRoute = require('./routes/choice');
const sessionRoute = require('./routes/session');
const answerRoute = require('./routes/answer');
const leaderboardRoute = require('./routes/leaderboard');
const tokenRoute = require('./routes/token')


app.use('/user', userRoute);
app.use('/contact', contactRoute);
app.use('/quiz', quizRoute);
app.use('/category', categoryRoute);
app.use('/question', questionRoute);
app.use('/choice', choiceRoute);
app.use('/session', sessionRoute);
app.use('/answers', answerRoute)
app.use('/leaderboard', leaderboardRoute);
app.use('/refresh_token', tokenRoute);



const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`The server is listening on PORT ${PORT}`)
})