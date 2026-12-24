
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true
    },
    location: {
      type: String,
      trim: true,
      default: ''
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
      default: 'Full-time'
    },
    appliedDate: {
      type: Date,
      default: Date.now
    },
    deadline: {
      type: Date,
      default: null
    },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
      default: 'Applied'
    },
    notes: {
      type: String,
      trim: true,
      default: ''
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
