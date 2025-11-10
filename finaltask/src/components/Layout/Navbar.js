import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MuiAppBar, MuiToolbar, MuiButton } from '../../mui/MaterialDesign';
import { Link, useNavigate } from 'react-router-dom';
import { decrypt } from '../../utils/cryptoHelper';


export default function Navbar(){
const { user } = useSelector(s=>s.auth);
const dispatch = useDispatch();
const navigate = useNavigate();


useEffect(()=>{
const stored = localStorage.getItem('auth_data');
if (stored && !user) {
const dec = decrypt(stored);
if (dec && dec.user) dispatch({ type: 'auth/loginSuccess', payload: dec });
}
}, [dispatch, user]);


const handleLogout = () => { dispatch({ type: 'auth/logout' }); navigate('/'); };


return (
<MuiAppBar position="static">
<MuiToolbar style={{ display:'flex', justifyContent:'space-between' }}>
<div style={{display:'flex', alignItems:'center', gap:12}}>
<img src="/logo192.png" alt="logo" style={{width:36}} />
<Link to="/" style={{color:'white', textDecoration:'none', fontWeight:700}}>HealthTool</Link>
</div>


<div style={{display:'flex', gap:8, alignItems:'center'}}>
<input placeholder="Search patients, doctors..." style={{padding:8, borderRadius:8, border:'none'}} />
{user ? (
<div className="dropdown">
<button className="btn btn-light dropdown-toggle" data-bs-toggle="dropdown">{user.name}</button>
<ul className="dropdown-menu dropdown-menu-end">
<li><Link className="dropdown-item" to="/profile">My Profile</Link></li>
<li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
</ul>
</div>
) : (
<>
<MuiButton color="inherit" onClick={()=>navigate('/login')}>Login</MuiButton>
<MuiButton color="inherit" onClick={()=>navigate('/register')}>Register</MuiButton>
</>
)}
</div>
</MuiToolbar>
</MuiAppBar>
);
}