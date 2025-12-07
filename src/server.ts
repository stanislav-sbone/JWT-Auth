import mongoose from 'mongoose';
import app from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Проверка переменных окружения перед запуском сервера
const validateEnv = () => {
  const requiredVars = ['MONGODB_URL', 'JWT_SECRET'];
  const missingVars = requiredVars.filter((varName) => !process.env[varName]);

  if (missingVars.length > 0) {
    console.error(
      `Отсутствуют обязательные переменные окружения: ${missingVars.join(', ')}`
    );
    process.exit(1);
  }
};

const start = async () => {
  validateEnv();
  const MONGODB_URL = String(process.env.MONGODB_URL);

  try {
    await mongoose.connect(MONGODB_URL);
    app.listen(PORT, () => {
      console.log(`Server was running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Ошибка при запуске сервера:', error);
    process.exit(1);
  }
};

start();
