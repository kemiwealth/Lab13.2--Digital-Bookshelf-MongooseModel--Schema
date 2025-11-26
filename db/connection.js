
const mongoose = require('mongoose')

const dotenv = require('dotenv')

// dotenv.config()

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("YAY, CONNECTED TO DB");
        
    } catch (error) {
        console.log("oh no, connection to DB failed");
        
    }
}

module.exports = {connectDB}