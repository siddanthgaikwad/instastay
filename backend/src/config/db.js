import mongoose from "mongoose";

let connectionPromise;

export const connectToDb = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!connectionPromise) {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            throw new Error("MONGODB_URI is not configured");
        }

        connectionPromise = mongoose.connect(uri, {
            serverSelectionTimeoutMS: 10000,
        }).then(() => {
            console.log("MongoDb has been connected.");
            return mongoose.connection;
        }).catch((error) => {
            connectionPromise = undefined;
            console.log(`ERROR : ${error}`);
            throw error;
        });
    }

    return connectionPromise;
};
