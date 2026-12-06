import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IMediaAsset extends Document {
  filename: string;
  contentType: string;
  sizeBytes: number;
  data: Buffer;
  uploadedBy: string;
  createdAt: Date;
}

const MediaAssetSchema = new Schema<IMediaAsset>(
  {
    filename: { type: String, required: true, trim: true },
    contentType: { type: String, required: true, trim: true },
    sizeBytes: { type: Number, required: true },
    data: { type: Buffer, required: true },
    uploadedBy: { type: String, default: "admin", trim: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const MediaAsset: Model<IMediaAsset> =
  mongoose.models.MediaAsset ||
  mongoose.model<IMediaAsset>("MediaAsset", MediaAssetSchema);

export default MediaAsset;
