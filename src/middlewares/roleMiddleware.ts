import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const roleMiddleware = (allowedRoles: string[]) => {
    return function (req: Request, res: Response, next: NextFunction) {
        if (req.method === 'OPTIONS') {
            next()
        }

        try {
            const token = req.headers.authorization?.split(' ')[1]
            if (!token) {
                return res.status(401).json({ message: 'Нет доступа' });
            }
            const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
                userId: string;
                username: string;
                roles: string[];
                iat?: number;
                exp?: number;
            };
            
            const hasRole = decoded.roles.some(role => allowedRoles.includes(role));

            if (!hasRole) {
                return res.status(401).json({ message: 'Нет доступа' });
            }

            next()
        } catch (error) {
            console.error(error)
            return res.status(401).json({ message: 'Нет доступа' });
        }
    }
}