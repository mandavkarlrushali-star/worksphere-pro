import React, { useState } from "react";
import "./settings.css";

function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@test.com",
  });

  const [password, setPassword] = useState({
    current: "",
    newPass: "",
  });

  const handleProfileUpdate = () => {
    alert("Profile updated successfully ✅");
  };

  const handlePasswordChange = () => {
    alert("Password changed successfully 🔐");
  };

  return (
    <div className="settings-container">
      <h2>⚙️ Settings Panel</h2>

      {/* Profile Settings */}
      <div className="settings-card">
        <h3>Profile Settings</h3>

        <input
          type="text"
          value={profile.name}
          onChange={(e) =>
            setProfile({ ...profile, name: e.target.value })
          }
          placeholder="Name"
        />

        <input
          type="email"
          value={profile.email}
          onChange={(e) =>
            setProfile({ ...profile, email: e.target.value })
          }
          placeholder="Email"
        />

        <button onClick={handleProfileUpdate}>Update Profile</button>
      </div>

      {/* Security Settings */}
      <div className="settings-card">
        <h3>Security Settings</h3>

        <input
          type="password"
          placeholder="Current Password"
          onChange={(e) =>
            setPassword({ ...password, current: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="New Password"
          onChange={(e) =>
            setPassword({ ...password, newPass: e.target.value })
          }
        />

        <button onClick={handlePasswordChange}>Change Password</button>
      </div>

      {/* System Settings */}
      <div className="settings-card">
        <h3>System Settings</h3>

        <div className="toggle-row">
          <span>Dark Mode</span>
          <input type="checkbox" />
        </div>

        <div className="toggle-row">
          <span>Email Notifications</span>
          <input type="checkbox" defaultChecked />
        </div>
      </div>
    </div>
  );
}

export default Settings;
