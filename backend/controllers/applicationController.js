
const Application = require('../models/Application');

// GET all applications
exports.getApplications = async (req, res, next) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};

// GET application by ID
exports.getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.status(200).json(application);
  } catch (error) {
    next(error);
  }
};

// CREATE application
exports.createApplication = async (req, res, next) => {
  try {
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

// UPDATE application
exports.updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.status(200).json(application);
  } catch (error) {
    next(error);
  }
};

// DELETE application
exports.deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.status(200).json({ message: 'Application deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// GET application statistics
exports.getStats = async (req, res, next) => {
  try {
    const total = await Application.countDocuments();
    const applied = await Application.countDocuments({ status: 'Applied' });
    const interviews = await Application.countDocuments({ status: 'Interview' });
    const selected = await Application.countDocuments({ status: 'Selected' });
    const rejected = await Application.countDocuments({ status: 'Rejected' });

    res.status(200).json({
      total,
      applied,
      interviews,
      selected,
      rejected
    });
  } catch (error) {
    next(error);
  }
};
