import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface BilingualText {
  vi: string;
  en: string;
}

export interface BilingualList {
  vi: string[];
  en: string[];
}

export interface GeoPoint {
  type: "Point";
  coordinates: [number, number]; // [kinh độ lng, vĩ độ lat]
}

export interface HeritageGalleryImage {
  _id?: string;
  id?: string;
  locationName?: string;
  url: string;
  imageUrl?: string;
  caption: string;
  description?: string;
  alt?: string;
  author?: string;
  attribution: string;
  source?: string;
  originalUrl?: string;
  license?: string;
  licenseUrl?: string;
  permission?:
    | "approved"
    | "non-commercial-only"
    | "no-derivatives"
    | "pending-verification"
    | "restricted";
  verified?: boolean;
  verifiedAt?: Date | string | null;
  isPrimary?: boolean;
  uploadedManually?: boolean;
}

export type HeritageCategory =
  | "landmark"
  | "celebrity"
  | "relic"
  | "tourism"
  | "festival";

export interface IHeritageItem extends Document {
  slug: string;
  title: BilingualText;
  category: HeritageCategory;
  summary: BilingualText;
  description: BilingualText;
  history: BilingualText;
  highlights: BilingualList;
  address: BilingualText;
  district: string;
  era: string;
  imageUrl: string;
  imageAttribution: string;
  gallery: HeritageGalleryImage[];
  wikiSourceUrl: string;
  location: GeoPoint;
  lastSyncedAt: Date;
  isSeeded: boolean;
  hasManualImageOverride?: boolean;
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

const BilingualListSchema = new Schema<BilingualList>(
  {
    vi: { type: [String], default: [] },
    en: { type: [String], default: [] },
  },
  { _id: false }
);

const GalleryImageSchema = new Schema<HeritageGalleryImage>(
  {
    locationName: { type: String, default: "", trim: true },
    url: { type: String, required: true, trim: true },
    caption: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
    alt: { type: String, default: "", trim: true },
    author: { type: String, default: "", trim: true },
    attribution: { type: String, default: "Wikimedia Commons", trim: true },
    source: { type: String, default: "", trim: true },
    originalUrl: { type: String, default: "", trim: true },
    license: { type: String, default: "Unverified", trim: true },
    licenseUrl: { type: String, default: "", trim: true },
    permission: {
      type: String,
      enum: [
        "approved",
        "non-commercial-only",
        "no-derivatives",
        "pending-verification",
        "restricted",
      ],
      default: "pending-verification",
    },
    verified: { type: Boolean, default: false },
    verifiedAt: { type: Date, default: null },
    isPrimary: { type: Boolean, default: false },
    uploadedManually: { type: Boolean, default: false },
  },
  { _id: true }
);

const HeritageItemSchema = new Schema<IHeritageItem>(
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
    category: {
      type: String,
      enum: ["landmark", "celebrity", "relic", "tourism", "festival"],
      default: "landmark",
      index: true,
    },
    summary: {
      type: BilingualTextSchema,
      required: true,
    },
    description: {
      type: BilingualTextSchema,
      required: true,
    },
    history: {
      type: BilingualTextSchema,
      required: true,
    },
    highlights: {
      type: BilingualListSchema,
      default: { vi: [], en: [] },
    },
    address: {
      type: BilingualTextSchema,
      required: true,
    },
    district: {
      type: String,
      required: true,
      trim: true,
    },
    era: {
      type: String,
      default: "Lịch sử Hà Tĩnh",
      trim: true,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    imageAttribution: {
      type: String,
      default: "Wikimedia Commons (Open License)",
    },
    gallery: {
      type: [GalleryImageSchema],
      default: [],
    },
    wikiSourceUrl: {
      type: String,
      default: "",
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
        required: true,
      },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true,
        validate: {
          validator: (coords: number[]) =>
            Array.isArray(coords) &&
            coords.length === 2 &&
            coords[0] >= -180 &&
            coords[0] <= 180 &&
            coords[1] >= -90 &&
            coords[1] <= 90,
          message: "Tọa độ GeoJSON phải có dạng [kinh_độ_lng, vĩ_độ_lat]",
        },
      },
    },
    lastSyncedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    isSeeded: {
      type: Boolean,
      default: false,
    },
    hasManualImageOverride: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

HeritageItemSchema.index({ location: "2dsphere" });

const HeritageItem: Model<IHeritageItem> =
  mongoose.models.HeritageItem ||
  mongoose.model<IHeritageItem>("HeritageItem", HeritageItemSchema);

export default HeritageItem;
