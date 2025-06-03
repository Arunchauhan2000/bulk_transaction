import mongoose, { Document, Schema } from "mongoose";

export interface IDelegator extends Document {
  email: string;
  walletAddress: string;
  encryptedMnemonic: string;
  username:string
  createdAt:Date
}

const DelegatorSchema = new Schema<IDelegator>({
  email: { type: String, required: true, unique: true },
  walletAddress: { type: String, required: true },
  encryptedMnemonic: { type: String, required: true },
  username:{ type: String, required: true },
  createdAt:{ type: Date, required: true },
});

export default mongoose.model<IDelegator>("Delegator", DelegatorSchema, "users");
