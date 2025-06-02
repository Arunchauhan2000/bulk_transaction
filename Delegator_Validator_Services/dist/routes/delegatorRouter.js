"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const delegatorController_1 = require("../controllers/delegatorController");
const validate_1 = require("../utils/validate");
const CreateDelegatorDto_1 = require("../dtos/CreateDelegatorDto");
const router = express_1.default.Router();
router.post("/generateDElegatorKeys", (0, validate_1.validateBody)(CreateDelegatorDto_1.CreateDelegatorDto), delegatorController_1.generateDelegatorKeys);
exports.default = router;
