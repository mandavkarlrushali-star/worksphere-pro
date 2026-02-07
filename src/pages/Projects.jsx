import React, { useState, useEffect } from "react";
import "./projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({name:"",client:"",manager:"",status:"Ongoing",progress:0,priority:"Medium",deadline:""});

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem("projects") || "[]");
    setProjects(stored);
  },[]);

  const saveProjects = (updated)=>{
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
  }

  const handleAdd = ()=>{
    const id = projects.length>0 ? projects[projects.length-1].id +1 : 1;
    const project = {...newProject,id};
    const updated = [...projects,project];
    saveProjects(updated);
    setNewProject({name:"",client:"",manager:"",status:"Ongoing",progress:0,priority:"Medium",deadline:""});
  }

  const handleDelete = (id)=>{
    const updated = projects.filter(p=>p.id!==id);
    saveProjects(updated);
  }

  const handleProgressChange = (id,e)=>{
    const updated = projects.map(p=>p.id===id ? {...p,progress:parseInt(e.target.value)} : p);
    saveProjects(updated);
  }

  return (
    <div className="projects-page">
      <h2>📁 Project Management</h2>

      {/* Add Project */}
      <div className="add-project">
        <input placeholder="Name" value={newProject.name} onChange={e=>setNewProject({...newProject,name:e.target.value})} />
        <input placeholder="Client" value={newProject.client} onChange={e=>setNewProject({...newProject,client:e.target.value})} />
        <input placeholder="Manager" value={newProject.manager} onChange={e=>setNewProject({...newProject,manager:e.target.value})} />
        <input type="date" value={newProject.deadline} onChange={e=>setNewProject({...newProject,deadline:e.target.value})} />
        <select value={newProject.priority} onChange={e=>setNewProject({...newProject,priority:e.target.value})}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button onClick={handleAdd}>Add Project</button>
      </div>

      {/* Projects Table */}
      <div className="projects-table">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Client</th><th>Manager</th><th>Status</th><th>Progress</th><th>Priority</th><th>Deadline</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(p=>(
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.client}</td>
                <td>{p.manager}</td>
                <td>{p.status}</td>
                <td>
                  <input type="range" min="0" max="100" value={p.progress} onChange={e=>handleProgressChange(p.id,e)} />
                  <small>{p.progress}%</small>
                </td>
                <td>{p.priority}</td>
                <td>{p.deadline}</td>
                <td><button onClick={()=>handleDelete(p.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Projects;
