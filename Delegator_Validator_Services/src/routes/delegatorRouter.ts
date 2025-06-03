import express from "express";
import { generateDelegatorKeys, getBalance ,getRewards} from "../controllers/delegatorController";
import { validateBody } from "../utils/validate";
import { CreateDelegatorDto } from "../dtos/CreateDelegatorDto";

const router = express.Router();

router.post("/generateDelegatorKeys", validateBody(CreateDelegatorDto), generateDelegatorKeys);
router.post("/getBalance",  getBalance);
router.post("/getRewards",  getRewards);



export default router