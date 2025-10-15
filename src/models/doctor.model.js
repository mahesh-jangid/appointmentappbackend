import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  workingDays: {
    type: [String],
    required: true,
    default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    validate: {
      validator: function(days) {
        const validDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        return days.every(day => validDays.includes(day));
      },
      message: 'Working days must be Monday through Friday only'
    }
  },
  workingHours: {
    start: {
      type: String,
      required: true,
      default: '09:00',
      validate: {
        validator: function(v) {
          return v === '09:00';
        },
        message: 'Working hours must start at 09:00'
      }
    },
    end: {
      type: String,
      required: true,
      default: '17:00',
      validate: {
        validator: function(v) {
          return v === '17:00';
        },
        message: 'Working hours must end at 17:00'
      }
    },
  },
  slotDuration: {
    type: Number,
    required: true,
    default: 20,
    validate: {
      validator: function(v) {
        return v === 20;
      },
      message: 'Slot duration must be 20 minutes'
    }
  },
  breaks: {
    type: [{
      day: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        required: true
      },
      start: {
        type: String,
        default: '13:00',
        validate: {
          validator: function(v) {
            return v === '13:00';
          },
          message: 'Break must start at 13:00'
        }
      },
      end: {
        type: String,
        default: '14:00',
        validate: {
          validator: function(v) {
            return v === '14:00';
          },
          message: 'Break must end at 14:00'
        }
      }
    }],
    validate: {
      validator: function(breaks) {
        const requiredDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        return requiredDays.every(day => 
          breaks.some(b => b.day === day && b.start === '13:00' && b.end === '14:00')
        );
      },
      message: 'Each working day must have a lunch break from 13:00 to 14:00'
    }
  }
});

const Doctor = mongoose.model('Doctor', doctorSchema);

export default Doctor;