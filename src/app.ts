import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import jobRoutes from './routes/jobs';
import companyRoutes from './routes/companies';
import profileRoutes from './routes/profiles';
import chatRoutes from './routes/chat';

dotenv.config();
const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

export default app;
