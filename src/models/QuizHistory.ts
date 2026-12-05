import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface QuizAnswerRecord {
  questionId: mongoose.Types.ObjectId;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface IQuizHistory extends Document {
  userId: mongoose.Types.ObjectId;
  userName: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationSeconds: number;
  answers: QuizAnswerRecord[];
  completedAt: Date;
}

const QuizAnswerRecordSchema = new Schema<QuizAnswerRecord>(
  {
    questionId: {
      type: Schema.Types.ObjectId,
      ref: "QuizQuestion",
      required: true,
    },
    selectedIndex: { type: Number, required: true },
    isCorrect: { type: Boolean, required: true },
  },
  { _id: false }
);

const QuizHistorySchema = new Schema<IQuizHistory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    score: {
      type: Number,
      required: true,
      index: true,
    },
    correctCount: {
      type: Number,
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    durationSeconds: {
      type: Number,
      required: true,
      default: 0,
    },
    answers: {
      type: [QuizAnswerRecordSchema],
      default: [],
    },
    completedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: false,
  }
);

const QuizHistory: Model<IQuizHistory> =
  mongoose.models.QuizHistory ||
  mongoose.model<IQuizHistory>("QuizHistory", QuizHistorySchema);

export default QuizHistory;
