import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import "./layout.css";

function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">WorkSphere Pro</h2>

        <nav className="menu">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/employees">Employees</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/reports">Reports</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <h3>Admin Dashboard</h3>
        </header>

        <section className="page-content">
          <Outlet /> {/* 👈 child routes render इथे होतील */}
        </section>
      </main>
    </div>
  );
}

export default Layout;
