import { useState } from "react";
const empty = { studentName: "", rollNumber: "", email: "", category: "", location: "", description: "" };
const categories = ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"];
export default function ComplaintForm({ onSubmit, busy = false }) {
  const [form, setForm] = useState(empty);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    const ok = await onSubmit(form);
    if (ok !== false) setForm(empty);
  }
  return <form className="panel form-grid" onSubmit={submit}>
    <label>Student name<input name="studentName" value={form.studentName} onChange={change} required minLength="2" placeholder="Enter full name" /></label>
    <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={change} required placeholder="e.g. 24CSE001" /></label>
    <label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="student@college.edu" /></label>
    <label>Complaint category<select name="category" value={form.category} onChange={change} required><option value="">Select category</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
    <label className="full">Location<input name="location" value={form.location} onChange={change} required placeholder="Building, floor, room number" /></label>
    <label className="full">Describe the issue<textarea name="description" value={form.description} onChange={change} required minLength="10" maxLength="2000" rows="5" placeholder="Explain what happened and what needs attention..." /></label>
    <div className="form-actions full"><span className="muted">New complaints are automatically marked Pending.</span><button className="button primary" disabled={busy}>{busy ? "Submitting…" : "Submit complaint →"}</button></div>
  </form>;
}
