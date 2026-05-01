import { useState } from "react";
import { globalStyles } from "./lib/styles";
import { RESTAURANTS, DIRECTOR, VP } from "./data/restaurants";
import { CATEGORIES } from "./data/categories";
import { genId, today, fmtDate, addDays, compliancePct, scoreColor } from "./lib/utils";
import Dashboard   from "./components/Dashboard";
import AuditWizard from "./components/AuditWizard";
import { AuditsList, AuditDetail, ActionPlans, FollowUps, Export } from "./components/Pages";

export default function App() {
  const [page,        setPage]        = useState("dashboard");
  const [audits,      setAudits]      = useState([]);
  const [actionPlans, setActionPlans] = useState([]);
  const [auditWizard, setAuditWizard] = useState(null);
  const [viewAudit,   setViewAudit]   = useState(null);

  // ── Start a new audit ──────────────────────────────────────────────────────
  function startNewAudit() {
    setAuditWizard({
      step: 1, restaurantId: "", date: today(),
      categories: [], answers: {}, photos: {}, notes: {}, actionItems: []
    });
    setPage("new-audit");
  }

  // ── Save completed audit ───────────────────────────────────────────────────
  function saveAudit(wizard) {
    const restaurant = RESTAURANTS.find(r => r.id === parseInt(wizard.restaurantId));
    const cats       = wizard.categories.map(cid => CATEGORIES[cid]);
    const allItems   = cats.flatMap(c => c.items);
    const pct        = compliancePct(allItems, wizard.answers);
    const flags      = allItems.filter(i => {
      const a = wizard.answers[i.id];
      if (!a) return false;
      if (i.type === "yesno")   return a.value === "no";
      if (i.type === "setting") return a.found && String(a.found) !== String(i.target) && !a.corrected;
      return false;
    });

    const audit = {
      id: genId(), date: wizard.date, restaurant,
      categories: wizard.categories, answers: wizard.answers,
      photos: wizard.photos, notes: wizard.notes,
      actionItems: wizard.actionItems,
      compliance: pct, flags: flags.length,
      status: "complete", emailSent: false,
    };

    setAudits(prev => [audit, ...prev]);

    const newPlans = wizard.actionItems.map(ai => ({
      ...ai, id: genId(), auditId: audit.id,
      restaurantName: restaurant.name, auditDate: wizard.date, status: "open",
    }));
    setActionPlans(prev => [...newPlans, ...prev]);

    setAuditWizard(null);
    setPage("audits");
  }

  // ── Dashboard stats ────────────────────────────────────────────────────────
  const totalAudits   = audits.length;
  const avgCompliance = audits.length
    ? Math.round(audits.reduce((s, a) => s + (a.compliance || 0), 0) / audits.length)
    : 0;
  const openPlans    = actionPlans.filter(p => p.status === "open").length;
  const overduePlans = actionPlans.filter(p => p.status === "open" && p.dueDate < today()).length;

  return (
    <>
      <style>{globalStyles}</style>
      <div className="app">

        {/* ── Sidebar ─────────────────────────────────────────────────── */}
        <nav className="sidebar">
          <div className="sidebar-logo">Audit<span>Pro</span></div>
          <div className="sidebar-section">Menu</div>
          {[
            { id: "dashboard",    icon: "⬛", label: "Dashboard" },
            { id: "new-audit",    icon: "＋", label: "New Audit", action: startNewAudit },
            { id: "audits",       icon: "📋", label: "Audits" },
            { id: "action-plans", icon: "✅", label: "Action Plans" },
            { id: "followups",    icon: "🔔", label: "Follow-Ups" },
          ].map(n => (
            <div key={n.id}
              className={`nav-item${page === n.id ? " active" : ""}`}
              onClick={() => n.action ? n.action() : setPage(n.id)}>
              <span>{n.icon}</span>{n.label}
            </div>
          ))}
          <div className="sidebar-section" style={{ marginTop: "auto" }}>System</div>
          <div className="nav-item" onClick={() => setPage("export")}>
            <span>📥</span>Export
          </div>
        </nav>

        {/* ── Main content ────────────────────────────────────────────── */}
        <main className="main">
          {page === "dashboard" && (
            <Dashboard
              audits={audits} actionPlans={actionPlans}
              startNewAudit={startNewAudit} setPage={setPage}
              totalAudits={totalAudits} avgCompliance={avgCompliance}
              openPlans={openPlans} overduePlans={overduePlans}
              setViewAudit={a => { setViewAudit(a); setPage("audit-detail"); }}
            />
          )}
          {page === "new-audit" && auditWizard && (
            <AuditWizard
              wizard={auditWizard} setWizard={setAuditWizard}
              onSave={saveAudit} onCancel={() => setPage("dashboard")}
            />
          )}
          {page === "audits" && (
            <AuditsList
              audits={audits}
              setViewAudit={a => { setViewAudit(a); setPage("audit-detail"); }}
            />
          )}
          {page === "audit-detail" && viewAudit && (
            <AuditDetail
              audit={viewAudit} onBack={() => setPage("audits")}
              actionPlans={actionPlans.filter(p => p.auditId === viewAudit.id)}
            />
          )}
          {page === "action-plans" && (
            <ActionPlans plans={actionPlans} setPlans={setActionPlans} />
          )}
          {page === "followups" && (
            <FollowUps plans={actionPlans} setPlans={setActionPlans} />
          )}
          {page === "export" && (
            <Export audits={audits} actionPlans={actionPlans} />
          )}
        </main>
      </div>
    </>
  );
}
