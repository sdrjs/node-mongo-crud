import { MongoClient } from 'mongodb';

const DB_URL = process.env.DB_URL ?? "mongodb://127.0.0.1:27017/";
const mongoClient = new MongoClient(DB_URL);

export async function connectDB() {
    await mongoClient.connect();

    return mongoClient.db('usersdb');
}

export async function disconnectDB() {
    await mongoClient.close();
}