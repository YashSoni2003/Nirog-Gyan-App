// backend/routes/doctorRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllDoctors,
  getDoctorById,
} = require('../controllers/doctorsController'); // ✅ correct


router.get('/', getAllDoctors);
router.get('/:id', getDoctorById);

module.exports = router;
