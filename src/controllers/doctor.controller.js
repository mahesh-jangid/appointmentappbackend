import Doctor from '../models/doctor.model.js';
import Appointment from '../models/appointment.model.js';
import { generateTimeSlots, findNextAvailableSlot } from '../utils/slotCalculations.js';

export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;
    
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const queryDate = new Date(date);
    
    // Get existing appointments for the date
    const appointments = await Appointment.find({
      doctorId,
      date: {
        $gte: new Date(queryDate.setHours(0, 0, 0)),
        $lt: new Date(queryDate.setHours(23, 59, 59)),
      },
    });

    const availableSlots = generateTimeSlots(doctor, queryDate)
      .filter(slot => {
        return !appointments.some(apt => 
          apt.startTime === slot.start && apt.endTime === slot.end
        );
      });

    res.json(availableSlots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};