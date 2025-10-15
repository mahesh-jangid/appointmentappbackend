import Appointment from '../models/appointment.model.js';
import Doctor from '../models/doctor.model.js';
import { findNextAvailableSlot } from '../utils/slotCalculations.js';

export const createAppointment = async (req, res) => {
  try {
    const { doctorId, patientName, date, startTime, endTime } = req.body;

    // Check for existing appointments at the same time
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date,
      startTime,
      status: 'scheduled'
    });

    if (existingAppointment) {
      // Find next available slot
      const doctor = await Doctor.findById(doctorId);
      const bookedSlots = await Appointment.find({
        doctorId,
        date,
        status: 'scheduled'
      });
      
      const nextSlot = findNextAvailableSlot(doctor, new Date(date), bookedSlots);
      
      return res.status(409).json({
        message: 'Slot already booked',
        suggestedSlot: nextSlot
      });
    }

    const appointment = new Appointment({
      doctorId,
      patientName,
      date,
      startTime,
      endTime
    });

    const savedAppointment = await appointment.save();
    res.status(201).json(savedAppointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const { doctorId, date } = req.query;
    
    const query = {};
    if (doctorId) query.doctorId = doctorId;
    if (date) {
      const queryDate = new Date(date);
      query.date = {
        $gte: new Date(queryDate.setHours(0, 0, 0)),
        $lt: new Date(queryDate.setHours(23, 59, 59)),
      };
    }

    const appointments = await Appointment.find(query)
      .populate('doctorId', 'name')
      .sort({ date: 1, startTime: 1 });
      
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};