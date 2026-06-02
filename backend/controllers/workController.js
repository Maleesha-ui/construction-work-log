const WorkEntry = require('../models/WorkEntry');

// Predefined work types for reference
const WORK_TYPES = [
  'Partition masonry',
  'Formwork installation',
  'Concrete pouring',
  'Rebar tying',
  'Plastering',
];

// Check if date is in the future
const isFutureDate = (value) => {
  if (!value) return false;
  const date = new Date(value);
  const now = new Date();
  now.setHours(23, 59, 59, 999);
  return date > now;
};

// Get available work types
const getWorkTypes = async (req, res) => {
  res.json(WORK_TYPES);
};

// Get all work entries with optional date filtering and sorting
const getWorkEntries = async (req, res) => {
  try {
    const { from, to, sort } = req.query;
    const filter = {};

    // Apply date range filter if provided
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) {
        const toDate = new Date(to);
        toDate.setHours(23, 59, 59, 999);
        filter.date.$lte = toDate;
      }
    }

    // Sort by date (latest or oldest first)
    const sortOrder = sort === 'oldest' ? 1 : -1;
    const entries = await WorkEntry.find(filter).sort({ date: sortOrder, createdAt: -1 });

    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch work entries', error: error.message });
  }
};

// Create a new work entry
const createWorkEntry = async (req, res) => {
  try {
    // Validate that date is not in the future
    if (isFutureDate(req.body.date)) {
      return res.status(400).json({ message: 'Date cannot be in the future' });
    }

    const entry = await WorkEntry.create(req.body);
    res.status(201).json(entry);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create entry', error: error.message });
  }
};

// Update an existing work entry
const updateWorkEntry = async (req, res) => {
  try {
    // Remove fields that shouldn't be updated
    const updateData = { ...req.body };
    delete updateData._id;
    delete updateData.createdAt;
    delete updateData.updatedAt;

    // Validate that date is not in the future
    if (updateData.date && isFutureDate(updateData.date)) {
      return res.status(400).json({ message: 'Date cannot be in the future' });
    }

    const updated = await WorkEntry.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update entry', error: error.message });
  }
};

// Delete a work entry
const deleteWorkEntry = async (req, res) => {
  try {
    const deleted = await WorkEntry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete entry', error: error.message });
  }
};

module.exports = {
  getWorkEntries,
  createWorkEntry,
  updateWorkEntry,
  deleteWorkEntry,
  getWorkTypes,
};
