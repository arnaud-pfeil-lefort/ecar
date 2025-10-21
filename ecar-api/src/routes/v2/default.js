import express from "express";

const router = express.Router();

router.get('/', (req, res) => {
    const json_response = { "message": "Hello World from v2!" };
    res.json(json_response);
    res.status(200);
});

export default router;