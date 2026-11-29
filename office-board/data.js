// ============================================================
//  BeMoreFab Christmas office board: THE BIT TO EDIT
//  Dates are YYYY-MM-DD. Save, push, and the TV picks it up
//  within 10 minutes (it refreshes itself).
// ============================================================
window.BOARD = {
  firstMonday: "2026-11-30",   // board shows 4 weeks from here
  christmas:   "2026-12-25",

  // ---- Things happening (shown on the calendar) ----
  // style: "hero" = big coloured card, "away" = someone out, "" = normal
  events: [
    { date: "2026-12-01", icon: "🙌", title: "Sky Volunteer Day", style: "hero" },
    { date: "2026-12-02", icon: "⭐", title: "Danny Rose coming in" },
    { date: "2026-12-03", icon: "📊", title: "Policy & Finance meeting", time: "9 to 11am" },
    { date: "2026-12-05", icon: "🎅", title: "Santa Fun Run", style: "hero" },
    { date: "2026-12-07", icon: "🤝", title: "Gateway HR: Charity of the Year 2027", time: "10am" },
    { date: "2026-12-07", icon: "🎬", title: "Andy at the Marvel premiere", time: "Evening", style: "away" },
    { date: "2026-12-08", icon: "🏇", title: "NYD Race Day check-in", time: "10.30am" },
    { date: "2026-12-09", icon: "💷", title: "Andy in Watford: cheque presentation", time: "1.30pm", style: "away" },
    { date: "2026-12-09", icon: "🍽️", title: "Trustees' Christmas meal", time: "Evening" },
    { date: "2026-12-10", icon: "🧡", title: "Anthony Nolan monthly", time: "10.30am" },
    { date: "2026-12-12", icon: "🎄", title: "12 Days starts!", style: "hero" },
    { date: "2026-12-15", icon: "🎶", title: "Carol service, Doncaster", time: "4pm", style: "away" },
    { date: "2026-12-16", icon: "🥢", title: "Staff Christmas get-together", time: "From 1pm" },
    { date: "2026-12-18", icon: "🎓", title: "Education breaks up", style: "hero" }
  ],

  // ---- Stretches of time (the ribbons along the bottom of the days) ----
  bands: [
    { from: "2026-11-30", to: "2026-12-04", icon: "🎅", label: "Santa Fun Run prep", colour: "gold" },
    { from: "2026-12-12", to: "2026-12-23", icon: "✨", label: "12 Days of Christmas", colour: "red" },
    { from: "2026-12-14", to: "2026-12-18", icon: "🎁", label: "Gift deliveries week", colour: "orange" }
  ],

  // ---- What we need to achieve (right-hand list + flags on the calendar) ----
  // set done: true to tick it off. short = the label on the calendar flag
  tasks: [
    { due: "2026-12-01", title: "Finalise the 12 Days of Christmas", short: "12 Days finalised", detail: "Decide what's going out each day", done: false },
    { due: "2026-12-04", title: "Santa Fun Run prep all done", short: "Fun Run prep done", detail: "Everything ready for Saturday", done: false },
    { due: "2026-12-04", title: "Corby hub Christmas list finalised", short: "Corby hub list final", detail: "Who gets presents & food vouchers, with addresses", done: false },
    { due: "2026-12-18", title: "All Christmas gifts delivered", short: "All gifts delivered", detail: "Holiday Inn, Woodway and the other care packages", done: false }
  ],

  // ---- Ongoing (no fixed date yet) ----
  ongoing: [
    { title: "Charity Shop Live (January)", detail: "Letters out + social posts asking for donations", progress: { label: "items collected", now: 0, target: 2000, note: "to find the best 600" } }
  ]
};
