import express, { Express } from 'express';
import cors from 'cors';
import router from './routes/appRouter';

const app: Express = express();

app.use(express.json());
app.use(cors());
app.use('/auth', router);

export default app;
