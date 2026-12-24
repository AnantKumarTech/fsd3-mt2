import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
export default function ComplaintList({ complaints, onDelete }) {
  if (!complaints.length) return <div className="empty panel"><div className="empty-icon">✓</div><h3>No complaints found</h3><p>Try changing the filters or submit a new complaint.</p></div>;
  return <div className="panel table-wrap"><table><thead><tr><th>Complaint</th><th>Student</th><th>Category</th><th>Location</th><th>Status</th><th>Submitted</th><th>Actions</th></tr></thead><tbody>{complaints.map(c => <tr key={c._id}><td><Link className="complaint-id" to={`/complaints/${c._id}`}>#{c._id.slice(-6).toUpperCase()}</Link></td><td><strong>{c.studentName}</strong><small>{c.rollNumber}</small></td><td>{c.category}</td><td>{c.location}</td><td><StatusBadge status={c.status}/></td><td>{new Date(c.createdAt).toLocaleDateString()}</td><td><div className="row-actions"><Link to={`/complaints/${c._id}`} className="text-button">View</Link><button className="text-button danger-text" onClick={() => onDelete(c._id)}>Delete</button></div></td></tr>)}</tbody></table></div>;
}
