import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getComplaints } from "../services/complaint.service";
import { getDashboard } from "../services/dashboard.service";
import StatusBadge from "../components/StatusBadge";
export default function Dashboard() {
 const [stats,setStats]=useState({total:0,pending:0,inProgress:0,resolved:0}); const [recent,setRecent]=useState([]); const [error,setError]=useState("");
 useEffect(()=>{ let active=true; Promise.all([getDashboard(),getComplaints()]).then(([s,c])=>{if(!active)return;setStats(s.data);setRecent(c.data.slice(0,5));setError("");}).catch(e=>{if(active)setError(e.message);}); return ()=>{active=false;}; },[]);
 const cards=[ ["Total complaints",stats.total,"All reports received","total"],["Pending",stats.pending,"Awaiting attention","pending"],["In progress",stats.inProgress,"Currently being handled","progress"],["Resolved",stats.resolved,"Successfully closed","resolved"] ];
 return <><section className="hero"><div><p className="eyebrow">CAMPUS FACILITY SUPPORT</p><h1>A better campus<br/><em>starts with listening.</em></h1><p className="hero-copy">Report facility issues, follow their progress, and help make every campus space work better.</p><Link className="button light" to="/submit">Raise a complaint <span>↗</span></Link></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-symbol">✳</div><div className="floating-note">Your voice<br/><b>matters here.</b></div></div></section>
 {error&&<p className="alert error">{error}. Check that the backend and database are running.</p>}
 <section className="section-head"><div><p className="eyebrow">AT A GLANCE</p><h2>Complaint overview</h2></div><Link to="/complaints" className="subtle-link">View all complaints →</Link></section>
 <div className="stats-grid">{cards.map(([label,value,caption,kind])=><article className={`stat-card ${kind}`} key={label}><div className="stat-top"><span>{label}</span><span className="stat-dot"/></div><strong>{value}</strong><p>{caption}</p></article>)}</div>
 <section className="section-head recent-head"><div><p className="eyebrow">LATEST ACTIVITY</p><h2>Recently submitted</h2></div></section>
 <div className="panel recent-list">{recent.length?recent.map(c=><Link className="recent-row" to={`/complaints/${c._id}`} key={c._id}><span className="recent-icon">{c.category==='Electricity'?'ϟ':'◈'}</span><span className="recent-main"><b>{c.category} issue</b><small>{c.location} · {c.studentName}</small></span><StatusBadge status={c.status}/><span className="arrow">→</span></Link>):<p className="empty-inline">No complaints have been submitted yet.</p>}</div>
 </>;
}
