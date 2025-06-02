import { Request, Response } from "express";
import { exec } from "child_process";
import { fromBech32 } from "@cosmjs/encoding";
import dotenv from "dotenv";
import { encryptMnemonic , decryptMnemonic} from "../services/kmsService"

dotenv.config();

const baseCmd = () =>
  `--chain-id ${process.env.CHAIN_ID_LOCAL} --gas auto --gas-prices ${process.env.GAS_PRICES} --gas-adjustment 1.2 --keyring-backend ${process.env.KEYRING_BACKEND}`;

const convertEthmToEthereum = (ethmAddress: string): string => {
  const decoded = fromBech32(ethmAddress);
  return "0x" + Buffer.from(decoded.data).toString("hex");
};

export const generateDelegatorKeys = async (req: Request, res: Response) => {
  const { email } = req.body;
  const username = email.split("@")[0];
  const cmd1 = `ethermintd keys add ${username} --algo eth_secp256k1 --output json`;

  exec(cmd1, async(err, stdout, stderr) => {
    console.log(stdout,"stdout");
    
    if (err) {
      return res.status(500).json({ error: stderr });
    }

    try {
    const parsed = JSON.parse(stdout);
    const { address, name, mnemonic } = parsed;

    const encryptedMnemonic = await encryptMnemonic(mnemonic);
    
    return res.status(200).json({
      message: "Delegator key created securely",
      data: {
        name,
        address,
        ethAddress: convertEthmToEthereum(address),
      },
      success: true,
    });
  } catch (err) {
    console.error("Parsing error:", err);
    return res.status(500).json({ message: "Failed to parse key output" });
  }
  });
};
