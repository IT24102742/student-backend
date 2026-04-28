const mongoose = require('mongoose');

// Schema එක නිර්මාණය කිරීම
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true // අනවශ්‍ය හිස්තැන් (spaces) ඉවත් කිරීමට
    },
    studentID: {
        type: String,
        required: true,
        unique: true, // එකම ID එක දෙන්නෙකුට තිබිය නොහැක
        trim: true
    },
    course: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 1 // වයස අවම වශයෙන් 1ක් විය යුතුය
    }
}, { 
    timestamps: true // දත්ත ඇතුළත් කළ වෙලාව සහ වෙනස් කළ වෙලාව (createdAt, updatedAt) ඉබේම සැකසේ
});

// Model එක Export කිරීම
const Student = mongoose.model('Student', studentSchema);
module.exports = Student;