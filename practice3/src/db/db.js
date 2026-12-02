const mongoose = require('mogoose');

async function connectDB(){
    await mongoose.connect("");

    console.log("MongoDB connected");
}

module.exports = connectDB;

