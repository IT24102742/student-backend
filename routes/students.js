const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// 1. සියලුම ශිෂ්‍යයන් ලබා ගැනීම (Read)
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. අලුත් ශිෂ්‍යයෙක් ඇතුළත් කිරීම (Create)
router.post('/add', async (req, res) => {
    const student = new Student({
        name: req.body.name,
        studentID: req.body.studentID,
        course: req.body.course,
        age: req.body.age
    });

    try {
        const newStudent = await student.save();
        res.status(201).json(newStudent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;