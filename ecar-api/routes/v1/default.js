import express from "express";

const router = express.Router();
import resources from './ressources.js';

router.get('/', (req, res) => {
    const json_response = { "message": "Hello World from v1!" };
    res.json(json_response);
    res.status(200);
});

router.use('/', resources);

export default router;