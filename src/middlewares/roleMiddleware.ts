import type { NextFunction, Request, Response } from 'express';

export const roleMiddleware = (allowedRoles: string[]) => {
  return function (req: Request, res: Response, next: NextFunction) {
    if (req.method === 'OPTIONS') {
      return next();
    }

    if (!req.user) {
      return res
        .status(401)
        .json({ message: 'Пользователь не аутентифицирован' });
    }

    const hasRole = req.user.roles.some((role) => allowedRoles.includes(role));

    if (!hasRole) {
      return res.status(403).json({ message: 'Недостаточно прав доступа' });
    }

    next();
  };
};
