import express, { request } from 'express';
import { PORT, MONGODB_URL } from './config.js';
import mongoose from 'mongoose';
import booksRoute from './routes/booksRoute.js';
import cors from 'cors';

const app = express();

// middleware for parsing request body
app.use(express.json());

// middleware for handling CORS policy

app.use(cors());

// app.use(
//   cors({
//     origin : 'http://localhost:3000',
//     methods : ['GET','POST','PUT','DELETE'],
//     allowedHeaders : ['Content-Type']
//   })
// )

app.use('/books',booksRoute);

app.get("/", (request, response) => { 
    console.log(request);
    return response.status(234).send("Welcome to home page!!");
    }
);


mongoose
.connect(MONGODB_URL)
.then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
  });
})
.catch((error) => {
  console.log('Error:', error);
});