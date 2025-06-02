import express from "express";
import { generateDelegatorKeys } from "../controllers/delegatorController";
import { validateBody } from "../utils/validate";
import { CreateDelegatorDto } from "../dtos/CreateDelegatorDto";

const router = express.Router();

router.post("/generateDElegatorKeys", validateBody(CreateDelegatorDto), generateDelegatorKeys);

export default router