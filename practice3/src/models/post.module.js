const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    name: String,
    Skills: String
})

const postModel = mongoose.models('post', postSchema);

module.exports = postModel;