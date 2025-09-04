import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const API = "http://localhost:4000";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", dpt: "", yr: "" });

  // For editing
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", dpt: "", yr: "" });

  // Load all students
  async function load() {
    try {
      const res = await axios.get(`${API}/students`);
      setPeople(res.data);
    } catch (err) {
      console.error("Error loading students", err);
    }
  }
  useEffect(() => {
    load();
  }, []);

  // Add new student
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.dpt || !form.yr) {
      return alert("Enter all fields");
    }
    try {
      const res = await axios.post(`${API}/students`, {
        name: form.name,
        dpt: form.dpt,
        yr: Number(form.yr),
      });
      setPeople([...people, res.data]); // add new student to list
      setForm({ name: "", dpt: "", yr: "" }); // clear form
    } catch (err) {
      console.error("Error adding student", err);
    }
  }

  // Edit user
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({ name: p.name, dpt: p.dpt, yr: Number(p.yr) });
  }

  function cancelEdit() {
    setEditId(null);
    setEditForm({ name: "", dpt: "", yr: "" });
  }

  async function saveEdit(id) {
    if (!editForm.name || !editForm.dpt || !editForm.yr)
      return alert("Enter details");
    try {
      const res = await axios.put(`${API}/students/${id}`, {
        name: editForm.name,
        dpt: editForm.dpt,
        yr: Number(editForm.yr),
      });
      setPeople(people.map((p) => (p._id === id ? res.data : p)));
      setEditId(null);
    } catch (err) {
      console.error("Error updating student", err);
    }
  }

  // 🔹 Delete user
  async function deletePerson(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`${API}/students/${id}`);
      setPeople(people.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting student", err);
    }
  }

  return (
    <div className="container mt-5">
      {/* Form */}
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center mb-4">BIT Students - Add Student</h2>
          <form onSubmit={addPerson}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Department"
              value={form.dpt}
              onChange={(e) => setForm({ ...form, dpt: e.target.value })}
              required
            />
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Year"
              value={form.yr}
              onChange={(e) => setForm({ ...form, yr: e.target.value })}
              required
            />
            <button className="btn btn-primary w-100">Create</button>
          </form>
        </div>
      </div>

      {/* Table */}
      <div className="row mt-5">
        <div className="col">
          <h3 className="mb-3">Students List</h3>
          {people.length === 0 ? (
            <p>No Students Found.</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p._id}>
                    {editId === p._id ? (
                      <>
                        <td>
                          <input
                            className="form-control"
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm({ ...editForm, name: e.target.value })
                            }
                          />
                        </td>
                        <td>
                          <input
                            className="form-control"
                            value={editForm.dpt}
                            onChange={(e) =>
                              setEditForm({ ...editForm, dpt: e.target.value })
                            }
                          />
                        </td>
                        <td>
                          <input
                            className="form-control"
                            value={editForm.yr}
                            onChange={(e) =>
                              setEditForm({ ...editForm, yr: e.target.value })
                            }
                          />
                        </td>
                        <td>
                          <button
                            className="btn btn-success me-2"
                            onClick={() => saveEdit(p._id)}
                          >
                            Save
                          </button>
                          <button
                            className="btn btn-secondary"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.dpt}</td>
                        <td>{p.yr}</td>
                        <td>
                          <button
                            className="btn btn-warning me-3"
                            onClick={() => startEdit(p)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger"
                            onClick={() => deletePerson(p._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
