import React, { useEffect, useState } from "react";
import "./dashboard.css";

function Dashboard() {
  const [projects,setProjects] = useState([]);
  const [employees,setEmployees] = useState([]);
  const [reports,setReports] = useState([]);

  useEffect(()=>{
    setProjects(JSON.parse(localStorage.getItem("projects")||"[]"));
    setEmployees(JSON.parse(localStorage.getItem("employees")||"[]"));
    setReports(JSON.parse(localStorage.getItem("reports")||"[]"));
  },[]);

  return (
    <div className="dashboard-page">
      <h2>📊 WorkSphere Pro – Admin Dashboard</h2>
      <p className="subtext">Company-wide overview of projects, employees, and reports</p>

      {/* Summary Cards */}
      <div className="dashboard-cards">
        <div className="card" style={{borderTop:"5px solid #2563eb"}}>
          <h4>Total Projects</h4>
          <p>{projects.length}</p>
        </div>
        <div className="card" style={{borderTop:"5px solid #f97316"}}>
          <h4>Ongoing Projects</h4>
          <p>{projects.filter(p=>p.status==="Ongoing").length}</p>
        </div>
        <div className="card" style={{borderTop:"5px solid #16a34a"}}>
          <h4>Total Employees</h4>
          <p>{employees.length}</p>
        </div>
        <div className="card" style={{borderTop:"5px solid #dc2626"}}>
          <h4>Pending Reports</h4>
          <p>{reports.length}</p>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="recent-projects">
        <h3>Recent Projects</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Manager</th>
              <th>Status</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {projects.slice(-5).map(p=>(
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.manager}</td>
                <td>{p.status}</td>
                <td>
                  <div className="progress-bar">
                    <div className="progress" style={{width:`${p.progress}%`}}></div>
                  </div>
                  <small>{p.progress}%</small>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <h3>Employee Stats by Department</h3>
        <div className="stats-grid">
          {["IT","HR","Finance","Management"].map(dept=>{
            const count = employees.filter(e=>e.dept===dept).length;
            return <div className="stat-card" key={dept}><h4>{dept}</h4><p>{count} Employees</p></div>
          })}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
