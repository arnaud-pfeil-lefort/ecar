import express from "express";
import cors from 'cors';

/**
 * API v1
 * Version stable
 * CORS est activé pour permettre l’accès depuis le frontend sur navigateur.
 */

const router = express.Router();

router.use(cors());

router.get('/', (req, res) => {
    const json_response = { "message": "Hello World from v1!" };
    res.json(json_response);
    res.status(200);
});

export default router;