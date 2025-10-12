// File: backend/controllers/doctorController.js

const Doctor = require('../models/Doctor');

// @desc    Get all doctors
// @route   GET /api/doctors
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({});
    res.json(doctors);
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new doctor
// @route   POST /api/doctors
const createDoctor = async (req, res) => {
  try {
    const { name, specialization, image } = req.body;
    const doctor = await Doctor.create({ name, specialization, image });
    res.status(201).json(doctor);
  } catch (error) {
    res.status(400).json({ message: 'Invalid doctor data' });
  }
};

// Make sure to export both functions
module.exports = {
  getDoctors,
  createDoctor,
};