import mongoose from "mongoose";

export async function connectDb() {
    try
    {
        const connectionString = process.env.MONGO_URI;
        await mongoose.connect(connectionString);
        console.log("Database connected and running.");

    }
    catch(err)
    {
        console.log(`Error while connecting to the database\n${err}`);
    }
}