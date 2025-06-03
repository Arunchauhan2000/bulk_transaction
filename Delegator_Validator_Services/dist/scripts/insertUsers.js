"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dbconnection_1 = require("../config/dbconnection");
const users_1 = require("../models/users");
async function insertUsers() {
    await (0, dbconnection_1.connectDB)();
    const users = [
        {
            email: 'user1@example.com',
            phone: '9876543210',
            username: 'UserOne',
            password: 'pass123',
            walletAddress: '',
            encryptedKey: '',
            validatorOperatorAddress: '',
            withdrawWalletAddress: '',
            isWithdrawAddressSet: false,
            isValidatorActive: false,
            isJailed: false,
            validatorActiveTimestamp: new Date(),
        },
        {
            email: 'user2@example.com',
            phone: '9876543210',
            username: '',
            password: 'pass123',
            walletAddress: '',
            encryptedKey: '',
            validatorOperatorAddress: '',
            withdrawWalletAddress: '',
            isWithdrawAddressSet: false,
            isValidatorActive: false,
            isJailed: false,
            validatorActiveTimestamp: new Date(),
        }
    ];
    try {
        for (const u of users) {
            const exists = await users_1.UserModel.findOne({ email: u.email });
            if (exists) {
                console.log(`${u.email} already exists. Skipping.`);
                continue;
            }
            await new users_1.UserModel(u).save();
            console.log(`Inserted ${u.email}`);
        }
        process.exit(0);
    }
    catch (err) {
        console.error('Insert failed:', err);
        process.exit(1);
    }
}
insertUsers();
