/* Connected department modules & Hybrid bots for Ferdinand.
   Platform Base + Per-Bot / Autonomous Work Unit (AWU) scaling; every module plugs into the same company brain. */
window.FERDINAND_ADDONS = {
  price: 5000,
  setupMonths: 1,
  captureSprintModel: "progressive_brackets",
  captureSprintBrackets: [
    { fromSeat: 1,  toSeat: 10,   days14PerSeat: 2500, days30PerSeat: 4000 },
    { fromSeat: 11, toSeat: 20,   days14PerSeat: 2000, days30PerSeat: 3500 },
    { fromSeat: 21, toSeat: null, days14PerSeat: 1500, days30PerSeat: 2500 }
  ],
  captureSprintAnnualWaived: true,
  items: [
    {
      id: "sales", name: "Sales Outbound & CRM", icon: "hp-lion", color: "#56718F",
      line: "Finds new accounts, prepares pre-visit whispers, writes first emails, and tracks live team pipeline.",
      points: ["New accounts found automatically from your territory", "Margin-checked quotes and first emails wait for one tap", "Predictive team pipeline with zero GPS tracking"]
    },
    {
      id: "marketing", name: "Marketing Desk", icon: "hp-rhino", color: "#7C6283",
      line: "Turns real field objections from rep visits into brand-checked LinkedIn posts, collateral, and AI search updates.",
      points: ["Field-driven posts and brochures from your brand kit", "Google and AI search checks with prioritized fixes", "A board of 12 AI marketing advisers, and you choose who sits on it", "Every post waits for human approval"]
    },
    {
      id: "bots", name: "Hybrid AI Bots (API + CDP + Vision)", icon: "hp-leopard", color: "#64805F",
      line: "API-first automation across 55+ apps, plus AI bots in a browser for supplier and courier portals with no API, on Ferdinand's cloud or on your own computer. Scales per bot and AWU.",
      points: ["Compiles repeated portal workflows into fast, deterministic code", "Autonomous Work Units (AWUs) run inside your exact monthly spend cap", "Watch any bot live, audit every step, or take over in one click"]
    },
    {
      id: "stock", name: "Stock & Consignment Sync", icon: "box", color: "#00B5C8",
      line: "Connects Ferdinand directly to your warehouse, lot expiry, and consignment stock system during the 14-Day Capture Sprint.",
      points: ["Live depot and hospital bin checks in 4 seconds", "Automatic expiry, lot traceability, and rotation alerts"]
    },
    {
      id: "finance", name: "Finance Continuous Close", icon: "hp-buffalo", color: "#A17C3F",
      line: "Daily remittance splitting, 3-way supplier invoice matching, fraud checks, and context-aware debtor chases.",
      points: ["Pauses debtor chases automatically when a rep logs a dispute", "Immutable approval and audit trail across every ledger write"]
    }
  ]
};
