
import { useState, useEffect } from 'react';
import './App.css';

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getStats
} from './services/api';

const initialForm = {
  companyName: '',
  jobRole: '',
  location: '',
  jobType: 'Full-time',
  appliedDate: new Date().toISOString().split('T')[0],
  deadline: '',
  status: 'Applied',
  notes: ''
};

function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interviews: 0,
    selected: 0,
    rejected: 0
  });

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load applications and statistics
  const fetchData = async () => {
    try {
      setError('');

      const [applicationsResponse, statsResponse] =
        await Promise.all([getApplications(), getStats()]);

      setApplications(applicationsResponse.data);
      setStats(statsResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load applications. Check your backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Add or update an application
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError('');

      const applicationData = {
        ...formData,
        companyName: formData.companyName.trim(),
        jobRole: formData.jobRole.trim(),
        location: formData.location.trim(),
        notes: formData.notes.trim(),
        deadline: formData.deadline || null
      };

      if (editingId) {
        await updateApplication(editingId, applicationData);
        alert('Application updated successfully!');
      } else {
        await createApplication(applicationData);
        alert('Application added successfully!');
      }

      setFormData({
        ...initialForm,
        appliedDate: new Date().toISOString().split('T')[0]
      });

      setEditingId(null);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save application.'
      );
    }
  };

  // Load application details into the form for editing
  const handleEdit = (app) => {
    setEditingId(app._id);

    setFormData({
      companyName: app.companyName || '',
      jobRole: app.jobRole || '',
      location: app.location || '',
      jobType: app.jobType || 'Full-time',
      appliedDate: app.appliedDate
        ? new Date(app.appliedDate).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0],
      deadline: app.deadline
        ? new Date(app.deadline).toISOString().split('T')[0]
        : '',
      status: app.status || 'Applied',
      notes: app.notes || ''
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      ...initialForm,
      appliedDate: new Date().toISOString().split('T')[0]
    });
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmed) return;

    try {
      setError('');
      await deleteApplication(id);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete application.'
      );
    }
  };

  // Search applications
  const filteredApplications = applications.filter((app) =>
    `${app.companyName} ${app.jobRole} ${app.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Format dates
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-IN');
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2 className="logo">CareerTrack</h2>
        <p className="sidebar-subtitle">Your career companion</p>

        <nav>
          <a className="nav-link active" href="#dashboard">
            Dashboard
          </a>
          <a className="nav-link" href="#applications">
            My Applications
          </a>
        </nav>

        <div className="sidebar-footer">
          Track your dreams. Build your future.
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header" id="dashboard">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your job search overview.</p>
          </div>
          <div className="profile">CT</div>
        </header>

        {/* Dashboard statistics */}
        <section className="stats-container">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{stats.total}</h2>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{stats.applied}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{stats.interviews}</h2>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{stats.selected}</h2>
          </div>
        </section>

        {/* Application form */}
        <section className="form-section">
          <h2>
            {editingId ? 'Edit Application' : 'Add New Application'}
          </h2>

          <form onSubmit={handleSubmit} className="application-form">

            <input
              type="text"
              name="companyName"
              placeholder="Company Name"
              value={formData.companyName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="jobRole"
              placeholder="Job Role"
              value={formData.jobRole}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
            />

            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>

            <div className="date-field">
              <label htmlFor="appliedDate">Applied Date</label>
              <input
                type="date"
                id="appliedDate"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="date-field">
              <label htmlFor="deadline">Application Deadline</label>
              <input
                type="date"
                id="deadline"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
              />
            </div>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <textarea
              name="notes"
              placeholder="Additional Notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
            />

            <button type="submit">
              {editingId ? 'Update Application' : '+ Add Application'}
            </button>

            {editingId && (
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </form>
        </section>

        {error && (
          <p role="alert" style={{ color: 'red', margin: '15px 0' }}>
            {error}
          </p>
        )}

        {/* Applications table */}
        <section className="applications-section" id="applications">
          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>Keep track of your job opportunities.</p>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search applications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Location</th>
                  <th>Job Type</th>
                  <th>Applied Date</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="8">Loading applications...</td>
                  </tr>
                ) : filteredApplications.length > 0 ? (
                  filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.companyName}</td>
                      <td>{app.jobRole}</td>
                      <td>{app.location || 'N/A'}</td>
                      <td>{app.jobType}</td>
                      <td>{formatDate(app.appliedDate)}</td>
                      <td>{formatDate(app.deadline)}</td>
                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleEdit(app)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => handleDelete(app._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8">
                      No applications found. Add your first application!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

