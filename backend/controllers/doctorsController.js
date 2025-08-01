// backend/controllers/doctorController.js
const path = require('path');
const fs = require('fs');

// Absolute path to frontend's doctors.json file
const doctorsFilePath = path.join(__dirname, '../../frontend/data/doctors.json');

// Utility to read and parse doctors.json
const getDoctors = () => {
  const fileContent = fs.readFileSync(doctorsFilePath, 'utf-8');
  return JSON.parse(fileContent);
};

exports.getAllDoctors = (req, res) => {
  try {
    const doctors = getDoctors();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load doctors data' });
  }
};

exports.getDoctorById = (req, res) => {
  try {
    const doctors = getDoctors();
    const doctor = doctors.find((d) => d.id === req.params.id);
    if (doctor) {
      res.json(doctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve doctor' });
  }
};
