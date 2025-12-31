import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AdminPanel() {
  const [adminKey, setAdminKey] = useState(""); // your admin key
  const [keys, setKeys] = useState([]);
  const [dailyLimit, setDailyLimit] = useState(100);
  const [message, setMessage] = useState("");

  const API_BASE = "http://154.12.247.82:3000/api/v1/admin"; // replace with VPS IP or domain

  // Fetch all API keys
  const fetchKeys = async () => {
    if (!adminKey) return setMessage("Enter admin key first!");
    try {
      const res = await axios.get(`${API_BASE}/keys`, {
        headers: { "x-admin-key": adminKey },
      });
      setKeys(res.data);
      setMessage("");
    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to fetch keys");
    }
  };

  // Create a new API key
  const createKey = async () => {
    if (!adminKey) return setMessage("Enter admin key first!");
    try {
      const res = await axios.post(
        `${API_BASE}/keys`,
        { dailyLimit },
        { headers: { "x-admin-key": adminKey } }
      );
      setKeys([...keys, { key: res.data.key, dailyLimit }]);
      setMessage(`New key created: ${res.data.key}`);
    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to create key");
    }
  };

  // Delete an API key
  const deleteKey = async (id) => {
    try {
      await axios.delete(`${API_BASE}/keys/${id}`, {
        headers: { "x-admin-key": adminKey },
      });
      setKeys(keys.filter((k) => k._id !== id));
      setMessage("Key deleted successfully");
    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to delete key");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Admin Dashboard</h2>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Enter Admin Key"
          value={adminKey}
          onChange={(e) => setAdminKey(e.target.value)}
          style={{ padding: "5px", width: "250px" }}
        />
        <button onClick={fetchKeys} style={{ marginLeft: "10px" }}>
          Load Keys
        </button>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Daily Limit"
          value={dailyLimit}
          onChange={(e) => setDailyLimit(e.target.value)}
          style={{ padding: "5px", width: "100px" }}
        />
        <button onClick={createKey} style={{ marginLeft: "10px" }}>
          Create Key
        </button>
      </div>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>API Key</th>
            <th>Daily Limit</th>
            <th>Usage Count</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {keys.map((k) => (
            <tr key={k._id}>
              <td>{k.key}</td>
              <td>{k.dailyLimit}</td>
              <td>{k.usageCount}</td>
              <td>
                <button onClick={() => deleteKey(k._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

