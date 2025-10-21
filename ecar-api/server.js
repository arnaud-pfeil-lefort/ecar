import express from 'express';
import v1default_routes from './routes/v1/default.js';
import v1animals_routes from './routes/v1/animals.js';
import v2default_routes from './routes/v2/default.js';
import v2animals_routes from './routes/v2/animals.js';
import bodyParser from 'body-parser';
import { initDB } from './models/index.js';
import { deprecate } from './middlewares/deprecate.js';


const app = express();
const PORT = process.env.PORT || 3000;
const router = express.Router();

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/v1", deprecate({ sunset: new Date("2023-12-31") }))

app.use('/v1', v1default_routes);
app.use('/v1/animals', v1animals_routes);

app.use('/v2', v2default_routes);
app.use('/v2/animals', v2animals_routes);

;

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((err) => {
    console.error('Unable to connect to the database:', err);
});

export default app;