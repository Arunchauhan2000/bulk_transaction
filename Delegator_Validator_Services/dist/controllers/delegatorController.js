"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateDelegatorKeys = void 0;
const child_process_1 = require("child_process");
const encoding_1 = require("@cosmjs/encoding");
const dotenv_1 = __importDefault(require("dotenv"));
const kmsService_1 = require("../services/kmsService");
dotenv_1.default.config();
const baseCmd = () => `--chain-id ${process.env.CHAIN_ID_LOCAL} --gas auto --gas-prices ${process.env.GAS_PRICES} --gas-adjustment 1.2 --keyring-backend ${process.env.KEYRING_BACKEND}`;
const convertEthmToEthereum = (ethmAddress) => {
    const decoded = (0, encoding_1.fromBech32)(ethmAddress);
    return "0x" + Buffer.from(decoded.data).toString("hex");
};
const generateDelegatorKeys = async (req, res) => {
    const { email } = req.body;
    const username = email.split("@")[0];
    const cmd1 = `ethermintd keys add ${username} --algo eth_secp256k1 --output json`;
    (0, child_process_1.exec)(cmd1, async (err, stdout, stderr) => {
        console.log(stdout, "stdout");
        if (err) {
            return res.status(500).json({ error: stderr });
        }
        try {
            const parsed = JSON.parse(stdout);
            const { address, name, mnemonic } = parsed;
            const encryptedMnemonic = await (0, kmsService_1.encryptMnemonic)(mnemonic);
            console.log(encryptedMnemonic, "encryptedMnemonic");
            const decryptMnemonics = await (0, kmsService_1.decryptMnemonic)(encryptedMnemonic);
            console.log(decryptMnemonics, "decryptMnemonics");
            return res.status(200).json({
                message: "Delegator key created securely",
                data: {
                    name,
                    address,
                    ethAddress: convertEthmToEthereum(address),
                },
                success: true,
            });
        }
        catch (err) {
            console.error("Parsing error:", err);
            return res.status(500).json({ message: "Failed to parse key output" });
        }
    });
};
exports.generateDelegatorKeys = generateDelegatorKeys;
