import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Doctor from '../models/doctor.model.js';

dotenv.config();

const seedDoctors = [
  {
    name: "Dr. John Smith",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    workingHours: {
      start: "09:00",  // Fixed start time
      end: "17:00"     // Fixed end time
    },
    slotDuration: 20,  // Fixed 20-minute slots
    breaks: [
      { day: "Monday", start: "13:00", end: "14:00" },     // Mandatory lunch break
      { day: "Tuesday", start: "13:00", end: "14:00" },    // Mandatory lunch break
      { day: "Wednesday", start: "13:00", end: "14:00" },  // Mandatory lunch break
      { day: "Thursday", start: "13:00", end: "14:00" },   // Mandatory lunch break
      { day: "Friday", start: "13:00", end: "14:00" }      // Mandatory lunch break
    ]
  },
  {
    name: "Dr. Sarah Johnson",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    workingHours: {
      start: "09:00",
      end: "17:00"
    },
    slotDuration: 20,
    breaks: [
      { day: "Monday", start: "13:00", end: "14:00" },
      { day: "Tuesday", start: "13:00", end: "14:00" },
      { day: "Wednesday", start: "13:00", end: "14:00" },
      { day: "Thursday", start: "13:00", end: "14:00" },
      { day: "Friday", start: "13:00", end: "14:00" }
    ]
  },
  {
    name: "Dr. Michael Chen",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    workingHours: {
      start: "09:00",
      end: "17:00"
    },
    slotDuration: 20,
    breaks: [
      { day: "Monday", start: "13:00", end: "14:00" },
      { day: "Tuesday", start: "13:00", end: "14:00" },
      { day: "Wednesday", start: "13:00", end: "14:00" },
      { day: "Thursday", start: "13:00", end: "14:00" },
      { day: "Friday", start: "13:00", end: "14:00" }
    ]
  },
  {
    name: "Dr. Emily Rodriguez",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    workingHours: {
      start: "09:00",
      end: "17:00"
    },
    slotDuration: 20,
    breaks: [
      { day: "Monday", start: "13:00", end: "14:00" },
      { day: "Tuesday", start: "13:00", end: "14:00" },
      { day: "Wednesday", start: "13:00", end: "14:00" },
      { day: "Thursday", start: "13:00", end: "14:00" },
      { day: "Friday", start: "13:00", end: "14:00" }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://narsijangid01:12345678nj@cluster0.x8tzdfv.mongodb.net/appointmentapp?retryWrites=true&w=majority&appName=Cluster0');
    
    // Clear existing doctors
    await Doctor.deleteMany({});
    
    // Insert seed data
    await Doctor.insertMany(seedDoctors);
    
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();