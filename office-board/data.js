// ============================================================
//  BeMoreFab Christmas office board: THE BIT TO EDIT
//  Dates are YYYY-MM-DD. The TV picks up changes within
//  10 minutes (it refreshes itself).
// ============================================================
window.BOARD = {
  firstMonday: "2026-11-30",   // board shows 4 weeks from here
  christmas:   "2026-12-25",

  // ---- Things happening (shown on the calendar) ----
  // style: "hero" = big red card, "away" = someone out of the office, "" = normal
  events: [
    { date: "2026-12-01", title: "Sky Volunteer Day", style: "hero" },
    { date: "2026-12-01", title: "RS Christmas market" },
    { date: "2026-12-02", title: "Danny Rose coming in" },
    { date: "2026-12-03", title: "Policy & Finance meeting", time: "9 to 11am" },
    { date: "2026-12-05", title: "Santa Fun Run", style: "hero" },
    { date: "2026-12-07", title: "Gateway HR: Charity of the Year 2027", time: "10am" },
    { date: "2026-12-07", title: "Andy at the Marvel premiere", time: "Evening", style: "away" },
    { date: "2026-12-08", title: "NYD Race Day check-in", time: "10.30am" },
    { date: "2026-12-09", title: "Andy in Watford: cheque presentation", time: "1.30pm", style: "away" },
    { date: "2026-12-09", title: "Trustees' Christmas meal", time: "Evening" },
    { date: "2026-12-09", title: "Kingswood swabbing", time: "Linda + 1 to attend" },
    { date: "2026-12-10", title: "Anthony Nolan monthly", time: "10.30am" },
    { date: "2026-12-12", title: "12 Days starts!", style: "hero" },
    { date: "2026-12-16", title: "Staff Christmas get-together", time: "From 1pm" },
    { date: "2026-12-18", title: "Education breaks up", style: "hero" }
  ],

  // ---- Stretches of time (the ribbons along the bottom of the days) ----
  // colour: "gold", "red" or "berry"
  bands: [
    { from: "2026-11-30", to: "2026-12-04", label: "Santa Fun Run prep", colour: "gold" },
    { from: "2026-12-12", to: "2026-12-23", label: "12 Days of Christmas", colour: "red" },
    { from: "2026-12-14", to: "2026-12-18", label: "Gift deliveries week", colour: "berry" }
  ],

  // ---- What we need to achieve, grouped into the week the "by" date falls in ----
  // set done: true to tick it off
  goals: [
    { by: "2026-12-04", title: "Finalise the 12 Days of Christmas", detail: "What's going out each day", done: false },
    { by: "2026-12-04", title: "Santa Fun Run prep all done", detail: "Everything ready for Saturday", done: false },
    { by: "2026-12-04", title: "Corby hub Christmas list finalised", detail: "Presents & food vouchers, with addresses", done: false },
    { by: "2026-12-11", title: "Website check-in", detail: "", done: false },
    { by: "2026-12-18", title: "All Christmas gifts delivered", detail: "Holiday Inn, Woodway and the other care packages", done: false },
    { by: "2026-12-18", title: "NYD Race Day finalised", detail: "Everything sorted for New Year's Day", done: false }
  ],

  // ---- Shown in the last week's box (no fixed date yet) ----
  ongoing: [
    { title: "Charity Shop Live (January)", detail: "Letters out + social posts asking for donations", progress: { label: "items collected", now: 0, target: 2000, note: "to find the best 600" } }
  ]
};
