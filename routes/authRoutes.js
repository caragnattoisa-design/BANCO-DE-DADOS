import {router} from "express"
import { login } from "../middleares/controllers/authController"

const router = Router();


router.post('/login', login);

export default router;

