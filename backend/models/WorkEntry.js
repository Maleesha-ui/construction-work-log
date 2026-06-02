const mongoose = require('mongoose');

// Define work entry schema with validation
const workEntrySchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },
    workType: {
      type: String,
      required: true,
      minlength: 2,
    },
    volume: {
      type: Number,
      required: true,
      min: 0.01,
    },
    unit: {
      type: String,
      required: true,
    },
    performer: {
      type: String,
      required: true,
      minlength: 3,
    },
  },
  { timestamps: true }
);

// Create and export WorkEntry model
module.exports = mongoose.model('WorkEntry', workEntrySchema);
