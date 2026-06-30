import express from 'express';
import mongoose from 'mongoose';
import { PORT, MONGO_URL } from './config.js';
import bookRoute from './routes/bookRoute.js';
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors());

// first http route
app.get('/', (req, res) => {
    console.log(req)
    return res.status(234).send('welcome to books');
});

app.use('/books', bookRoute);

mongoose
 .connect(MONGO_URL)
 .then(() => {
    console.log('connected to mongoDB');

    app.listen(PORT, () => {
    console.log(`app is listening on port ${PORT}`);
});

 })
    .catch((err) => {
        console.log('error connecting to mongoDB', err);
 });