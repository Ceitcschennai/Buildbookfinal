import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  // 🔹 Load notifications from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("notifications")) || [];
    setNotifications(data);
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>
        Notifications
      </h1>

      {/* 🔹 If no notifications */}
      {notifications.length === 0 ? (
        <p>No new notifications</p>
      ) : (
        notifications.map((n) => (
          <div
            key={n.id}
            style={{
              padding: "10px",
              marginTop: "10px",
              background: "#e0f2fe",
              cursor: "pointer",
              borderRadius: "5px"
            }}
            onClick={() => navigate(n.link)} // 🔥 REDIRECT
          >
            {n.message}
          </div>
        ))
      )}
    </div>
  );
}

export default NotificationsPage;