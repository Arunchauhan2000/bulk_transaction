import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  phone: string;
  profileImage?: string;
  username: string;
  isUserActive: boolean;
  walletAddress?: string;
  password: string;
  encryptedKey?: string;
  validatorOperatorAddress?: string;
  withdrawWalletAddress?: string;
  isWithdrawAddressSet: boolean;
  isValidatorActive: boolean;
  isJailed: boolean;
  createdAt: Date;
  validatorActiveTimestamp?: Date;
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  profileImage: { type: String },
  username: { type: String },
  isUserActive: { type: Boolean, default: false },
  walletAddress: { type: String },
  password: { type: String, required: true },
  encryptedKey: { type: String },
  validatorOperatorAddress: { type: String },
  withdrawWalletAddress: { type: String },
  isWithdrawAddressSet: { type: Boolean, default: false },
  isValidatorActive: { type: Boolean, default: false },
  isJailed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  validatorActiveTimestamp: { type: Date },
});

export const UserModel = mongoose.model<IUser>('User', UserSchema);
