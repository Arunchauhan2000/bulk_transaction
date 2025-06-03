"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRewards = exports.getBalance = exports.generateDelegatorKeys = void 0;
const child_process_1 = require("child_process");
const encoding_1 = require("@cosmjs/encoding");
const dotenv_1 = __importDefault(require("dotenv"));
const kmsService_1 = require("../services/kmsService");
const delegator_1 = __importDefault(require("../models/delegator"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const util_1 = __importDefault(require("util"));
const os_1 = __importDefault(require("os"));
const yaml = require("js-yaml");
dotenv_1.default.config();
const execPromise = util_1.default.promisify(child_process_1.exec);
const convertEthmToEthereum = (ethmAddress) => {
    const decoded = (0, encoding_1.fromBech32)(ethmAddress);
    return "0x" + Buffer.from(decoded.data).toString("hex");
};
const generateDelegatorKeys = async (req, res) => {
    const { email } = req.body;
    if (!email || !email.includes("@")) {
        res.status(400).json({ success: false, message: "Invalid email format" });
        return;
    }
    const username = email.split("@")[0];
    const userHomeDir = path_1.default.join(os_1.default.homedir(), `.${username}`);
    const keyringPath = path_1.default.join(os_1.default.homedir(), `.${username}`, "keyring-test");
    const cmd = `ethermintd keys add ${username} --algo eth_secp256k1 --keyring-backend test --home ${userHomeDir} --output json`;
    try {
        const existingUser = await delegator_1.default.findOne({ email });
        if (existingUser?.walletAddress) {
            res.status(201).json({
                success: false,
                message: "Wallet address already exists for this user",
                data: { email },
            });
            return;
        }
        if (!existingUser) {
            res.status(201).json({
                success: false,
                message: "user not exist",
                data: { email },
            });
            return;
        }
        const { stdout } = await execPromise(cmd);
        const parsed = JSON.parse(stdout);
        const { address, name, mnemonic } = parsed;
        const encryptedMnemonic = await (0, kmsService_1.encryptMnemonic)(mnemonic);
        try {
            const result = await delegator_1.default.findOneAndUpdate({ email }, {
                $set: {
                    username,
                    walletAddress: address,
                    encryptedMnemonic,
                    isUserActive: true,
                    createdAt: new Date(),
                },
            });
            console.log("Update result:");
        }
        catch (error) {
            console.error("Error during findOneAndUpdate:", error);
        }
        if (fs_1.default.existsSync(keyringPath)) {
            fs_1.default.rmSync(keyringPath, { recursive: true, force: true });
            console.log(`Deleted keyring folder: ${keyringPath}`);
        }
        res.status(200).json({
            success: true,
            message: "Delegator key created",
            data: {
                name,
                address,
                ethAddress: convertEthmToEthereum(address),
            },
        });
    }
    catch (err) {
        console.error("Error during key creation or DB update:", err);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};
exports.generateDelegatorKeys = generateDelegatorKeys;
const getBalance = (req, res) => {
    const { ethm1WalletAddress } = req.body;
    console.log(ethm1WalletAddress, typeof (ethm1WalletAddress));
    if (!ethm1WalletAddress || typeof ethm1WalletAddress !== "string") {
        res.status(400).json({ error: "Missing or invalid 'address' in request body." });
        return;
    }
    if (!ethm1WalletAddress.toLowerCase().startsWith("ethm1")) {
        res.status(400).json({ error: "Invalid Address Format. `ethm1...` address required." });
        return;
    }
    const cmd = `ethermintd query bank balances ${ethm1WalletAddress}`;
    console.log(cmd);
    (0, child_process_1.exec)(cmd, (error, stdout, stderr) => {
        if (error) {
            return res.status(500).json({
                message: stderr || error.message,
                success: false
            });
        }
        try {
            const parsedOutput = yaml.load(stdout);
            console.log(parsedOutput);
            res.status(200).json({
                message: "balance fetched",
                data: parsedOutput,
                success: true
            });
        }
        catch (parseError) {
            console.error("Error parsing YAML:", parseError);
            res.status(500).json({
                message: "Failed to parse balance output",
                success: false
            });
        }
    });
};
exports.getBalance = getBalance;
const getRewards = (req, res) => {
    const { ethm1WalletAddress } = req.body;
    const cmd = `ethermintd query distribution rewards ${ethm1WalletAddress}`;
    if (!ethm1WalletAddress || typeof ethm1WalletAddress !== "string") {
        res.status(400).json({ error: "Missing or invalid 'address' in request body." });
        return;
    }
    if (!ethm1WalletAddress.toLowerCase().startsWith("ethm1")) {
        res.status(400).json({ error: "Invalid Address Format. `ethm1...` address required." });
        return;
    }
    (0, child_process_1.exec)(cmd, (error, stdout, stderr) => {
        if (error)
            return res.status(500).json({
                message: stderr,
                success: false
            });
        ;
        try {
            const parsedOutput = yaml.load(stdout);
            console.log(parsedOutput);
            return res.status(200).json({
                message: "Rewards fetched",
                data: parsedOutput,
                success: true
            });
        }
        catch (error) {
            console.log('Error', error);
            return res.status(500).json({
                message: error,
                success: false
            });
        }
    });
};
exports.getRewards = getRewards;
