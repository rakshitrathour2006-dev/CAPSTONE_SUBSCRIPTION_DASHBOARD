export function today() {
  return new Date().toISOString().split("T")[0];
}
 
export function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date(today());
  return Math.ceil(diff / 86400000);
}
 
export function fmt(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}
 
export function calcMonthly(subs) {
  return subs.reduce((sum, x) => {
    if (x.cycle === "Monthly") return sum + x.cost;
    if (x.cycle === "Yearly")  return sum + Math.round(x.cost / 12);
    if (x.cycle === "Weekly")  return sum + x.cost * 4;
    return sum;
  }, 0);
}
 