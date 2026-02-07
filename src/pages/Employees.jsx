import React, { useState, useEffect } from "react";
import "./employees.css";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [newEmp, setNewEmp] = useState({name:"",role:"",dept:"IT",status:"Active",salary:"",joinDate:""});

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem("employees") || "[]");
    setEmployees(stored);
  },[]);

  const saveEmployees = (updated)=>{
    setEmployees(updated);
    localStorage.setItem("employees",JSON.stringify(updated));
  }

  const handleAdd = ()=>{
    const id = employees.length>0 ? employees[employees.length-1].id +1 : 1;
    const updated = [...employees,{...newEmp,id}];
    saveEmployees(updated);
    setNewEmp({name:"",role:"",dept:"IT",status:"Active",salary:"",joinDate:""});
  }

  const handleDelete = (id)=>{
    const updated = employees.filter(e=>e.id!==id);
    saveEmployees(updated);
  }

  const handleStatusChange = (id,e)=>{
    const updated = employees.map(emp=>emp.id===id ? {...emp,status:e.target.value} : emp);
    saveEmployees(updated);
  }

  const [deptFilter,setDeptFilter] = useState("All");
  const filtered = deptFilter==="All" ? employees : employees.filter(e=>e.dept===deptFilter);

  return (
    <div className="employees-page">
      <h2>👥 Employee Management</h2>

      {/* Add Employee */}
      <div className="add-employee">
        <input placeholder="Name" value={newEmp.name} onChange={e=>setNewEmp({...newEmp,name:e.target.value})}/>
        <input placeholder="Role" value={newEmp.role} onChange={e=>setNewEmp({...newEmp,role:e.target.value})}/>
        <input placeholder="Salary" value={newEmp.salary} onChange={e=>setNewEmp({...newEmp,salary:e.target.value})}/>
        <input type="date" value={newEmp.joinDate} onChange={e=>setNewEmp({...newEmp,joinDate:e.target.value})}/>
        <select value={newEmp.dept} onChange={e=>setNewEmp({...newEmp,dept:e.target.value})}>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Management</option>
        </select>
        <select value={newEmp.status} onChange={e=>setNewEmp({...newEmp,status:e.target.value})}>
          <option>Active</option>
          <option>On Leave</option>
          <option>Inactive</option>
        </select>
        <button onClick={handleAdd}>Add Employee</button>
      </div>

      {/* Department Filter */}
      <div className="filter">
        <label>Filter Dept: </label>
        <select value={deptFilter} onChange={e=>setDeptFilter(e.target.value)}>
          <option>All</option>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Management</option>
        </select>
      </div>

      {/* Employees Table */}
      <div className="employees-table">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Role</th><th>Dept</th><th>Status</th><th>Salary</th><th>Join Date</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(emp=>(
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.dept}</td>
                <td>
                  <select value={emp.status} onChange={e=>handleStatusChange(emp.id,e)}>
                    <option>Active</option>
                    <option>On Leave</option>
                    <option>Inactive</option>
                  </select>
                </td>
                <td>{emp.salary}</td>
                <td>{emp.joinDate}</td>
                <td><button onClick={()=>handleDelete(emp.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employees;
