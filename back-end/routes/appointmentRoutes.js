const express = require('express');
const { createAppointment, getAppointmentById } = require('../controllers/appointmentController');
const router = express.Router();

router.post('/', createAppointment);
router.get('/:id', getAppointmentById);

module.exports = router;
