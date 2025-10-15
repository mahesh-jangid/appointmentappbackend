import express from 'express';
import { body } from 'express-validator';
import { createAppointment, getAppointments, getAppointmentById, updateAppointment, deleteAppointment } from '../controllers/appointment.js';

const router = express.Router();

// Get all appointments or filter by doctor/date
router.get('/', getAppointments);

// Get a specific appointment
router.get('/:id', getAppointmentById);

// Create a new appointment
router.post('/',
  [
    body('doctor').isMongoId().withMessage('Valid doctor ID is required'),
    body('patientName').trim().notEmpty().withMessage('Patient name is required'),
    body('patientEmail').isEmail().withMessage('Valid email is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('slot').isObject().withMessage('Slot must be an object'),
    body('slot.start').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Invalid start time format'),
    body('slot.end').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Invalid end time format')
  ],
  createAppointment
);

// Update an appointment
router.put('/:id', updateAppointment);

// Delete an appointment
router.delete('/:id', deleteAppointment);

export default router;