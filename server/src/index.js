import express from 'express';
import cors from 'cors';
import modelRoutes from './routes/modelRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


app.use('/api/v1/models', modelRoutes);
app.use('/api/v1', analyticsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
