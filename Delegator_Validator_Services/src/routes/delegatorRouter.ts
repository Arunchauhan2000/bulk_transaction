import express from "express";
import { delegatorStaking, generateDelegatorKeys, getBalance ,getRewards,setExternalWithdrawAddress} from "../controllers/delegatorController";
import { validateBody } from "../utils/validate";
import { CreateDelegatorDto } from "../dtos/CreateDelegatorDto";
import { SetWithdrawAddressDto } from "../dtos/SetWithdrawAddressDto";
import { DelegatorStakingDto } from "../dtos/DelegatorStakingDto";

const router = express.Router();

router.post("/generateDelegatorKeys", validateBody(CreateDelegatorDto), generateDelegatorKeys);
router.post("/setExternalWithdrawAddress", validateBody(SetWithdrawAddressDto), setExternalWithdrawAddress)
router.post("/delegateTokenToValidator", validateBody(DelegatorStakingDto), delegatorStaking)

router.post("/getBalance",  getBalance);
router.post("/getRewards",  getRewards);



export default router