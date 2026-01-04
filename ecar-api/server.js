import './models/index.js';
import express from 'express';
import v2_routes from './routes/v2/ressources.js';
import v1_routes from './routes/v1/ressources.js';

import bodyParser from 'body-parser';
import { initDB } from './utils/db.js';
import { deprecate } from './middlewares/deprecate.js';

import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors())

app.use("/v1", deprecate({ sunset: new Date("2025-11-30") }));
app.use('/v1', v1_routes);

app.use('/v2', v2_routes);

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((err) => {
    console.error('Unable to connect to the database:', err);
});

export default app;