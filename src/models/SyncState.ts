import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISyncState extends Document {
  key: string;
  lastRunAt: Date;
  lockedUntil: Date;
}

const SyncStateSchema = new Schema<ISyncState>(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    lastRunAt: {
      type: Date,
      required: true,
      default: () => new Date(0),
    },
    lockedUntil: {
      type: Date,
      required: true,
      default: () => new Date(0),
    },
  },
  { timestamps: true }
);

const SyncState: Model<ISyncState> =
  mongoose.models.SyncState ||
  mongoose.model<ISyncState>("SyncState", SyncStateSchema);

export default SyncState;
