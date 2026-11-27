import { createHash } from "node:crypto";

/** Version-5-shaped UUID derived from stable fixture keys, so upserts never duplicate rows. */
export function stableUuid(...parts: string[]): string {
  const digest = createHash("sha256")
    .update(parts.join("|"))
    .digest("hex")
    .slice(0, 32);

  return [
    digest.slice(0, 8),
    digest.slice(8, 12),
    `5${digest.slice(13, 16)}`,
    `8${digest.slice(17, 20)}`,
    digest.slice(20, 32),
  ].join("-");
}

export const studentId = (key: string): string => stableUuid("student", key);
export const courseId = (code: string): string => stableUuid("course", code);
export const offeringId = (key: string): string => stableUuid("offering", key);
export const examId = (offeringKey: string, index: number): string =>
  stableUuid("exam", offeringKey, String(index + 1));
export const enrollmentId = (studentKey: string, offeringKey: string): string =>
  stableUuid("enrollment", studentKey, offeringKey);

export const studentEmail = (key: string): string =>
  `${key.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@seed.academy.test`;

export const examTitle = (offeringKey: string, index: number): string =>
  `E${index + 1} · ${offeringKey}`;
