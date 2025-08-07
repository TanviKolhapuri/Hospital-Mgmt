import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.config.js';
import userRouter from './routes/user.routes.js';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = 8000;


app.use(express.json());
app.use(cors('*'))
connectDB()
// Routes
app.get('/', (req, res) => {
  res.send('Hello from Express server on port 8000!');
});

app.use('/user',userRouter)

// Global Error Handler (for thrown or passed errors)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    status: err.status || 500,
    message: err.message || 'Internal Server Error',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
