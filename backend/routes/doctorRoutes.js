// File: backend/routes/doctorRoutes.js

const express = require('express');
const router = express.Router();

// Import BOTH functions from the controller
const {
  getDoctors,
  createDoctor
} = require('../controllers/doctorController');

// Define the GET and POST routes
router.route('/')
  .get(getDoctors)
  .post(createDoctor);

module.exports = router;