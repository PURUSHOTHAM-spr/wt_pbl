// File: backend/controllers/appointmentController.js

const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Public
const createAppointment = async (req, res) => {
  try {
    const { patientName, email, doctor, appointmentDate, reason } = req.body;

    if (!patientName || !email || !doctor || !appointmentDate) {
      return res.status(400).json({ message: 'Please fill all required fields.' });
    }
    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({ message: 'Doctor not found.' });
    }

    const newAppointment = await Appointment.create({
      patientName, email, doctor, appointmentDate, reason,
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      data: newAppointment,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while booking appointment.' });
  }
};

module.exports = { createAppointment };