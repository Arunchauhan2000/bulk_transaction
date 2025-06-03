import { Request, Response } from "express";
import { exec } from "child_process";
import { fromBech32 } from "@cosmjs/encoding";
import dotenv from "dotenv";
import { encryptMnemonic } from "../services/kmsService";
import delegatorModel from "../models/delegator";
import fs from "fs";
import path from "path";
import util from "util";
import os from "os";
const yaml = require("js-yaml");


dotenv.config();

const execPromise = util.promisify(exec);

const convertEthmToEthereum = (ethmAddress: string): string => {
  const decoded = fromBech32(ethmAddress);
  return "0x" + Buffer.from(decoded.data).toString("hex");
};

export const generateDelegatorKeys = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;

  if (!email || !email.includes("@")) {
    res.status(400).json({ success: false, message: "Invalid email format" });
    return;
  }

  const username = email.split("@")[0];
  const userHomeDir = path.join(os.homedir(), `.${username}`);
  const keyringPath = path.join(os.homedir(), `.${username}`, "keyring-test");
  const cmd = `ethermintd keys add ${username} --algo eth_secp256k1 --keyring-backend test --home ${userHomeDir} --output json`;

  try {
    const existingUser = await delegatorModel.findOne({ email });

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

    const encryptedMnemonic = await encryptMnemonic(mnemonic);


    try {
      const result = await delegatorModel.findOneAndUpdate(
        { email },
        {
          $set: {
            username,
            walletAddress: address,
            encryptedMnemonic,
            isUserActive: true,
            createdAt: new Date(),
          },
        });
      console.log("Update result:");
    } catch (error) {
      console.error("Error during findOneAndUpdate:", error);
    }

    if (fs.existsSync(keyringPath)) {
      fs.rmSync(keyringPath, { recursive: true, force: true });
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
  } catch (err) {
    console.error("Error during key creation or DB update:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};


export const getBalance = (req: Request, res: Response): void => {
  const { ethm1WalletAddress } = req.body as { ethm1WalletAddress: string };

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

  exec(cmd, (error, stdout, stderr) => {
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
    } catch (error) {
      console.error('Error parsing YAML:', error);
      return res.status(500).json({
        message: (error instanceof Error) ? error.message : String(error),
        success: false
      });
    }

  });
};


export const getRewards = (req: Request, res: Response): void => {
  const { ethm1WalletAddress } = req.body as { ethm1WalletAddress: string };

  const cmd = `ethermintd query distribution rewards ${ethm1WalletAddress}`;


  if (!ethm1WalletAddress || typeof ethm1WalletAddress !== "string") {
    res.status(400).json({ error: "Missing or invalid 'address' in request body." });
    return;
  }

  if (!ethm1WalletAddress.toLowerCase().startsWith("ethm1")) {
    res.status(400).json({ error: "Invalid Address Format. `ethm1...` address required." });
    return;
  }
  exec(cmd, (error, stdout, stderr) => {

    if (error) return res.status(500).json({
      message: stderr,
      success: false
    });;

    try {
      const parsedOutput = yaml.load(stdout);

      console.log(parsedOutput);

      return res.status(200).json({
        message: "Rewards fetched",
        data: parsedOutput,
        success: true
      });
    } catch (error) {
      console.error('Error parsing YAML:', error);
      return res.status(500).json({
        message: (error instanceof Error) ? error.message : String(error),
        success: false
      });
    }

  });


};
