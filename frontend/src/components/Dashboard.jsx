import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setMessage("No token found. Please login again.");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/auth/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessage(res.data.message);
      } catch (err) {
        setMessage("Session expired. Please login again.");
        localStorage.removeItem("token");
        setTimeout(() => navigate("/"), 1500);
      }
    };
    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 w-[400px] text-center shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Dashboard</h2>
        <p className="mb-6 text-lg">{message}</p>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>
  );
}

export default Dashboard;
