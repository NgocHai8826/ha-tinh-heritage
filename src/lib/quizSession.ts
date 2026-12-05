import crypto from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

export interface ShuffledQuestionMeta {
  questionId: string;
  /** optionOrder[shuffledIdx] = originalIdx (0..3) */
  optionOrder: number[];
}

export interface QuizSessionPayload {
  userId: string;
  roundId: string;
  items: ShuffledQuestionMeta[];
}

function getQuizSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ??
    "dev-only-ha-tinh-heritage-fallback-secret-change-in-env-local";
  return new TextEncoder().encode(`quiz:${secret}`);
}

/**
 * Thuật toán xáo trộn Fisher-Yates chuẩn O(n) dùng crypto.randomInt
 * để đảm bảo mỗi lượt chơi của từng user có thứ tự câu hỏi và đáp án độc bản.
 */
export function fisherYatesShuffle<T>(input: readonly T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

export async function signQuizSession(
  payload: QuizSessionPayload
): Promise<string> {
  return new SignJWT({
    userId: payload.userId,
    roundId: payload.roundId,
    items: payload.items,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(getQuizSecret());
}

export async function verifyQuizSession(
  token: string
): Promise<QuizSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getQuizSecret());
    if (
      typeof payload.userId !== "string" ||
      typeof payload.roundId !== "string" ||
      !Array.isArray(payload.items)
    ) {
      return null;
    }
    return {
      userId: payload.userId,
      roundId: payload.roundId,
      items: payload.items as ShuffledQuestionMeta[],
    };
  } catch {
    return null;
  }
}
