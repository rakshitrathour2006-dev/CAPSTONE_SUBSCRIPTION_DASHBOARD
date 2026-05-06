import { ALERT_DAYS } from "../data/subscriptions";
import { daysUntil, fmt, calcMonthly } from "../utils/helpers";
 
export default function Dashboard({ subs }) {
  const monthly  = calcMonthly(subs);
  const upcoming = subs.filter(x => { const d = daysUntil(x.renewal); return d >= 0 && d <= ALERT_DAYS; });
  const sorted   = [...subs].sort((a, b) => new Date(a.renewal) - new Date(b.renewal)).slice(0, 5);
 
  return (
    <div>
      <h2 className="page-title">Dashboard</h2>
 
      <div className="stat-grid">
        {[
          { label: "Monthly Spend",        value: fmt(monthly),     sub: "across all cycles" },
          { label: "Active Subscriptions", value: subs.length,      sub: "currently tracked" },
          { label: "Renewing Soon",        value: upcoming.length,  sub: `within ${ALERT_DAYS} days` },
        ].map(c => (
          <div key={c.label} className="stat-card">
            <div className="stat-label">{c.label}</div>
            <div className="stat-value">{c.value}</div>
            <div className="stat-sub">{c.sub}</div>
          </div>
        ))}
      </div>
 
      <div className="card">
        <div className="card-header"><h3>Upcoming Renewals</h3></div>
        {sorted.length === 0 ? (
          <p className="empty">No subscriptions found.</p>
        ) : (
          <table className="tbl">
            <thead>
              <tr>
                {["Name", "Cost", "Renewal", "Days Left"].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map(s => {
                const d = daysUntil(s.renewal);
                return (
                  <tr key={s.id}>
                    <td className="td-name">{s.name}</td>
                    <td>{fmt(s.cost)}</td>
                    <td>{s.renewal}</td>
                    <td>
                      <span className={`badge ${d <= ALERT_DAYS ? "badge-alert" : "badge-normal"}`}>
                        {d < 0 ? "Overdue" : d === 0 ? "Today" : `${d}d`}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}