import type { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import authService from '../services/authService';

class authContoller {
    async registration(req: Request, res: Response) {
        try {
            const errors = validationResult(req)
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    message: 'Ошибка при регистрации', errors
                });
            }

            const {username, password} = req.body;

            if (!username || !password) {
                return res.status(400).json({
                    message: 'Имя пользователя и пароль обязательны'
                });
            }

            const result = await authService.registerUser(username, password)

            return res.status(200).json(result)

        } catch (error) {
            console.error('Registration error:', error);

            return res.status(400).json({
                message: error instanceof Error ? error.message : 'Ошибка регистрации'
            });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const {username, password} = req.body;

            if (!username || !password) {
                return res.status(400).json({
                    message: 'Имя пользователя и пароль обязательны'
                });
            }

            const result = await authService.loginUser(username, password)

            return res.status(200).json(result)

        } catch (error) {
            console.error('Login error:', error);

            return res.status(400).json({
                message: error instanceof Error ? error.message : 'Ошибка входа'
            });
        }
    }

    async getUsers(req: Request, res: Response) {
        try {
            const users = await authService.getAllUsers()

            res.status(200).json({message: 'Сервер работает', users})
        } catch (error) {
            console.error(error);

            return res.status(400).json({
                message: 'Произошла ошибка при получении пользователей'
            });
        }
    }
}

export default new authContoller();