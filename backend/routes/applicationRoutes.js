const express = require('express');
const router = express.Router();

const {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  getStats
} = require('../controllers/applicationController');
router.get('/test', (req, res) => {
  res.send('Application routes are working!');
});
// Statistics
router.get('/stats', getStats);

// Get all and create applications
router.route('/')
  .get(getApplications)
  .post(createApplication);

// Get, update and delete one application
router.route('/:id')
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);

module.exports = router;