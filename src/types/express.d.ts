import { Request } from 'express';

export interface JWTPayload {
  userId: string;
  username: string;
  roles: string[];
}

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}
