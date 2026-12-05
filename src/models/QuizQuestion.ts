import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { BilingualText, BilingualList } from "./HeritageItem";

export interface IQuizQuestion extends Document {
  question: BilingualText;
  options: BilingualList;
  correctIndex: number;
  explanation: BilingualText;
  difficulty: "easy" | "medium" | "hard";
  relatedType: "heritage" | "vigiam";
  relatedId: mongoose.Types.ObjectId | null;
  relatedTitle: string;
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
    vi: {
      type: [String],
      required: true,
      validate: {
        validator: (arr: string[]) => Array.isArray(arr) && arr.length === 4,
        message: "Mỗi câu hỏi phải có đúng 4 đáp án tiếng Việt",
      },
    },
    en: {
      type: [String],
      required: true,
      validate: {
        validator: (arr: string[]) => Array.isArray(arr) && arr.length === 4,
        message: "Mỗi câu hỏi phải có đúng 4 đáp án tiếng Anh",
      },
    },
  },
  { _id: false }
);

const QuizQuestionSchema = new Schema<IQuizQuestion>(
  {
    question: {
      type: BilingualTextSchema,
      required: true,
    },
    options: {
      type: BilingualListSchema,
      required: true,
    },
    correctIndex: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
    },
    explanation: {
      type: BilingualTextSchema,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
    relatedType: {
      type: String,
      enum: ["heritage", "vigiam"],
      default: "heritage",
    },
    relatedId: {
      type: Schema.Types.ObjectId,
      default: null,
    },
    relatedTitle: {
      type: String,
      default: "Di sản Hà Tĩnh",
    },
  },
  {
    timestamps: true,
  }
);

const QuizQuestion: Model<IQuizQuestion> =
  mongoose.models.QuizQuestion ||
  mongoose.model<IQuizQuestion>("QuizQuestion", QuizQuestionSchema);

export default QuizQuestion;
