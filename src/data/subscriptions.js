export const SEED_SUBSCRIPTIONS = [
  { id: 1,  name: "Netflix",         cost: 649,  category: "Entertainment", cycle: "Monthly", renewal: "2026-05-12" },
  { id: 2,  name: "Spotify",         cost: 119,  category: "Music",         cycle: "Monthly", renewal: "2026-05-08" },
  { id: 3,  name: "Amazon Prime",    cost: 299,  category: "Shopping",      cycle: "Monthly", renewal: "2026-05-20" },
  { id: 4,  name: "YouTube Premium", cost: 189,  category: "Entertainment", cycle: "Monthly", renewal: "2026-06-01" },
  { id: 5,  name: "Adobe CC",        cost: 4999, category: "Productivity",  cycle: "Monthly", renewal: "2026-05-15" },
  { id: 6,  name: "Notion",          cost: 800,  category: "Productivity",  cycle: "Monthly", renewal: "2026-07-10" },
];
 
export const CATEGORIES = [
  "Entertainment", "Music", "Shopping",
  "Productivity", "Health", "Education", "Other"
];
 
export const CYCLES = ["Monthly", "Yearly", "Weekly"];
 
export const ALERT_DAYS = 7;
 
export const CAT_COLOR = {
  Entertainment: "bg-purple-100 text-purple-700",
  Music:         "bg-pink-100 text-pink-700",
  Shopping:      "bg-yellow-100 text-yellow-700",
  Productivity:  "bg-blue-100 text-blue-700",
  Health:        "bg-green-100 text-green-700",
  Education:     "bg-orange-100 text-orange-700",
  Other:         "bg-gray-100 text-gray-600",
};
 