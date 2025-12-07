import bcrypt from 'bcrypt'
import Role from "../models/Role";
import User from "../models/User";
import { generateAccessToken } from '../utils/generateToken';

class AuthService {
    async registerUser(username: string, password: string) {
        const existUser = await User.findOne({username})
        if (existUser) {
            throw new Error('Пользователь с таким именем уже зарегистрирован')
        }

        const hashedPassword = await bcrypt.hash(password, 7)

        const userRole = await Role.findOne({value: 'USER'})
        if (!userRole) {
            throw new Error('Роль USER не найдена в системе')
        }

        const user = new User({
            username,
            password: hashedPassword,
            roles: [userRole.value]
        })

        await user.save()

        return {
            message: 'Пользовательно успешно зарегистрирован',
            userId: user._id
        }
    }

    async loginUser(username: string, password: string) {
        const user = await User.findOne({username})
        if (!user) {
            throw new Error('Пользователя с таким именем не существует')
        }

        const isCorrectPassword = await bcrypt.compare(password, user.password)
        if (!isCorrectPassword) {
            throw new Error('Введен неверный пароль')
        }

        const token = generateAccessToken(user._id.toString(), username, user.roles)
        
        return {
            message: 'Вы успешно вошли в систему',
            token,
            user: {
                userId: user._id,
                username: user.username,
                roles: user.roles
            }
        }
    }

    async getAllUsers() {
        const users = await User.find()

        return users
    }
}

export default new AuthService();
