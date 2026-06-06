import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDatabase from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

connectDatabase();

const app = express();
const port = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/ai', aiRoutes);

app.get('/', (req, res) => {
  res.send({ status: 'OK', message: 'AI Resume Analyzer API' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

