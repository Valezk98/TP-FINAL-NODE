import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { setServers } from 'node:dns/promises';

setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const DB = process.env.MONGODB_URI

export default async function connectDB(){
    try {
        await mongoose.connect(DB);

        console.log('Conexión exitosa!')
    } catch (error) {
        console.log(`Error de conexión: ${error}`)
    }
}

// Acá se hace la conexión con la base de datos con mongoose, connectDB se exporta a app.mjs