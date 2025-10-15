// Helper function to convert time string to minutes
export const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

// Helper function to convert minutes to time string
export const minutesToTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};

// Check if a time slot conflicts with breaks
export const isInBreakTime = (time, breaks, day) => {
  const timeInMinutes = timeToMinutes(time);
  
  return breaks.some(breakPeriod => {
    if (breakPeriod.day !== day) return false;
    const breakStart = timeToMinutes(breakPeriod.start);
    const breakEnd = timeToMinutes(breakPeriod.end);
    return timeInMinutes >= breakStart && timeInMinutes < breakEnd;
  });
};

// Generate available time slots for a specific day
export const generateTimeSlots = (doctor, date) => {
  const day = date.toLocaleString('en-US', { weekday: 'long' });
  
  // Check if doctor works on this day
  if (!doctor.workingDays.includes(day)) {
    return [];
  }

  const slots = [];
  const startMinutes = timeToMinutes(doctor.workingHours.start);
  const endMinutes = timeToMinutes(doctor.workingHours.end);
  
  for (let time = startMinutes; time + doctor.slotDuration <= endMinutes; time += doctor.slotDuration) {
    const slotTime = minutesToTime(time);
    
    // Skip slots that fall in break times
    if (!isInBreakTime(slotTime, doctor.breaks, day)) {
      slots.push({
        start: slotTime,
        end: minutesToTime(time + doctor.slotDuration)
      });
    }
  }
  
  return slots;
};

// Find next available slot
export const findNextAvailableSlot = (doctor, date, bookedSlots) => {
  const availableSlots = generateTimeSlots(doctor, date);
  
  // Filter out booked slots
  const freeSlots = availableSlots.filter(slot => {
    return !bookedSlots.some(bookedSlot => 
      bookedSlot.startTime === slot.start && bookedSlot.endTime === slot.end
    );
  });
  
  return freeSlots.length > 0 ? freeSlots[0] : null;
};