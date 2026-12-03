import type { Timestamp } from "firebase/firestore";

export type InviteStatus = "pending" | "consumed" | "expired" | "revoked";

export interface Invite {
  budgetId: string;
  budgetName: string;
  invitedByUid: string;
  invitedByName: string;
  invitedEmail: string;
  status: InviteStatus;
  createdAt: Timestamp;
  expiresAt: Timestamp;
  consumedByUid: string | null;
  consumedAt: Timestamp | null;
}
