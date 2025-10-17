const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        min: 5,
        max: 30
    },
    email: {
        type: String,
        required: true,
        unique: true
    }
});

module.exports = mongoose.model("User", userSchema);