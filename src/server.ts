import mongoose from 'mongoose';
import app from './app';
import dotenv from 'dotenv';

dotenv.config()

const PORT = process.env.PORT || 5000;

const start = async () => {
    const MONGODB_URL = String(process.env.MONGODB_URL)
    try {
        await mongoose.connect(MONGODB_URL)
        app.listen(PORT, () => {
            console.log(`Server was running on port ${PORT}`)
        })
    } catch (error) {
        console.log(error)
    }
}

start()