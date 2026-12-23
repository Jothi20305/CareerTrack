
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:8080";

const emptyForm = {
  companyName: "",
  jobRole: "",
  applicationDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  jobDescription: "",
};

function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadApplications() {
    try {
      setLoading(true);

      let url = `${API}/api/applications`;

      if (search.trim() && !statusFilter) {
        url = `${API}/api/applications/search?company=${encodeURIComponent(search)}`;
      } else if (statusFilter && !search.trim()) {
        url = `${API}/api/applications/filter?status=${encodeURIComponent(statusFilter)}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error("Could not load applications");

      let data = await response.json();

      if (search.trim() && statusFilter) {
        data = data.filter((app) =>
          app.companyName.toLowerCase().includes(search.toLowerCase())
          && app.status.toLowerCase() === statusFilter.toLowerCase()
        );
      }

      setApplications(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadStats() {
    try {
      const response = await fetch(`${API}/api/dashboard/stats`);
      if (!response.ok) throw new Error("Could not load dashboard");
      setStats(await response.json());
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    loadApplications();
  }, [search, statusFilter]);

  useEffect(() => {
    loadStats();
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      const url = editingId
        ? `${API}/api/applications/${editingId}`
        : `${API}/api/applications`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          Object.values(errorData).join(", ") || "Unable to save application"
        );
      }

      setMessage(editingId ? "Application updated successfully!" : "Application added successfully!");
      setForm(emptyForm);
      setEditingId(null);
      await loadApplications();
      await loadStats();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleEdit(application) {
    setEditingId(application.id);
    setForm({
      companyName: application.companyName,
      jobRole: application.jobRole,
      applicationDate: application.applicationDate,
      status: application.status,
      jobDescription: application.jobDescription || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this application?")) return;

    try {
      const response = await fetch(`${API}/api/applications/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Unable to delete application");

      setMessage("Application deleted successfully!");
      await loadApplications();
      await loadStats();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">Career<span>Track</span></div>
        <p className="side-label">WORKSPACE</p>
        <a className="nav-link active" href="#dashboard">▦ Dashboard</a>
        <a className="nav-link" href="#applications">▤ Applications</a>
        <a className="nav-link" href="#add-application">＋ Add application</a>
        <div className="sidebar-bottom">
          <div className="avatar">CT</div>
          <div><strong>CareerTrack</strong><small>Job tracker</small></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR CAREER, ORGANIZED</p>
            <h1>Job Application Dashboard</h1>
            <p className="subtitle">Keep track of every opportunity and move closer to your next role.</p>
          </div>
          <a className="top-button" href="#add-application">＋ Add application</a>
        </header>

        {message && (
          <div className="message">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        <section id="dashboard" className="stats-grid">
          <div className="stat-card">
            <span>Total applications</span>
            <strong>{stats.totalApplications ?? 0}</strong>
            <small>All tracked opportunities</small>
          </div>
          <div className="stat-card">
            <span>Applied</span>
            <strong>{stats.applied ?? 0}</strong>
            <small>Applications submitted</small>
          </div>
          <div className="stat-card">
            <span>Interviews</span>
            <strong>{stats.interview ?? 0}</strong>
            <small>Interview opportunities</small>
          </div>
          <div className="stat-card">
            <span>Selected</span>
            <strong>{stats.selected ?? 0}</strong>
            <small>Successful applications</small>
          </div>
        </section>

        <section id="add-application" className="panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OPPORTUNITY DETAILS</p>
              <h2>{editingId ? "Edit application" : "Add a new application"}</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="application-form">
            <label>
              Company name *
              <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="e.g. TCS" required />
            </label>
            <label>
              Job role *
              <input name="jobRole" value={form.jobRole} onChange={handleChange} placeholder="e.g. Java Developer" required />
            </label>
            <label>
              Application date *
              <input type="date" name="applicationDate" value={form.applicationDate} onChange={handleChange} required />
            </label>
            <label>
              Status *
              <select name="status" value={form.status} onChange={handleChange}>
                <option>Applied</option>
                <option>Interview</option>
                <option>Rejected</option>
                <option>Selected</option>
              </select>
            </label>
            <label className="full-width">
              Job description / notes
              <textarea name="jobDescription" value={form.jobDescription} onChange={handleChange} placeholder="Add a few details about the role..." rows="3" />
            </label>
            <div className="form-actions full-width">
              <button className="primary-button" type="submit">
                {editingId ? "Save changes" : "Add application"}
              </button>
              {editingId && <button className="secondary-button" type="button" onClick={cancelEdit}>Cancel</button>}
            </div>
          </form>
        </section>

        <section id="applications" className="panel">
          <div className="section-heading list-heading">
            <div>
              <p className="eyebrow">YOUR JOB SEARCH</p>
              <h2>Applications</h2>
            </div>
            <span className="count">{applications.length} records</span>
          </div>

          <div className="filters">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search company name..."
            />
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="">All statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Rejected">Rejected</option>
              <option value="Selected">Selected</option>
            </select>
            <button className="secondary-button" onClick={() => { setSearch(""); setStatusFilter(""); }}>
              Clear filters
            </button>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job role</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" className="empty">Loading applications...</td></tr>
                ) : applications.length === 0 ? (
                  <tr><td colSpan="5" className="empty">No applications found. Add your first application above.</td></tr>
                ) : (
                  applications.map((application) => (
                    <tr key={application.id}>
                      <td><strong>{application.companyName}</strong></td>
                      <td>{application.jobRole}</td>
                      <td>{application.applicationDate}</td>
                      <td><span className={`status ${application.status.toLowerCase()}`}>{application.status}</span></td>
                      <td className="actions">
                        <button onClick={() => handleEdit(application)}>Edit</button>
                        <button className="delete" onClick={() => handleDelete(application.id)}>Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>CareerTrack · Built with React, Spring Boot and MySQL</footer>
      </main>
    </div>
  );
}

export default App;
