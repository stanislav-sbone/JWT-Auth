import jwt from 'jsonwebtoken'

export const generateAccessToken = (id: string, username: string, roles: string[]): string => {

    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET не установлен в .env файле');
    }

    const payload = {
        userId: id,
        username,
        roles
    }

    return jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '24h'})
} 