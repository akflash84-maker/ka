import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import api from './routes/api.js';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use('/api', api);

const port = process.env.PORT || 4000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => console.log(`API listening on ${port}`));
}

export default app;
