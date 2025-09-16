import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function CreateIssue() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignee: "",
    priority: "Low",
    status: "OPEN"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      
      const res = await API.post("/issues/create", {
        title: formData.title,
        description: formData.description,
        assignee: formData.assignee,
        priority: formData.priority
      },{
        headers: {
            Authorization: `Bearer ${token}`,
        },
      }); 
      console.log("Issue Submitted:", res.data);
      alert("Issue Created!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Error creating issue:", err);
      alert("Failed to create issue.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Create New Issue</h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          className="w-full mb-3 p-2 border rounded"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="w-full mb-3 p-2 border rounded"
          rows="3"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="assignee"
          placeholder="Assign to"
          className="w-full mb-3 p-2 border rounded"
          value={formData.assignee}
          onChange={handleChange}
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border px-3 py-2 mb-2 rounded"
        >
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>

        <select
          name="priority"
          className="w-full mb-3 p-2 border rounded"
          value={formData.priority}
          onChange={handleChange}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          Create Issue
        </button>
      </form>
    </div>
  );
}

export default CreateIssue;
