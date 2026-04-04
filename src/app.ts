import express, { Application } from 'express'
import config from './config/index.js'
import { toNodeHandler } from 'better-auth/node';
import { auth } from './lib/auth.js';
import cors from 'cors';
const app: Application = express();

app.use(express.json());
app.use(cors({
    origin: ["http://localhost:4000",],
    credentials: true,
}))

app.all("/api/auth/*splat", toNodeHandler(auth));
app.get('/', (req, res) => {
    res.send({ message: 'Hello World!', port: config.port })
})

export default app;