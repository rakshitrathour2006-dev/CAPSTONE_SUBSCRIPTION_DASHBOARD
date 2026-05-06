import { ALERT_DAYS } from "../data/subscriptions";
import { daysUntil, fmt } from "../utils/helpers";
import { Icons } from "../components/Icons";
 
export default function Alerts({ subs }) {
  const alerts = subs
    .map(s => ({ ...s, days: daysUntil(s.renewal) }))
    .filter(s => s.days >= 0 && s.days <= ALERT_DAYS)
    .sort((a, b) => a.days - b.days);
 
  return (
    <div>
      <h2 className="page-title">Renewal Alerts</h2>
      <p className="page-subtitle">Subscriptions renewing within the next {ALERT_DAYS} days.</p>
 
      {alerts.length === 0 ? (
        <div className="card">
          <p className="empty-center">🎉 No renewals coming up in the next {ALERT_DAYS} days.</p>
        </div>
      ) : (
        <div className="alert-list">
          {alerts.map(s => (
            <div key={s.id} className={`alert-card ${s.days <= 2 ? "urgent" : ""}`}>
              <span className={s.days <= 2 ? "alert-icon-red" : "alert-icon-yellow"}>
                <Icons.Warning />
              </span>
              <div>
                <div className="alert-name">
                  {s.name}
                  <span className={s.days <= 2 ? "badge-days-red" : "badge-days-yellow"}>
                    {s.days === 0 ? "Renews Today" : `${s.days} day${s.days > 1 ? "s" : ""} left`}
                  </span>
                </div>
                <div className="alert-meta">
                  {fmt(s.cost)} / {s.cycle} · Renews on {s.renewal}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}