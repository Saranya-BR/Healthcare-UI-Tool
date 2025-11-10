import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
export default function Sidebar(){
const collapsed = useSelector(s=>s.ui.sidebarCollapsed);
const dispatch = useDispatch();
return (
<aside className={collapsed? 'sidebar-collapsed bg-light sidebar' : 'sidebar-expanded bg-white sidebar'} style={{padding:16}}>
<div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
<h5>Menu</h5>
<button className="btn btn-sm btn-outline-secondary" onClick={()=>dispatch({type:'ui/toggleSidebar'})}>Toggle</button>
</div>
<nav style={{marginTop:16}}>
<ul className="list-unstyled">
<li><NavLink to="/dashboard">Dashboard</NavLink></li>
<li><NavLink to="/patients">Patients</NavLink></li>
<li><NavLink to="/appointments">Appointments</NavLink></li>
<li><NavLink to="/doctors">Doctors</NavLink></li>
<li><NavLink to="/prescriptions">Prescriptions</NavLink></li>
<li><NavLink to="/billing">Billing & Payments</NavLink></li>
<li><NavLink to="/settings">Settings</NavLink></li>
</ul>
</nav>
</aside>
);
}