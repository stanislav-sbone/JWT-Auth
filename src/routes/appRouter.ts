import Router, { Express } from 'express';
import authController from '../controllers/authController';
import { check } from 'express-validator';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';

const router: Express = Router();

router.post(
  '/registration',
  check('username', 'Имя пользователя не может быть пустым').notEmpty(),
  check(
    'password',
    'Пароль должен быть не менее 6 и не более 20 символов'
  ).isLength({ min: 6, max: 20 }),
  authController.registration
);

router.post(
  '/login',
  check('username', 'Имя пользователя не может быть пустым').notEmpty(),
  check('password', 'Пароль обязателен').notEmpty(),
  authController.login
);

router.get(
  '/users',
  authMiddleware,
  roleMiddleware(['ADMIN']),
  authController.getUsers
);

export default router;
