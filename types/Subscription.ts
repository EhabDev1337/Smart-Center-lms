export interface Subscription {
  id: string;

  studentId: string;

  teacherId: string;

  paymentStatus: "pending" | "paid";

  expiresAt: string;
}