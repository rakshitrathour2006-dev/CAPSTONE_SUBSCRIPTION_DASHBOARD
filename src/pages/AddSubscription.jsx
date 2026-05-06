import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES, CYCLES } from "../data/subscriptions";
import { today } from "../utils/helpers";
 
const EMPTY = { name: "", cost: "", category: "Entertainment", cycle: "Monthly", renewal: "" };
 
export default function AddSubscription({ onAdd }) {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
 
  const validate = () => {
    const e = {};
    if (!form.name.trim())                                 e.name    = "Name is required";
    if (!form.cost || isNaN(form.cost) || +form.cost <= 0) e.cost    = "Enter a valid cost";
    if (!form.renewal)                                     e.renewal = "Renewal date is required";
    if (form.renewal && form.renewal < today())            e.renewal = "Date cannot be in the past";
    return e;
  };
 
  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onAdd({ ...form, cost: +form.cost, id: Date.now() });
    setForm(EMPTY);
    setErrors({});
    setSuccess(true);
    setTimeout(() => { setSuccess(false); navigate("/list"); }, 1500);
  };
 
  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(er => ({ ...er, [key]: "" }));
  };
 
  return (
    <div className="form-wrap">
      <h2 className="page-title">Add Subscription</h2>
 
      {success && <div className="banner-success">✓ Subscription added! Redirecting…</div>}
 
      <div className="form-card">
        <div className="form-group">
          <label className="form-label">Service Name</label>
          <input className={`form-input ${errors.name ? "error" : ""}`} type="text"
            value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Netflix" />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>
 
        <div className="form-group">
          <label className="form-label">Cost (₹)</label>
          <input className={`form-input ${errors.cost ? "error" : ""}`} type="number"
            value={form.cost} onChange={e => set("cost", e.target.value)} placeholder="e.g. 649" min="1" />
          {errors.cost && <span className="form-error">{errors.cost}</span>}
        </div>
 
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-select" value={form.category} onChange={e => set("category", e.target.value)}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
 
        <div className="form-group">
          <label className="form-label">Billing Cycle</label>
          <select className="form-select" value={form.cycle} onChange={e => set("cycle", e.target.value)}>
            {CYCLES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
 
        <div className="form-group">
          <label className="form-label">Next Renewal Date</label>
          <input className={`form-input ${errors.renewal ? "error" : ""}`} type="date"
            value={form.renewal} onChange={e => set("renewal", e.target.value)} />
          {errors.renewal && <span className="form-error">{errors.renewal}</span>}
        </div>
 
        <button className="btn-primary" onClick={handleSubmit}>Add Subscription</button>
      </div>
    </div>
  );
}
 