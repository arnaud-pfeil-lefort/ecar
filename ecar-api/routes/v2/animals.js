import { Router } from "express";
import { 
    getAnimals, 
    createAnimal 
} from "../../controllers/v2/animals.controller.js";

const router = Router();

router.get('/', getAnimals);
router.post('/', createAnimal);

export default router;