import express from 'express';
import AdminRoutes from './routes/admin.js';
import UserRoutes from './routes/user.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
const adminRoutes = new AdminRoutes();
const userRoutes = new UserRoutes();
app.use('/admin', adminRoutes.router);
app.use('/', userRoutes.router);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});