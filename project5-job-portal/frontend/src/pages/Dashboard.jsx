import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({
    company: "",
    position: "",
    status: "Applied",
  });

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load applications"
      );
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await API.put(`/applications/${editingId}`, form);
        setMessage("Application updated successfully");
      } else {
        await API.post("/applications", form);
        setMessage("Application added successfully");
      }

      setForm({
        company: "",
        position: "",
        status: "Applied",
      });

      setEditingId(null);
      await loadApplications();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Operation failed"
      );
    }
  };

  const handleEdit = (application) => {
    setEditingId(application.id);

    setForm({
      company: application.company,
      position: application.position,
      status: application.status,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/applications/${id}`);
      setMessage("Application deleted successfully");
      await loadApplications();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Delete failed"
      );
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({
      company: "",
      position: "",
      status: "Applied",
    });
  };

  return (
    <>
      <Navbar />

      <main className="dashboard">
        <h1>Job Application Dashboard</h1>
        <p>Track and manage all your job applications.</p>

        <section className="form-card">
          <h2>{editingId ? "Edit Application" : "Add New Application"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="company"
              placeholder="Company Name"
              value={form.company}
              onChange={handleChange}
              required
            />

            <input
              name="position"
              placeholder="Job Position"
              value={form.position}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <button type="submit">
              {editingId ? "Update Application" : "Add Application"}
            </button>

            {editingId && (
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </form>
        </section>

        {message && <p className="message">{message}</p>}

        <section className="applications">
          <h2>My Applications ({applications.length})</h2>

          {applications.length === 0 ? (
            <p>No applications found. Add your first application!</p>
          ) : (
            <div className="application-grid">
              {applications.map((application) => (
                <article className="application-card" key={application.id}>
                  <h3>{application.company}</h3>
                  <p>{application.position}</p>
                  <span className="status">{application.status}</span>

                  <p>
                    Applied:{" "}
                    {new Date(application.appliedDate).toLocaleDateString()}
                  </p>

                  <button onClick={() => handleEdit(application)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(application.id)}>
                    Delete
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Dashboard;