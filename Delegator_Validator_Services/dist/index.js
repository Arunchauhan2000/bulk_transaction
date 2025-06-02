"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const dbconnection_1 = require("./config/dbconnection");
require("reflect-metadata");
const PORT = process.env.PORT || 4000;
(async () => {
    await (0, dbconnection_1.connectDB)();
    app_1.default.listen(PORT, () => {
        console.log(`⚡ Server running at http://localhost:${PORT}`);
    });
})();
