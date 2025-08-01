const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            max: 30
        },
        description: {
            type: String,
            min: 30,
            max: 100,
        }
    }
)

const category = mongoose.model('Categories', categorySchema);

module.exports = category;