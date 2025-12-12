export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  currency: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthUser {
  userId: string;
  email: string;
  name: string;
}