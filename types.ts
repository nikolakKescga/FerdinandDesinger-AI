export type UserPlan = 'free' | 'pro';

export interface User {
  email: string;
  plan: UserPlan;
  role: 'user' | 'admin';
  isBanned: boolean;
  credits: number;
  lastCreditUpdate: string; // ISO String
}
