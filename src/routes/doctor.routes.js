import express from 'express';
import { getDoctors, getAvailableSlots } from '../controllers/doctor.controller.js';

const router = express.Router();

router.get('/', getDoctors);
router.get('/available-slots', getAvailableSlots);

export default router;