const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: String,
    age: Number,
    gender: String,
    address: String
});

module.exports = mongoose.model("Patient", patientSchema);