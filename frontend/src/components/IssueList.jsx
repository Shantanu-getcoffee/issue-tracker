import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";

//to add the functionality of not showing resolved issues later

const IssueList = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
  const fetchIssues = async () => {
      const token = localStorage.getItem("token");

      try {
        const res = await API.get("/issues", {
          headers: { Authorization: `Bearer ${token}` },
          params: selectedStatus ? { status: selectedStatus } : {},
        });
        setIssues(res.data);
      } catch (err) {
        console.error("Error fetching issues:", err);
        setError("Failed to fetch issues");
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, [selectedStatus]);


  useEffect(() => {
    const fetchIssues = async () => {
      const token = localStorage.getItem("token");

      try {
        const res = await API.get("/issues", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setIssues(res.data);
      } catch (err) {
        console.error("Error fetching issues:", err);
        setError("Failed to fetch issues");
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

    const handleRowDelete = async (issueId) => {
    if (!window.confirm("Delete this issue?")) return;
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/issues/${issueId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIssues((prev) => prev.filter((i) => i.id !== issueId)); // optimistic update
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const handleRowClick = (issueId) => {
    navigate(`/issues/${issueId}`);
  }


  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">All Issues</h2>
      <div className="mb-4">
        <label className="mr-2 font-medium">Filter by Status:</label>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>
      <table className="w-full table-auto border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Priority</th>
            <th className="p-2 border">Assignee</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Created At</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr 
            key={issue.id}
            className="cursor-pointer hover:bg-gray-100"
            onClick={() => handleRowClick(issue.id)}
            >
              <td className="p-2 border">{issue.title}</td>
              <td className="p-2 border">{issue.priority}</td>
              <td className="p-2 border">{issue.assignee}</td>
              <td className="p-2 border">{issue.status}</td>
              <td className="p-2 border">{format(new Date(issue.createdAt), "dd MMM yyyy, hh:mm a")}</td>
              <td className="p-2 border text-red-600 cursor-pointer" onClick={() => handleRowDelete(issue.id)}>
                Delete
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IssueList;
