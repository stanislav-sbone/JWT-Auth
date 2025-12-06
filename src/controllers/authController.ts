import type { Request, Response } from 'express';
import User from '../models/User';
import Role from '../models/Role'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import { validationResult } from 'express-validator';
import { generateAccessToken } from '../utils/generateToken';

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

            const existUser = await User.findOne({username})
            if (existUser) {
                return res.status(400).json({message: 'Пользователь с таким именем уже зарегистрирован'})
            }

            const hashPassword = bcrypt.hashSync(password, 7)

            const userRole = await Role.findOne({value: "USER"})
            if (!userRole) {
                return res.status(500).json({ 
                    message: 'Роль USER не найдена в системе' 
                });
            }

            const user = new User({username, password: hashPassword, roles: [userRole.value]})
            await user.save()

            return res.status(201).json({message: 'Пользователь успешно зарегистрирован'})

        } catch (error) {
            console.error('Registration error:', error);
            
            if (error instanceof Error) {
                return res.status(500).json({ 
                    message: `Ошибка регистрации: ${error.message}` 
                });
            }
            
            return res.status(500).json({ 
                message: 'Неизвестная ошибка при регистрации' 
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

            const user = await User.findOne({username})
            if (!user) {
                return res.status(400).json({message: 'Пользователя с таким именем не существует'})
            }

            const isCorrectPassword = bcrypt.compareSync(password, user.password)
            if (!isCorrectPassword) {
                return res.status(400).json({message: 'Введен неверный пароль'})
            }

            const token = generateAccessToken(user._id.toString(), username, user.roles)

            return res.status(200).json({message: 'Вы успешно вошли в систему', token, user: {userId: user._id, username}})

        } catch (error) {
            console.error('Login error:', error);
            
            if (error instanceof Error) {
                return res.status(500).json({
                    message: `Ошибка входа: ${error.message}`
                });
            }
            
            return res.status(500).json({
                message: 'Неизвестная ошибка при входе'
            });
        }
    }

    async getUsers(req: Request, res: Response) {
        try {
            const users = await User.find()

            res.status(200).json({message: 'Сервер работает', users})
        } catch (error) {
            res.status(400).json("Произошла какая то ошибка")
        }
    }
}

export default new authContoller();