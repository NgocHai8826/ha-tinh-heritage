import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { BilingualText } from "./HeritageItem";

export type ViGiamGenre =
  | "Ví phường vải"
  | "Ví đò đưa"
  | "Ví phường cấy"
  | "Ví phường nón"
  | "Giặm ru"
  | "Giặm vè"
  | "Giặm kể"
  | "Ví giặm đối đáp"
  | "Khác";

export interface IViGiamSong extends Document {
  slug: string;
  title: BilingualText;
  genre: ViGiamGenre;
  origin: BilingualText;
  artisticMeaning: BilingualText;
  lyrics: BilingualText;
  performanceContext: BilingualText;
  region: string;
  isCopyrighted: boolean;
  youtubeVideoId: string;
  listenUrl: string;
  originalSourceUrl: string;
  listenSourceName: string;
  referenceDocName: string;
  licenseStatus: string;
  copyrightSource: string;
  lastSyncedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BilingualTextSchema = new Schema<BilingualText>(
  {
    vi: { type: String, required: true, trim: true },
    en: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ViGiamSongSchema = new Schema<IViGiamSong>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    title: {
      type: BilingualTextSchema,
      required: true,
    },
    genre: {
      type: String,
      enum: [
        "Ví phường vải",
        "Ví đò đưa",
        "Ví phường cấy",
        "Ví phường nón",
        "Giặm ru",
        "Giặm vè",
        "Giặm kể",
        "Ví giặm đối đáp",
        "Khác",
      ],
      default: "Ví phường vải",
      index: true,
    },
    origin: {
      type: BilingualTextSchema,
      required: true,
    },
    artisticMeaning: {
      type: BilingualTextSchema,
      required: true,
    },
    lyrics: {
      type: BilingualTextSchema,
      required: true,
    },
    performanceContext: {
      type: BilingualTextSchema,
      default: {
        vi: "Diễn xướng cộng đồng truyền thống vùng Nghệ Tĩnh",
        en: "Traditional community folk performance in Nghe Tinh",
      },
    },
    region: {
      type: String,
      default: "Hà Tĩnh - Nghệ Tĩnh",
    },
    isCopyrighted: {
      type: Boolean,
      default: false,
      index: true,
    },
    youtubeVideoId: {
      type: String,
      default: "",
      trim: true,
    },
    listenUrl: {
      type: String,
      default: "",
      trim: true,
    },
    originalSourceUrl: {
      type: String,
      default: "",
      trim: true,
    },
    listenSourceName: {
      type: String,
      default: "Trang phát nhạc tham khảo",
      trim: true,
    },
    referenceDocName: {
      type: String,
      default: "Tư liệu bảo tồn Di sản chính thống",
      trim: true,
    },
    licenseStatus: {
      type: String,
      default: "Public Domain Folklore (Miễn phí bản quyền)",
      trim: true,
    },
    copyrightSource: {
      type: String,
      required: true,
      default: "Sở Văn hóa, Thể thao và Du lịch Hà Tĩnh & Tư liệu Di sản UNESCO",
    },
    lastSyncedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

const ViGiamSong: Model<IViGiamSong> =
  mongoose.models.ViGiamSong ||
  mongoose.model<IViGiamSong>("ViGiamSong", ViGiamSongSchema);

export default ViGiamSong;
