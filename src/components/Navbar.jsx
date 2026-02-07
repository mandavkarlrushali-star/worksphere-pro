// Navbar.jsx
// Top bar of the dashboard

function Navbar() {

  const handleLogout = () => {
    // Clear auth and redirect to login
    localStorage.removeItem("auth");
    window.location.href = "/login";
  };

  return (
    <div className="navbar">
      {/* Left title */}
      <h3>Admin Dashboard</h3>

      {/* Right actions */}
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;
