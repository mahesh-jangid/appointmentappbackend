import express from 'express';
import { body } from 'express-validator';
import { getDoctors, getDoctorById, createDoctor, updateDoctor, deleteDoctor } from '../controllers/doctor.js';

const router = express.Router();

// Get all doctors
router.get('/', getDoctors);

// Get a specific doctor
router.get('/:id', getDoctorById);

// Create a new doctor
router.post('/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('workingDays').isArray().withMessage('Working days must be an array'),
    body('workingHours').isObject().withMessage('Working hours must be an object'),
    body('workingHours.start').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Invalid start time format'),
    body('workingHours.end').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Invalid end time format'),
    body('slotDuration').isInt({ min: 10, max: 60 }).withMessage('Slot duration must be between 10 and 60 minutes')
  ],
  createDoctor
);

// Update a doctor
router.put('/:id', updateDoctor);

// Delete a doctor
router.delete('/:id', deleteDoctor);

export default router;