"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const delegatorRouter_1 = __importDefault(require("./routes/delegatorRouter"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 4000;
app.use(express_1.default.json());
app.get("/", (_req, res) => {
    res.send("✅ API is up and running.");
});
// API routes
app.use("/api/delegator", delegatorRouter_1.default);
// Start server
app.listen(PORT, () => {
    console.log(`⚡ Server is running at: http://localhost:${PORT}`);
});
exports.default = app;
