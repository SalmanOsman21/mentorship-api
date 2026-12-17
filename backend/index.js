
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';

import path from 'path';
import {fileURLToPath} from 'url';

import { logger } from './middlewares/logger.js';
import userRoutes from './routes/users.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js'
import uploadRoutes from './routes/upload.js'
import taskRoutes from './routes/tasks.js'

import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './utils/swagger.js';
import { limiter } from './middlewares/rateLimiter.js';
import { url } from 'zod';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());


app.use(helmet())

app.use(cors({
  origin: ['http://localhost:5173' ,"http://localhost:7000" ]
}));


app.use(limiter)


if(process.env.NODE_ENV == "development"){
    app.use(morgan('dev'));
}



// custom middlewares
app.use(logger);


app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes)
app.use('/api/tasks', taskRoutes)

//api health
app.get('/api/health', (req,res,next)=>{
  res.json("server is working..")
})

//Redirect to Swagger
// app.get("/", (req, res) => {
//   res.redirect("/api/docs/");
// });

if (process.env.NODE_ENV !== "production") {
    app.get("/", (req, res) => {
        res.redirect("/api/docs/");
    });
}

// server Frontend in production

if (process.env.NODE_ENV === "production") {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));

    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    // Serve frontend
    app.get(/.*/, (req, res) => {
        res.sendFile(
            path.join(__dirname, "..", "frontend", "dist", "index.html")
        );
    });
}


// Error handling
app.use(notFound);
app.use(errorHandler);

// MongoDB Connection
mongoose.connect(process.env.NODE_ENV == "development" ? process.env.MONGO_URI_DEV : process.env.MONGO_URI_PRO)
  .then(() => {
    console.log('MongoDB connected');

    app.listen(PORT, () => {
      console.log(`Server at http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('DB connection error:', err));
