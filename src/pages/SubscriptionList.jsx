import { useState } from "react";
import { fmt } from "../utils/helpers";
import { Icons } from "../components/Icons";
 
const CAT_CLASS = {
  Entertainment: "badge-entertainment",
  Music:         "badge-music",
  Shopping:      "badge-shopping",
  Productivity:  "badge-productivity",
  Health:        "badge-health",
  Education:     "badge-education",
  Other:         "badge-other",
};
 
export default function SubscriptionList({ subs, onDelete }) {
  const [search, setSearch] = useState("");
  const filtered = subs.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
 
  return (
    <div>
      <div className="search-row">
        <h2 className="page-title" style={{ marginBottom: 0 }}>Subscriptions</h2>
        <input
          className="search-input"
          placeholder="Search…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
 
      <div className="card">
        {filtered.length === 0 ? (
          <p className="empty">No subscriptions match your search.</p>
        ) : (
          <table className="tbl">
            <thead>
              <tr>
                {["Name", "Category", "Cost", "Cycle", "Renewal", ""].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td className="td-name">{s.name}</td>
                  <td>
                    <span className={`badge ${CAT_CLASS[s.category] || "badge-other"}`}>
                      {s.category}
                    </span>
                  </td>
                  <td>{fmt(s.cost)}</td>
                  <td>{s.cycle}</td>
                  <td>{s.renewal}</td>
                  <td>
                    <button className="delete-btn" onClick={() => onDelete(s.id)} title="Delete">
                      <Icons.Trash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}