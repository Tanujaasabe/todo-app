const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:27017/TODO");
const Todo = mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    msg: {
        type: String,
        required: true
    },


});
module.exports = mongoose.model("todo", Todo);