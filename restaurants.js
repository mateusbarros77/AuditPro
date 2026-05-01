export const genId = () => Math.random().toString(36).slice(2, 9);

export const today = () => new Date().toISOString().split("T")[0];

export const fmtDate = (d) => {
  if (!d) return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });
};

export const addDays = (d, n) => {
  const dt = new Date(d + "T00:00:00");
  dt.setDate(dt.getDate() + n);
  return dt.toISOString().split("T")[0];
};

export const compliancePct = (items, answers) => {
  const scored = items.filter(i => answers[i.id] !== undefined);
  if (!scored.length) return null;
  const passed = scored.filter(i => {
    const a = answers[i.id];
    if (i.type === "yesno")    return a.value === "yes";
    if (i.type === "setting")  return a.corrected !== undefined
      ? String(a.corrected) === String(i.target)
      : String(a.found)     === String(i.target);
    return false;
  });
  return Math.round((passed.length / scored.length) * 100);
};

export const scoreColor = (pct) =>
  pct >= 80 ? "var(--green)" : pct >= 60 ? "var(--yellow)" : "var(--red)";
