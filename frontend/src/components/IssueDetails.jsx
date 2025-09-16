import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import { format } from "date-fns";
import {useNavigate} from "react-router-dom"



const IssueDetails = () => {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [comments,setComments] = useState([]);
  const [newComment,setNewComment] = useState("");
  const [currentUser,setCurrentUser] = useState("");
  const [form, setForm] = useState({ title: "", description: "", assignee: "",status: "OPEN" });

  const navigate = useNavigate();

  const fetchComments = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/issues/${id}/comments`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComments(res.data);
      } catch (err) {
        console.error("Failed to load comments:", err);
      }
    };

  useEffect(() => {
      const fetchIssue = async () => {
        try {
          const token = localStorage.getItem("token");
          const res = await API.get(`/issues/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setIssue(res.data);
          setForm({
            title: res.data.title,
            description: res.data.description,
            assignee: res.data.assignee,
            status: res.data.status || "OPEN",
          });
        } catch (err) {
          console.error("Failed to load issue:", err);
        } finally {
          setLoading(false);
        }
      };

    const fetchCurrentUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCurrentUser(res.data.username);
      } catch (err) {
        console.error("Failed to load user info:", err);
      }
    };

    fetchIssue();
    fetchComments();
    fetchCurrentUser(); 
  }, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePostComment = async () => {
    if (!newComment.trim()) return;
    try {
      const token = localStorage.getItem("token");
      await API.post(`/issues/${id}/comments`, { message: newComment }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewComment("");
      fetchComments(); // reload comments
    } catch (err) {
      console.error("Failed to post comment:", err);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      const token = localStorage.getItem("token");
      await API.delete(`issues/${id}/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchComments();
    } catch (err) {
      console.error("Failed to delete comment:", err);
    }
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.put(`/issues/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIssue(res.data);
      setShowModal(false);
    } catch (err) {
      console.error("Error updating issue:", err);
    }
  };

  const handleStatusUpdate = async (e) => {
    const newStatus=e.target.value;
    try{
      const token = localStorage.getItem("token");
      const res = await API.put(`/issues/${id}`,
        {...issue,status: newStatus},
      {
        headers: {Authorization: `Bearer ${token}`}
      });
      setIssue(res.data);
      setForm((prev)=> ({...prev,status: newStatus}));

    }catch (err){
      console.error("Failed to update status:", err);
      alert("Could not update status.");
    }
  };

  const handleDelete = async () => {
  if (!window.confirm("Are you sure you want to delete this issue?")) return;

  try {
     const token = localStorage.getItem("token");
      await API.delete(`/issues/${id}`, {
       headers: { Authorization: `Bearer ${token}` },
      });
      alert("Issue deleted");
      navigate("/issues");        // Go back to list
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Could not delete issue");
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;
  if (!issue) return <p className="text-center text-red-500">Issue not found</p>;

  return (
    <div className="min-h-screen p-4 bg-gray-50">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">{issue.title}</h2>
        <p className="mb-2"><span className="font-semibold">Description:</span> {issue.description}</p>
        <p className="mb-2"><span className="font-semibold">Assignee:</span> {issue.assignee}</p>
        <p><span className="font-semibold">Created At:</span> {format(new Date(issue.createdAt), "dd MMM yyyy, hh:mm a")}</p>
        <div className="mb-4 flex items-center gap-3">
          <strong>Status:</strong>
          <select
            value={form.status}
            onChange={handleStatusUpdate}
            className="border px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="mt-4 ml-3 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Delete
        </button>

      </div>

      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h3 className="text-lg font-semibold mb-2">Comments</h3>

        {comments.map((c) => (
          <div key={c.id} className="mb-2 p-2 bg-white rounded shadow text-sm">
            <div className="flex justify-between items-center">
              <span className="font-semibold">{c.username}</span>
              <span className="text-xs text-gray-500">{new Date(c.timestamp).toLocaleString()}</span>
            </div>
            <p>{c.message}</p>
            {c.username === currentUser && (
              <button
                className="text-red-600 text-xs mt-1 hover:underline"
                onClick={() => handleDeleteComment(c.id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}

        <div className="mt-4 flex items-center gap-2">
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 px-3 py-2 border rounded"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button
            onClick={handlePostComment}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Post
          </button>
        </div>
      </div>


      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md mx-4 shadow-lg relative">
            <h3 className="text-xl font-semibold mb-4">Edit Issue</h3>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Title"
              className="w-full border px-3 py-2 mb-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full border px-3 py-2 mb-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="assignee"
              value={form.assignee}
              onChange={handleChange}
              placeholder="Assignee"
              className="w-full border px-3 py-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueDetails;
