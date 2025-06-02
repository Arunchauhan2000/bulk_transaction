"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateDelegatorKeys = void 0;
const child_process_1 = require("child_process");
const encoding_1 = require("@cosmjs/encoding");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const baseCmd = () => `--chain-id ${process.env.CHAIN_ID_LOCAL} --gas auto --gas-prices ${process.env.GAS_PRICES} --gas-adjustment 1.2 --keyring-backend ${process.env.KEYRING_BACKEND}`;
const convertEthmToEthereum = (ethmAddress) => {
    const decoded = (0, encoding_1.fromBech32)(ethmAddress);
    return "0x" + Buffer.from(decoded.data).toString("hex");
};
const generateDelegatorKeys = async (req, res) => {
    const { email } = req.body;
    console.log(email, "LLLLLLL");
    const username = email.split("@")[0];
    const homeDir = `~/.${username}`;
    const cmd1 = `ethermintd keys add ${username} --algo eth_secp256k1 --keyring-backend test --home ${homeDir}`;
    (0, child_process_1.exec)(cmd1, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ error: stderr });
        }
        try {
            const addressMatch = stdout.match(/address:\s*(.*)/);
            const nameMatch = stdout.match(/name:\s*(.*)/);
            const address = addressMatch?.[1]?.trim();
            const name = nameMatch?.[1]?.trim();
            const getEthAddress = convertEthmToEthereum(address || "");
            return res.status(200).json({
                message: "Delegator key created",
                data: { name, address, getEthAddress },
                success: true,
            });
        }
        catch (e) {
            console.error("Parsing error:", e);
            return res.status(500).json({
                message: "Unexpected error while parsing CLI output",
                success: false,
            });
        }
    });
};
exports.generateDelegatorKeys = generateDelegatorKeys;
