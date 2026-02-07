import React, { useState, useEffect } from "react";
import "./reports.css";

function Reports() {
  const [reports,setReports] = useState([]);
  const [newReport,setNewReport] = useState({name:"",dept:"HR"});

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem("reports")||"[]");
    setReports(stored);
  },[]);

  const saveReports = (updated)=>{
    setReports(updated);
    localStorage.setItem("reports",JSON.stringify(updated));
  }

  const handleAdd = ()=>{
    const id = reports.length>0 ? reports[reports.length-1].id +1 :1;
    const updated = [...reports,{...newReport,id}];
    saveReports(updated);
    setNewReport({name:"",dept:"HR"});
  }

  const handleDelete = (id)=>{
    const updated = reports.filter(r=>r.id!==id);
    saveReports(updated);
  }

  const [filterDept,setFilterDept] = useState("All");
  const filtered = filterDept==="All" ? reports : reports.filter(r=>r.dept===filterDept);

  return (
    <div className="reports-page">
      <h2>📑 Reports Management</h2>

      {/* Add Report */}
      <div className="add-report">
        <input placeholder="Report Name" value={newReport.name} onChange={e=>setNewReport({...newReport,name:e.target.value})}/>
        <select value={newReport.dept} onChange={e=>setNewReport({...newReport,dept:e.target.value})}>
          <option>HR</option>
          <option>Finance</option>
          <option>Project</option>
          <option>Audit</option>
          <option>Compliance</option>
          <option>KPI</option>
          <option>Performance</option>
          <option>Business Intelligence</option>
        </select>
        <button onClick={handleAdd}>Add Report</button>
      </div>

      {/* Filter */}
      <div className="filter">
        <label>Filter Dept: </label>
        <select value={filterDept} onChange={e=>setFilterDept(e.target.value)}>
          <option>All</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Project</option>
          <option>Audit</option>
          <option>Compliance</option>
          <option>KPI</option>
          <option>Performance</option>
          <option>Business Intelligence</option>
        </select>
      </div>

      {/* Table */}
      <div className="reports-table">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Department</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r=>(
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>{r.dept}</td>
                <td><button onClick={()=>handleDelete(r.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
