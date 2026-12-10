/* Connected department modules for Ferdinand. Every module plugs into the same company brain. */
window.FERDINAND_ADDONS = {
  price: 5000,
  setupMonths: 1,
  items: [
    {
      id: "sales", name: "Sales Outbound & CRM", icon: "hp-lion", color: "#1E86FC",
      line: "Finds new accounts, prepares pre-visit whispers, writes first emails, and tracks live team pipeline.",
      points: ["New accounts found automatically", "Margin-checked quotes and first emails wait for one tap", "Predictive team pipeline with zero GPS tracking"]
    },
    {
      id: "marketing", name: "Marketing Desk", icon: "hp-rhino", color: "#8F59F9",
      line: "Turns real field objections from rep visits into brand-checked LinkedIn posts, collateral, and AI search updates.",
      points: ["Field-driven posts and brochures from your brand kit", "Google and AI search checks with prioritized fixes", "Every post waits for human approval"]
    },
    {
      id: "bots", name: "Hybrid AI Bots", icon: "hp-leopard", color: "#14C16F",
      line: "API-first automation across 55+ apps, plus live cloud computers for legacy supplier and courier portals.",
      points: ["Compiles repeated portal tasks into fast repeatable code", "Nightly integrity audits catch silent invoice and stock leaks", "Watch any bot live or take over in one click"]
    },
    {
      id: "stock", name: "Stock Sync", icon: "box", color: "#00B5C8",
      line: "Connects Ferdinand directly to your warehouse, lot expiry, and consignment stock system during setup.",
      points: ["Live depot and hospital bin checks in 4 seconds", "Automatic expiry and rotation alerts"]
    },
    {
      id: "finance", name: "Finance Continuous Close", icon: "hp-buffalo", color: "#F59312",
      line: "Daily remittance splitting, 3-way supplier invoice matching, fraud checks, and context-aware debtor chases.",
      points: ["Pauses debtor chases automatically when a rep logs a dispute", "Immutable approval and audit trail"]
    }
  ]
};
