import express from 'express';
import { z } from 'zod';
import AdminRoutes from './routes/admin.js';
import UserRoutes from './routes/user.js';

const app = express();
const PORT = process.env.PORT || 3000;

const apiKeyMiddleware = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!z.string().min(10).max(100).safeParse(apiKey).success || apiKey !== 'my-secret-api-key-12345') {
    return res.status(401).json({ error: 'Invalid or missing API key' });
  }
  next();
};


app.use(express.json());
app.use(apiKeyMiddleware);

const adminRoutes = new AdminRoutes();
const userRoutes = new UserRoutes();
app.use('/admin', adminRoutes.router);
app.use('/', userRoutes.router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});