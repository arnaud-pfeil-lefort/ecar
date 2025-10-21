import { Router } from "express";
import { 
    getAnimals, 
    createAnimal 
} from "../../controllers/v1/animals.controller.js";

const router = Router();

router.get('/', getAnimals);
router.post('/', createAnimal);

export default router;