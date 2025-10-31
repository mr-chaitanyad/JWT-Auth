const mongoose = require("mongoose")

const MONGO_URL = process.env.MONGO_URI;
const connectDB = async() =>{
    console.log(MONGO_URL)
    await mongoose.connect(MONGO_URL);
    console.log("Mongo DB connected");
}

module.exports = connectDB;