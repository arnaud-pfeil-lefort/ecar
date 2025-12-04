import express from 'express';
import v1default_routes from './routes/v1/default.js';
import v2default_routes from './routes/v2/default.js';
import ressources_routes from './routes/v1/ressources.js';

import bodyParser from 'body-parser';
import { initDB } from './utils/db.js';
import { deprecate } from './middlewares/deprecate.js';

import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors())

app.use("/v1", deprecate({ sunset: new Date("2023-12-31") }));

// Mount v1 default (optional) and resources directly here
// app.use('/v1', v1default_routes);
app.use('/v1', ressources_routes);

// v2 routing
app.use('/v2', v2default_routes);

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((err) => {
    console.error('Unable to connect to the database:', err);
});

export default app;