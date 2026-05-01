export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:       #0d1117;
    --surface:  #161b22;
    --surface2: #1f2937;
    --border:   #30363d;
    --accent:   #f97316;
    --accent2:  #fb923c;
    --green:    #22c55e;
    --red:      #ef4444;
    --yellow:   #eab308;
    --blue:     #3b82f6;
    --text:     #e6edf3;
    --text2:    #8b949e;
    --font:     'Sora', sans-serif;
    --mono:     'JetBrains Mono', monospace;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font); }
  .app { display: flex; min-height: 100vh; }

  /* ── Sidebar ── */
  .sidebar {
    width: 220px; min-width: 220px; background: var(--surface);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    padding: 24px 0; position: sticky; top: 0; height: 100vh; overflow-y: auto;
  }
  .sidebar-logo { padding: 0 20px 24px; border-bottom: 1px solid var(--border);
    font-size: 18px; font-weight: 700; letter-spacing: -0.5px; }
  .sidebar-logo span { color: var(--accent); }
  .sidebar-section { padding: 16px 12px 8px; font-size: 10px; font-weight: 600;
    letter-spacing: 1.5px; color: var(--text2); text-transform: uppercase; }
  .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 20px;
    cursor: pointer; font-size: 14px; color: var(--text2); transition: all .15s;
    border-left: 3px solid transparent; }
  .nav-item:hover { color: var(--text); background: rgba(249,115,22,.06); }
  .nav-item.active { color: var(--accent); border-left-color: var(--accent);
    background: rgba(249,115,22,.08); font-weight: 600; }

  /* ── Main ── */
  .main { flex: 1; padding: 32px; overflow-y: auto; max-width: calc(100vw - 220px); }
  .page-header { margin-bottom: 28px; }
  .page-title  { font-size: 24px; font-weight: 700; letter-spacing: -0.5px; }
  .page-subtitle { font-size: 14px; color: var(--text2); margin-top: 4px; }

  /* ── Cards ── */
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
  .card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px; }
  .stat-card  { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
  .stat-label { font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: var(--text2); margin-bottom: 8px; }
  .stat-value { font-size: 28px; font-weight: 700; font-family: var(--mono); }
  .stat-sub   { font-size: 12px; color: var(--text2); margin-top: 4px; }

  /* ── Buttons ── */
  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px;
    border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer;
    border: none; font-family: var(--font); transition: all .15s; }
  .btn-primary { background: var(--accent); color: #fff; }
  .btn-primary:hover { background: var(--accent2); }
  .btn-primary:disabled { opacity: .45; cursor: not-allowed; }
  .btn-ghost { background: transparent; color: var(--text2); border: 1px solid var(--border); }
  .btn-ghost:hover { color: var(--text); border-color: var(--text2); }
  .btn-sm { padding: 6px 12px; font-size: 12px; }
  .btn-success { background: var(--green); color: #fff; }

  /* ── Forms ── */
  .form-group    { margin-bottom: 18px; }
  .form-label    { display: block; font-size: 13px; font-weight: 500; color: var(--text2); margin-bottom: 6px; }
  .form-input, .form-select, .form-textarea {
    width: 100%; background: var(--bg); border: 1px solid var(--border);
    border-radius: 8px; padding: 10px 14px; color: var(--text); font-size: 14px;
    font-family: var(--font); outline: none; transition: border-color .15s; }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--accent); }
  .form-textarea { min-height: 80px; resize: vertical; }

  /* ── Table ── */
  .table-wrap { overflow-x: auto; }
  table  { width: 100%; border-collapse: collapse; font-size: 14px; }
  th     { text-align: left; padding: 10px 14px; font-size: 11px; letter-spacing: 1px;
    text-transform: uppercase; color: var(--text2); border-bottom: 1px solid var(--border); }
  td     { padding: 12px 14px; border-bottom: 1px solid rgba(48,54,61,.5); vertical-align: middle; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: rgba(255,255,255,.02); }

  /* ── Badge ── */
  .badge { display: inline-flex; align-items: center; padding: 3px 10px;
    border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: .3px; }
  .badge-green  { background: rgba(34,197,94,.15);  color: var(--green); }
  .badge-red    { background: rgba(239,68,68,.15);  color: var(--red); }
  .badge-yellow { background: rgba(234,179,8,.15);  color: var(--yellow); }
  .badge-blue   { background: rgba(59,130,246,.15); color: var(--blue); }
  .badge-orange { background: rgba(249,115,22,.15); color: var(--accent); }

  /* ── Progress ── */
  .progress-bar  { height: 6px; background: var(--border); border-radius: 99px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 99px; transition: width .5s; }

  /* ── Audit items ── */
  .audit-item { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 16px; margin-bottom: 12px; }
  .audit-item.fail { border-left: 3px solid var(--red); }
  .audit-item.pass { border-left: 3px solid var(--green); }
  .audit-item-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
  .audit-item-label  { font-size: 14px; font-weight: 500; flex: 1; }
  .yesno-btns { display: flex; gap: 8px; }
  .yn-btn { padding: 6px 16px; border-radius: 6px; font-size: 13px; font-weight: 600;
    cursor: pointer; border: 1px solid; transition: all .15s; font-family: var(--font); }
  .yn-yes { border-color: var(--green); color: var(--green); background: transparent; }
  .yn-yes.active { background: var(--green); color: #fff; }
  .yn-no  { border-color: var(--red);   color: var(--red);   background: transparent; }
  .yn-no.active  { background: var(--red);   color: #fff; }

  .sop-toggle { font-size: 11px; color: var(--accent); cursor: pointer; margin-top: 6px; display: inline-flex; align-items: center; gap: 4px; }
  .sop-box  { background: rgba(249,115,22,.06); border: 1px solid rgba(249,115,22,.2); border-radius: 8px; padding: 12px; margin-top: 10px; font-size: 13px; color: var(--text2); line-height: 1.6; }
  .sop-box strong { color: var(--accent); font-size: 11px; letter-spacing: .5px; text-transform: uppercase; }
  .flag-box { background: rgba(239,68,68,.08); border: 1px solid rgba(239,68,68,.2); border-radius: 8px; padding: 12px; margin-top: 10px; font-size: 13px; color: #fca5a5; }

  .setting-row   { display: flex; align-items: center; gap: 10px; margin-top: 10px; flex-wrap: wrap; }
  .setting-input { width: 90px; background: var(--bg); border: 1px solid var(--border); border-radius: 6px; padding: 7px 10px; color: var(--text); font-size: 14px; font-family: var(--mono); outline: none; }
  .setting-input:focus { border-color: var(--accent); }
  .setting-target { font-size: 13px; color: var(--text2); }
  .setting-ok  { color: var(--green); font-weight: 600; font-size: 13px; }
  .setting-bad { color: var(--red);   font-weight: 600; font-size: 13px; }

  /* ── Photos ── */
  .photo-row   { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .photo-thumb { width: 70px; height: 70px; border-radius: 8px; object-fit: cover; border: 1px solid var(--border); }

  /* ── Category cards ── */
  .cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; margin-bottom: 24px; }
  .cat-card { background: var(--surface2); border: 2px solid var(--border); border-radius: 12px; padding: 16px; cursor: pointer; transition: all .15s; }
  .cat-card:hover    { border-color: var(--accent); }
  .cat-card.selected { border-color: var(--accent); background: rgba(249,115,22,.08); }
  .cat-icon    { font-size: 28px; margin-bottom: 8px; }
  .cat-name    { font-size: 14px; font-weight: 600; }
  .cat-trigger { font-size: 11px; color: var(--text2); margin-top: 4px; }

  /* ── Wizard steps ── */
  .steps { display: flex; gap: 0; margin-bottom: 28px; }
  .step  { flex: 1; text-align: center; position: relative; }
  .step::after { content: ''; position: absolute; top: 14px; left: 50%; width: 100%; height: 2px; background: var(--border); z-index: 0; }
  .step:last-child::after { display: none; }
  .step-dot   { width: 28px; height: 28px; border-radius: 50%; background: var(--border);
    display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700;
    margin: 0 auto 6px; position: relative; z-index: 1; transition: all .2s; }
  .step.done   .step-dot { background: var(--green); color: #fff; }
  .step.active .step-dot { background: var(--accent); color: #fff; }
  .step-label  { font-size: 11px; color: var(--text2); }
  .step.active .step-label { color: var(--accent); font-weight: 600; }

  /* ── Action plan ── */
  .ap-item   { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 16px; margin-bottom: 12px; }
  .ap-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
  .ap-title  { font-size: 14px; font-weight: 600; }
  .ap-meta   { font-size: 12px; color: var(--text2); margin-top: 2px; }

  /* ── Timeline ── */
  .timeline-group  { margin-bottom: 28px; }
  .timeline-label  { font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--text2); margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--border); }

  /* ── Email preview ── */
  .email-preview { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 16px; margin-top: 16px; }
  .email-row     { display: flex; gap: 8px; font-size: 13px; margin-bottom: 4px; }
  .email-key     { color: var(--text2); min-width: 50px; }

  /* ── Misc ── */
  .chip        { display: inline-flex; align-items: center; gap: 6px; background: var(--surface2); border: 1px solid var(--border); border-radius: 20px; padding: 4px 12px; font-size: 12px; }
  .divider     { height: 1px; background: var(--border); margin: 20px 0; }
  .section-title { font-size: 16px; font-weight: 700; margin-bottom: 16px; }
  .empty-state { text-align: center; padding: 48px 24px; color: var(--text2); }
  .empty-icon  { font-size: 40px; margin-bottom: 12px; }
  .note-input  { width: 100%; margin-top: 8px; background: var(--bg); border: 1px solid var(--border); border-radius: 6px; padding: 8px 10px; color: var(--text); font-size: 13px; font-family: var(--font); outline: none; resize: none; min-height: 60px; }
  .note-input:focus { border-color: rgba(249,115,22,.4); }

  /* ── Utility classes ── */
  .flex         { display: flex; }
  .flex-between { display: flex; justify-content: space-between; align-items: center; }
  .flex-gap     { display: flex; gap: 12px; align-items: center; }
  .mt-1 { margin-top: 4px; }  .mt-2 { margin-top: 8px; }
  .mt-3 { margin-top: 12px; } .mt-4 { margin-top: 16px; }
  .mb-4 { margin-bottom: 16px; }
  .text-sm    { font-size: 13px; }
  .text-xs    { font-size: 11px; }
  .text-muted { color: var(--text2); }
  .text-accent { color: var(--accent); }
  .text-green  { color: var(--green); }
  .text-red    { color: var(--red); }
  .font-mono   { font-family: var(--mono); }
  .fw-600      { font-weight: 600; }

  ::-webkit-scrollbar       { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
`;
