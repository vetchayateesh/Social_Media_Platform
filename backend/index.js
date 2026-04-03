import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';

import app from './app.js';
import { configureCloudinary } from './config/cloudinary.js';
import { initializeSocket } from './Services/socketService.js';

dotenv.config();

const port = process.env.PORT || 4000;

const bootstrap = async () => {
    await mongoose.connect(process.env.MONGO_DB);
    configureCloudinary();

    const server = createServer(app);
    const io = new Server(server, {
        cors: {
            origin: (process.env.CLIENT_ORIGINS || 'http://localhost:3000').split(','),
            credentials: true,
        },
    });

    initializeSocket(io);

    server.listen(port, () => {
        console.log(`Backend listening on port ${port}`);
    });
};

bootstrap().catch((error) => {
    console.error('Failed to start backend', error);
    process.exit(1);
});