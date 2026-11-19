import { config } from './config';

import express from 'express';
import cors from 'cors';
import http from 'http';
import socket from './socket';

// Routes
import customersRoutes from './routes/customers.routes';
import staticDataRoutes from './routes/staticData.routes';


const app = express();

app.use(cors());
app.use(express.json());

// Get and Post API for adding new custumers
app.use('/api/customers', customersRoutes);

// Satic data, content from pages
app.use('/api', staticDataRoutes);

// === HTTP + Socket.io ===
const server = http.createServer(app);

socket(server);

server.listen(config.port, () => {
  console.log(`Server is running ${config.serverUrl}${config.port}`);
});
