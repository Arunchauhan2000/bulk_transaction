import { connectDB } from '../config/dbconnection';
import { UserModel } from '../models/users';

async function insertUsers() {
  await connectDB();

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
      const exists = await UserModel.findOne({ email: u.email });
      if (exists) {
        console.log(`${u.email} already exists. Skipping.`);
        continue;
      }
      await new UserModel(u).save();
      console.log(`Inserted ${u.email}`);
    }

    process.exit(0);
  } catch (err) {
    console.error('Insert failed:', err);
    process.exit(1);
  }
}

insertUsers();
