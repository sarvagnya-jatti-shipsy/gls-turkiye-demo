/* GLS Türkiye demo · story layer (chapter 0 · "The story").
   Four full-stage slides rendered from window.DEMO into a 1280×780 canvas the shell scales.
     overview · "What we'll show today"   people · "Who does what"
     words    · "Words we use"            clock  · "24 hours of GLSTR10421" (swimlane + stepper + story card)
   API: GLS_STORY.render(el, key, api) where api = { goKey('file:state'), goChapter(n) }.
   Roles and terms follow the FSD (V0.9 · §2 Glossary, §4.3 Personas, §4.4 Roles, §8.2, §12). */
(function () {
'use strict';
var D = window.DEMO, P = D.people, H = D.hero;

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function nm(v) { return typeof v === 'string' ? v.replace(/\s*\(.*\)$/, '') : v.name; }
function ini(n) { return n.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }

/* ---------- icons ---------- */
var IC = {
  user: '<circle cx="8" cy="5.2" r="2.7"/><path d="M2.8 14c.6-2.8 2.7-4.3 5.2-4.3s4.6 1.5 5.2 4.3"/>',
  courier: '<rect x="4.2" y="1.5" width="7.6" height="13" rx="1.6"/><path d="M7 12.5h2"/>',
  branch: '<path d="M2 6.5 8 2.5l6 4V14H2z"/><path d="M6.2 14v-4h3.6v4"/>',
  truck: '<path d="M1.5 4h8v7h-8zM9.5 6.5h3l2 2.3V11h-5"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="11.8" cy="12" r="1.3"/>',
  hub: '<path d="M1.5 6.5 8 3l6.5 3.5V14h-13z"/><path d="M4.5 14V9h7v5M4.5 11.5h7"/>',
  home: '<path d="M2.5 7.5 8 3l5.5 4.5V14h-11z"/><path d="M6.5 14v-3.5h3V14"/>',
  plan: '<path d="M6 2.5 2 4v9.5l4-1.5 4 1.5 4-1.5V2.5L10 4z"/><path d="M6 2.5V12M10 4v9.5"/>',
  send: '<path d="M14 2 7 9M14 2l-4.5 12L7 9 2 6.5z"/>',
  tower: '<path d="M8 2v12M5 14h6M3.5 5.5a6 6 0 0 1 9 0M5.3 7.5a3.4 3.4 0 0 1 5.4 0"/><circle cx="8" cy="9.6" r="1"/>',
  manager: '<circle cx="8" cy="5" r="2.5"/><path d="M3 14c.6-2.6 2.6-4 5-4s4.4 1.4 5 4"/><path d="M6.8 10.3 8 12.2l1.2-1.9"/>',
  hubop: '<rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="M4.5 6v4M6.5 6v4M8 6v4M10 6v4M11.5 6v4"/>',
  wheel: '<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="1.6"/><path d="M8 2v4.4M2.6 10.5l4-1.5M13.4 10.5l-4-1.5"/>',
  box: '<path d="M2 4.8 8 2l6 2.8v6.4L8 14l-6-2.8z"/><path d="M2 4.8 8 7.6l6-2.8M8 7.6V14"/>',
  check: '<path d="m3.2 8.4 3 3 6.6-6.8"/>',
  arrow: '<path d="M3 8h10M9 4l4 4-4 4"/>',
  web: '<rect x="1.5" y="2.5" width="13" height="9.5" rx="1.3"/><path d="M5.5 14.5h5M8 12v2.5"/>',
  phone: '<rect x="4.2" y="1.5" width="7.6" height="13" rx="1.6"/><path d="M7 12.5h2"/>',
  scan: '<path d="M2 5V3h2M12 3h2v2M14 11v2h-2M4 13H2v-2M5 5v6M7 5v6M9.5 5v6M11 5v6"/>',
  route: '<circle cx="4" cy="12" r="1.8"/><circle cx="12" cy="4" r="1.8"/><path d="M5.8 12H10a2 2 0 0 0 0-4H6a2 2 0 0 1 0-4h4.2"/>',
  pin: '<path d="M8 14.5s4.75-4.3 4.75-8A4.75 4.75 0 0 0 3.25 6.5c0 3.7 4.75 8 4.75 8Z"/><circle cx="8" cy="6.5" r="1.6"/>',
  sms: '<path d="M2 3h12v8H6l-3 2.5V11H2z"/>',
  tag: '<path d="M2 2h6l6 6-6 6-6-6z"/><circle cx="5.2" cy="5.2" r="1"/>'
};
function I(k, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + '</svg>'; }

var APPS = {
  portal: ['por', 'web', 'Business portal'],
  dash:   ['web', 'web', 'Ops dashboard'],
  planner:['cus', 'plan', 'Custom planner'],
  live:   ['cus', 'plan', 'Live map'],
  hubops: ['hub', 'phone', 'Hub Ops app'],
  driver: ['drv', 'phone', 'Driver app'],
  track:  ['por', 'sms', 'SMS + tracking page'],
  ct:     ['web', 'tower', 'Control tower']
};
function app(k, label) { var a = APPS[k]; return '<span class="sxapp ' + a[0] + '">' + I(a[1]) + esc(label || a[2]) + '</span>'; }

function head(kicker, title, lede, idx) {
  var dots = ''; for (var i = 0; i < 4; i++) dots += '<i' + (i === idx ? ' class="on"' : '') + '></i>';
  return '<header class="sx-h"><div class="tt"><div class="sx-kick"><img class="gls-logo" src="shared/gls-logo.png" alt="GLS" style="height:22px;width:auto;display:block;border-radius:3px;flex:none">' + esc(kicker) + '</div><h1>' + title + '</h1><div class="lede">' + lede + '</div></div><div class="sx-dots">' + dots + '</div></header>';
}

/* ---------- Istanbul map (inline SVG, projected from lat/lng) ---------- */
function mapSVG() {
  var W = 420, Hh = 214, L0 = 28.75, L1 = 29.30, A0 = 40.92, A1 = 41.13;
  function x(lng) { return ((lng - L0) / (L1 - L0) * W).toFixed(1); }
  function y(lat) { return ((A1 - lat) / (A1 - A0) * Hh).toFixed(1); }
  function poly(pts) { return pts.map(function (p) { return x(p[0]) + ',' + y(p[1]); }).join(' '); }
  var eu = [[28.70, 41.14], [29.065, 41.14], [29.05, 41.10], [29.035, 41.075], [29.02, 41.05], [29.003, 41.035], [28.99, 41.02], [28.975, 41.012], [28.985, 41.005], [28.975, 41.0], [28.93, 40.995], [28.87, 40.977], [28.80, 40.966], [28.70, 40.96]];
  var as = [[29.075, 41.14], [29.06, 41.10], [29.045, 41.075], [29.03, 41.045], [29.018, 41.025], [29.012, 41.005], [29.015, 40.99], [29.02, 40.978], [29.04, 40.972], [29.07, 40.965], [29.11, 40.955], [29.16, 40.94], [29.32, 40.90], [29.32, 41.14]];
  var S = P.shipper, C = P.consignee, KD = D.branches.KDK, BS = D.branches.BSK, HA = D.hubs.AS, HE = D.hubs.EU;
  function pt(o, cls, r) { return '<circle cx="' + x(o.lng) + '" cy="' + y(o.lat) + '" r="' + r + '" class="' + cls + '"/>'; }
  function lbl(o, t, dx, dy, anchor, bold) { return '<text x="' + (+x(o.lng) + dx) + '" y="' + (+y(o.lat) + dy) + '" text-anchor="' + (anchor || 'start') + '"' + (bold ? ' font-weight="700" fill="#071463"' : ' fill="#333"') + '>' + esc(t) + '</text>'; }
  var lh = poly([[HA.lng, HA.lat], [29.10, 41.03], [29.04, 41.062], [28.95, 41.075], [HE.lng, HE.lat]]);
  return '<svg viewBox="0 0 ' + W + ' ' + Hh + '" font-family="-apple-system,Segoe UI,Arial,sans-serif" font-size="9.5">' +
    '<rect width="' + W + '" height="' + Hh + '" fill="#DCE8F3"/>' +
    '<polygon points="' + poly(eu) + '" fill="#F4F2EC" stroke="#B9C9D9" stroke-width="1"/>' +
    '<polygon points="' + poly(as) + '" fill="#EFEDE4" stroke="#B9C9D9" stroke-width="1"/>' +
    '<text x="22" y="22" font-size="9" letter-spacing="2" fill="#9A9CA3" font-weight="700">EUROPE</text>' +
    '<text x="' + (W - 22) + '" y="22" text-anchor="end" font-size="9" letter-spacing="2" fill="#9A9CA3" font-weight="700">ASIA</text>' +
    '<text x="150" y="' + (Hh - 14) + '" font-size="8.5" letter-spacing="1.6" fill="#7d9ab8" font-style="italic">SEA OF MARMARA</text>' +
    '<text transform="translate(' + x(29.052) + ',' + y(41.115) + ') rotate(-62)" font-size="7.5" letter-spacing="1.4" fill="#5d82a8" font-style="italic">BOSPHORUS</text>' +
    '<polyline points="' + lh + '" fill="none" stroke="#071463" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<polyline points="' + lh + '" fill="none" stroke="#FFC400" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<polyline points="' + poly([[S.lng, S.lat], [KD.lng, KD.lat], [HA.lng, HA.lat]]) + '" fill="none" stroke="#13289F" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<polyline points="' + poly([[HE.lng, HE.lat], [BS.lng, BS.lat], [C.lng, C.lat]]) + '" fill="none" stroke="#13289F" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<g fill="#fff" stroke="#13289F" stroke-width="1.6">' + pt(KD, '', 4) + pt(BS, '', 4) + '</g>' +
    '<g fill="#071463" stroke="#FFC400" stroke-width="2">' + '<rect x="' + (x(HA.lng) - 6) + '" y="' + (y(HA.lat) - 6) + '" width="12" height="12" rx="2"/>' + '<rect x="' + (x(HE.lng) - 6) + '" y="' + (y(HE.lat) - 6) + '" width="12" height="12" rx="2"/></g>' +
    '<g fill="#FFC400" stroke="#071463" stroke-width="1.5">' + pt(S, '', 4.5) + pt(C, '', 4.5) + '</g>' +
    lbl(HA, 'Asia hub · Sancaktepe', 0, 18, 'middle', true) + lbl(HE, 'Europe hub · İkitelli', 0, -11, 'middle', true) +
    lbl(KD, 'Kadıköy', 8, 4) + lbl(BS, 'Beşiktaş', -8, -5, 'end') +
    lbl(S, 'Moda Tekstil', -6, 13, 'end') + lbl(C, 'Can Yılmaz', -8, 10, 'end') +
    '<g transform="translate(10,' + (Hh - 44) + ')" font-size="8.5" fill="#333"><rect width="118" height="36" rx="5" fill="#fff" stroke="#E8E6E2"/>' +
    '<line x1="8" y1="12" x2="24" y2="12" stroke="#071463" stroke-width="4"/><line x1="8" y1="12" x2="24" y2="12" stroke="#FFC400" stroke-width="2"/><text x="30" y="15">Line-haul (night)</text>' +
    '<line x1="8" y1="26" x2="24" y2="26" stroke="#13289F" stroke-width="1.6" stroke-dasharray="4 3"/><text x="30" y="29">Courier · shuttle</text></g>' +
    '</svg>';
}

/* ======================= a · overview ======================= */
var CH = [
  { n: 1, h: 'Booking', s: 'Portal, counter or email booking agent', p: P.shipper.contact, r: 'Business customer', apps: ['portal'], fit: 'std' },
  { n: 2, h: 'Branch sees the order', s: 'Kadıköy picks it up in the list', p: nm(P.plannerKDK), r: 'Branch manager · Kadıköy', apps: ['dash'], fit: 'std' },
  { n: 3, h: 'First-mile planning', s: 'Pickup route + dispatch', p: nm(P.plannerKDK), r: 'Planner + dispatcher', apps: ['planner'], fit: 'cus' },
  { n: 4, h: 'Courier pickup', s: '2 / 2 pieces at Moda Tekstil', p: P.courierFM.name, r: 'Courier · Kadıköy', apps: ['driver', 'live'], fit: 'mix' },
  { n: 5, h: 'Kadıköy branch: inscan, bag, load', s: 'Unload van, bag, 18:45 run to the hub', p: nm(P.plannerKDK), r: 'Branch manager · Kadıköy', apps: ['hubops', 'dash'], fit: 'std' },
  { n: 6, h: 'Asia hub: inscan & line-haul', s: 'Run in 19:14; load, freeze, seal, depart 22:00', p: nm(P.hubOpAS), r: 'Hub Supervisor · Asia', apps: ['hubops', 'dash'], fit: 'std' },
  { n: 7, h: 'Europe hub: receive, sort, send', s: 'Seal check, de-bag, sort; 07:30 truck out', p: nm(P.hubOpEU), r: 'Hub Supervisor · Europe', apps: ['hubops', 'dash'], fit: 'std' },
  { n: 8, h: "Hub manager's view", s: 'Today’s runs, progress, exceptions', p: nm(P.hubMgrEU), r: 'Hub Manager · Europe', apps: ['dash'], fit: 'std' },
  { n: 9, h: 'Beşiktaş: receive & plan', s: 'Truck in 08:30; delivery route + dispatch', p: nm(P.plannerBSK), r: 'Planner + dispatcher', apps: ['planner'], fit: 'cus' },
  { n: 10, h: 'Last-mile delivery', s: 'Stop order, guided loading, OTP, POD', p: P.courierLM.name, r: 'Courier → ' + P.consignee.name, apps: ['driver', 'live'], fit: 'mix' },
  { n: 11, h: 'Returns: recon & RTO', s: 'Rider recon, trip sheet, one-click return label', p: nm(P.plannerBSK), r: 'Branch manager', apps: ['dash'], fit: 'std' },
  { n: 12, h: 'Tracking history', s: 'Every scan, one record', p: nm(P.plannerKDK), r: 'Branch manager', apps: ['dash'], fit: 'std' }
];
var FIT = { std: '<span class="tag std">Standard</span>', cus: '<span class="tag cus">Custom</span>', mix: '<span class="tag std">Std</span>' };

function slideOverview() {
  var rows = CH.map(function (c) {
    return '<button class="chr' + (c.fit === 'cus' ? ' custom' : '') + '" data-ch="' + c.n + '"><span class="no">' + c.n + '</span>' +
      '<span class="nm" title="' + esc(c.h + ' · ' + c.s) + '">' + esc(c.h) + '<small>' + esc(c.s) + '</small></span>' +
      '<span class="pp"><span class="av' + (c.fit === 'cus' ? ' sun' : '') + '">' + ini(c.p) + '</span><span>' + esc(c.p) + '<small>' + esc(c.r) + '</small></span></span>' +
      '<span class="apps">' + c.apps.map(function (a) { return app(a); }).join('') + '</span>' +
      '<span class="fit">' + (c.fit === 'mix' ? '<span class="tag std">Std</span> <span class="tag cus">+ map</span>' : FIT[c.fit]) + '</span></button>';
  }).join('');
  var last = D.heroTimeline[D.heroTimeline.length - 1];
  return head('End-to-end demo · what we will show today',
      'One parcel, Asia to Europe, next day',
      'We follow <b>' + H.cn + '</b> from a business booking in Kadıköy to a doorstep OTP in Beşiktaş: two hubs, one overnight line-haul, and every person who touches it.', 0) +
    '<div class="ov">' +
      '<section class="card chs"><div class="chs-head"><span>#</span><span>Chapter</span><span>Who is on screen</span><span>App</span><span style="text-align:right">Fit</span></div>' + rows + '</section>' +
      '<div class="side">' +
        '<section class="card pc"><div class="top"><span class="cn">' + H.cn + '</span><span class="tag std">' + H.pieces + ' pieces · ' + H.weightKg + ' kg</span><span class="ok">Delivered ' + esc(last.t.split(' ').slice(-1)[0]) + '</span></div>' +
          '<div class="facts">' +
            '<div class="fact"><small>Sender · Asia</small><b>' + esc(P.shipper.name) + ' <span>· ' + esc(P.shipper.contact) + ', Kadıköy</span></b></div>' +
            '<div class="fact"><small>Consignee · Europe</small><b>' + esc(P.consignee.name) + ' <span>· Beşiktaş</span></b></div>' +
            '<div class="fact"><small>Booked</small><b>Tue 12 Jan 10:00 <span>· portal</span></b></div>' +
            '<div class="fact"><small>Promise</small><b>Picked up today, delivered next day <span>· Wed 11:05</span></b></div>' +
          '</div><div class="map">' + mapSVG() + '</div></section>' +
        '<section class="card sc"><div class="card-h"><h2>Standard Shipsy vs custom for GLS</h2></div>' +
          '<div class="row"><span class="tag cus">Custom</span><span><b>Planner, dispatch and live map</b> for first and last mile. Planner and dispatcher are separate screens.</span></div>' +
          '<div class="row"><span class="tag std">Standard</span><span>Business portal, consignments, bags, middle mile, Hub Ops app, Driver app, tracking.</span></div>' +
          '<div class="row"><span class="tag std">Standard</span><span>Masters, set up for GLS: TAT, serviceability, routes, connections, vehicle makes, bagging.</span></div>' +
        '</section>' +
      '</div>' +
    '</div>';
}

/* ======================= b · people ======================= */
function who(list) { return '<div class="who">' + list.map(function (w) {
  return w.na ? '<div class="na">' + esc(w.na) + '</div>' : '<div><span class="av">' + ini(w.n) + '</span><span><b>' + esc(w.n) + '</b><span class="pl">' + esc(w.p) + '</span></span></div>'; }).join('') + '</div>'; }
var PEOPLE = [
  { ic: 'user', h: 'Business customer', k: 'External', who: [{ n: P.shipper.contact, p: P.shipper.name + ' · Kadıköy' }],
    r: 'Books parcels, prints labels, downloads POD, cancels and reschedules pickups, manages its own portal users.', apps: ['portal'], ch: '1' },
  { ic: 'manager', h: 'Branch manager', k: 'Branch', who: [{ n: nm(P.plannerKDK), p: 'Kadıköy branch' }, { n: nm(P.plannerBSK), p: 'Beşiktaş branch' }],
    r: 'Runs the branch: unload (inscan) the vans, bag parcels by destination hub, load and seal the evening run, plan review, exceptions. Only role that cancels orders.', apps: ['dash', 'hubops'], ch: '2 · 3 · 5 · 9 · 11' },
  { ic: 'plan', h: 'Planner', k: 'Role · branch / hub', pd: 1, who: [{ na: 'At go-live: the branch manager (hub manager at the hub)' }],
    r: 'Decides which courier takes which parcels and in what order: fixed zones, unplanned parcels by age, optimiser on demand, re-plan for a late truck.', apps: ['planner'], ch: '3 · 9' },
  { ic: 'send', h: 'Dispatcher', k: 'Role · branch / hub', pd: 1, who: [{ na: 'At go-live: the same person as the planner' }],
    r: 'Releases planned trips to couriers and watches the start: trips not started, couriers not checked in, loading not finished, trips not closed.', apps: ['planner', 'live'], ch: '3 · 9 · 10' },
  { ic: 'courier', h: 'Courier (kurye)', k: 'Branch', who: [{ n: P.courierFM.name, p: 'Pickup · Kadıköy · ' + P.courierFM.vehicle }, { n: P.courierLM.name, p: 'Delivery · Beşiktaş · ' + P.courierLM.vehicle }],
    r: 'Goes on duty, picks up, scans every piece into the van, delivers with OTP and photo, records failed attempts.', apps: ['driver'], ch: '4 · 10' },
  { ic: 'hubop', h: 'Hub Supervisor', k: 'Hub · day-to-day', who: [{ n: nm(P.hubOpAS), p: D.hubs.AS.name }, { n: nm(P.hubOpEU), p: D.hubs.EU.name }],
    r: 'Does the hub’s day-to-day work: opens the system-created runs, receives and unloads them (inscan), de-bags and sorts, loads, freezes and departs them with seal and odometer.', apps: ['hubops', 'dash'], ch: '6 · 7' },
  { ic: 'wheel', h: 'Line-haul driver', k: 'Middle mile', who: [{ n: P.lineHaulDriver.name, p: H.mmVehicle + ' · ' + H.mmTrip }],
    r: 'Drives the sealed runs: hub ↔ hub overnight, hub ↔ branch shuttles, sometimes a double shift. Seal and odometer go on the trip.', apps: [['driver', 'Driver app · own user type']], ch: '6 · 7' },
  { ic: 'hub', h: 'Hub Manager', k: 'Hub · planning + monitoring', who: [{ n: nm(P.hubMgrEU), p: 'Europe hub manager' }],
    r: 'Plans and monitors the hub: capacity, extra vehicles, today’s runs and exceptions. Alerted on a seal mismatch. The Hub Supervisor does the day-to-day floor work.', apps: ['dash'], ch: '8' },
  { ic: 'tower', h: 'Regional manager', k: 'Control tower', who: [{ na: 'Not on screen today: sees every trip in this demo' }],
    r: 'Watches all hubs and branches in the region and handles exceptions. Hires and removes couriers, edits vehicles, approves spot vehicles and extra staff.', apps: ['ct'], ch: 'all' },
  { ic: 'home', h: 'Consignee', k: 'External', who: [{ n: P.consignee.name, p: 'Ihlamurdere Cad. 38 · Beşiktaş' }],
    r: 'Gets the SMS tracking link, sees the courier’s live location, gives the OTP at the door.', apps: ['track'], ch: '10' }
];
function slidePeople() {
  var cards = PEOPLE.map(function (c) {
    return '<article class="card pcard' + (c.pd ? ' pd' : '') + '"><div class="rl"><span class="ic">' + I(c.ic) + '</span><h3>' + esc(c.h) + '<small>' + esc(c.k) + '</small></h3></div>' +
      who(c.who) + '<div class="rsp">' + esc(c.r) + '</div>' +
      '<div class="ft">' + c.apps.map(function (a) { return Array.isArray(a) ? app(a[0], a[1]) : app(a); }).join('') +
      '<span class="chn">Chapters <b>' + esc(c.ch) + '</b></span></div></article>';
  }).join('');
  return head('Personas · roles and responsibilities (FSD §4.3, §4.4)',
      'Who does what',
      'Ten people move the parcel. Each one works in <b>one app</b>, and the demo shows exactly their screen.', 1) +
    '<div class="pg">' + cards + '</div>' +
    '<section class="card pvd"><div class="k">Planner vs dispatcher<small>Two roles, two screens</small></div>' +
      '<div class="c"><b>Planner = the plan</b>Who takes which parcels, in what order. Runs at a fixed time per branch, set to the hub truck’s planned departure.</div>' +
      '<div class="c"><b>Dispatcher = the start</b>Hands the trips to couriers and watches them leave: not started, not checked in, loading not done, not closed.</div>' +
      '<div class="c gls"><b>At GLS today</b>No dedicated planner: the branch manager does both at a branch, the Hub Manager at the hub. Shipsy still builds two screens, because GLS expects the roles to split as volume grows.</div></section>';
}

/* ======================= c · words ======================= */
var WORDS = [
  { ic: 'box', h: 'The parcel', t: [
    ['Consignment (CN)', 'One parcel under one tracking number. We say “parcel” on screen.', H.cn],
    ['Piece (HU)', 'One box of a multi-piece parcel (up to 15). Each piece is scanned and tracked.', '-001 · -002'],
    ['Softdata', 'Parcel data from the booking, before anyone has scanned the parcel.', 'Softdata Received'],
    ['TAT', 'Promised transit time for origin × destination × service, with a cut-off.', '1 day · 18:00'],
    ['Serviceability', 'Which postcodes we serve, on which days, for which service.', '34710 → 34353'],
    ['Inscan at Hub', 'Scan-in at the first branch and at every hub on the way. “Reached at Hub” is only the destination branch.', '17:20 · 19:14'],
    ['Sort', 'Scan that tells the hub where the parcel goes next.', '→ BESIKTAS']
  ] },
  { ic: 'route', h: 'Moving it', t: [
    ['First mile', 'Pickup at the sender and the run to the origin hub.', 'Kadıköy'],
    ['Middle mile', 'Scheduled sealed runs: branch → hub, hub → hub, hub → branch.', '18:45 · 22:00 · 07:30'],
    ['Last mile', 'Branch to the consignee’s door, on a courier trip.', 'Beşiktaş'],
    ['Trip', 'One run by one vehicle. Courier trips are made in the planner; middle-mile trips are created by the system from the connection schedule.', H.mmTrip],
    ['Route', 'The fixed path a middle-mile trip follows between nodes.', H.mmRoute],
    ['Connection', 'A scheduled departure or arrival on a route; the system creates each middle-mile trip from it.', '22:00 → 03:50'],
    ['Line-haul', 'Hub to hub. At go-live only Asia hub ↔ Europe hub, overnight.', H.mmVehicle]
  ] },
  { ic: 'hub', h: 'At the hub', t: [
    ['Bag · bagging', 'The origin branch bags parcels (0–25 kg) per destination hub, in one numbered bag.', H.bag],
    ['Freeze', 'Locks a trip after loading: nothing more is added before departure.', '21:46'],
    ['Seal', 'One-time numbered seal on the truck door for every run, checked at receive.', H.seal],
    ['Dock out · gate out', 'Optional scans as the truck leaves the dock and the gate; GLS does not use them at go-live.', 'optional'],
    ['Receive', 'Seal and odometer check before unloading. A seal mismatch blocks it.', '03:52'],
    ['De-bag', 'Open a received bag and scan its parcels out of it.', '04:16'],
    ['Odometer', 'Km reading at departure and arrival, stored on the trip.', H.odometerOut.toLocaleString('en')]
  ] },
  { ic: 'plan', h: 'Planning and delivery', t: [
    ['Planner', 'Screen that turns parcels into courier trips: zones, optimiser on demand.', 'Custom', 'cus'],
    ['Dispatch', 'Hands planned trips to couriers and watches them start.', 'Custom', 'cus'],
    ['Live map', 'Couriers and stops moving in real time, next to the plan.', 'Custom', 'cus'],
    ['Scan-count gap', 'Planned parcels not scanned at loading. It warns, it does not block.', 'warns', 'ok'],
    ['Geofence', 'Area around the address. Acting outside it warns and is logged.', '8 m'],
    ['OTP · POD', 'A 4-digit SMS code, always required. POD = OTP, signature and photo.', H.otp],
    ['Reattempt', 'A failed parcel stays at the branch; back on a trip the same day if the customer calls.', '15:20']
  ] }
];
function slideWords() {
  var cols = WORDS.map(function (g) {
    return '<section class="card glc"><div class="card-h"><span class="ic">' + I(g.ic) + '</span><h2>' + esc(g.h) + '</h2></div><dl>' +
      g.t.map(function (t) { return '<div class="t"><dt>' + esc(t[0]) + '<span class="ex' + (t[3] ? ' ' + t[3] : '') + '">' + esc(t[2]) + '</span></dt><dd>' + esc(t[1]) + '</dd></div>'; }).join('') +
      '</dl></section>';
  }).join('');
  return head('Glossary · in GLS terms (FSD §2)', 'Words we use', 'One line each, with the value you will see on screen for <b>' + H.cn + '</b>.', 2) + '<div class="gl">' + cols + '</div>';
}

/* ======================= d · the clock ======================= */
var LANES = [
  { k: 'customer', ic: 'user', n: 'Customer' },
  { k: 'courier', ic: 'courier', n: 'Courier' },
  { k: 'branch', ic: 'branch', n: 'Branch' },
  { k: 'truck', ic: 'truck', n: 'Line-haul · shuttle' },
  { k: 'hub', ic: 'hub', n: 'Hub' },
  { k: 'consignee', ic: 'home', n: 'Consignee' }
];
var nB = nm(P.plannerKDK), nS = nm(P.plannerBSK), nM = nm(P.hubOpAS), nL = nm(P.hubOpEU), nSA = nm(P.hubMgrEU);
var EV = [
  { lane: 'customer', d: 'Tue', t: '10:00', h: 'Booked on the business portal', who: P.shipper.contact, role: P.shipper.name,
    w: 'At 10:00 Elif books 2 pieces to Can Yılmaz in Beşiktaş. The labels print and the pickup is for today.',
    rule: 'Same-day pickup, next-day delivery within Istanbul. The Istanbul cut-off is 18:00.', go: 'portal:booked' },
  { lane: 'branch', d: 'Tue', t: '10:04', h: 'Added to a running pickup trip', who: nB, role: 'Branch manager, as planner',
    w: 'Couriers left at 09:30, so the pickup lands in Unplanned. Burak adds it to Emre Şahin’s trip KADIKOY000041, already on the road, as the next stop.',
    rule: 'Started trips take new pickups; no new trip and no second dispatch. The branch manager plans and dispatches at go-live.', go: 'planner:fm-planned' },
  { lane: 'courier', d: 'Tue', t: '10:05', h: 'New pickup in the courier app', who: P.courierFM.name, role: 'Courier · ' + P.courierFM.vehicle,
    w: 'Moda Tekstil appears at the top of Emre’s Pending Tasks, marked New, ETA 11:10. The pickup moves to Out For Pickup.',
    rule: 'The courier app updates as soon as the branch applies the change; the live map follows the van.', go: 'driver:pu-tasks' },
  { lane: 'courier', d: 'Tue', t: '11:18', h: 'Picked up, 2 / 2 pieces', who: P.courierFM.name, role: 'Courier · Moda Cad. 112',
    w: 'Emre checks in inside the geofence and scans both pieces. Status: Pickup Completed.',
    rule: 'Multi-piece parcels are scanned per piece. The geofence is a soft check: outside it warns and logs.', go: 'driver:pu-done' },
  { lane: 'branch', d: 'Tue', t: '17:20', h: 'Inscan at Kadıköy', who: nB, role: 'Branch manager · Hub Ops app',
    w: 'Emre is back at Kadıköy at 17:20: Burak scans the pickups off his van (FLM Unloading) and the trip closes. The parcel is Inscan at Hub at Kadıköy, its first hub.',
    rule: 'Inscan at Hub at the first branch and at every hub on the way; Reached at Hub only at the destination branch.', go: 'hubops:flm-fm-scan' },
  { lane: 'branch', d: 'Tue', t: '17:45', h: 'Bagged in ' + H.bag, who: nB, role: 'Branch manager · Kadıköy',
    w: 'Burak creates bag GLSBAG045 to IST_EU_HUB at 17:35, scans 14 parcels into it (the hero at 17:45) and seals it at 17:55.',
    rule: 'The origin branch bags parcels up to 25 kg by destination hub; bags have their own number series.', go: 'hubops:bag-scan', go2: ['Bag record on the web', 'bags:sealed'] },
  { lane: 'truck', d: 'Tue', t: '18:45', h: 'Branch → hub run', who: nB, role: 'Van 34 KDK 290 · ' + H.branchToHubTrip,
    w: 'Burak scans the bags onto the 18:45 run KADIKOY_AS_000019 from 18:20, freezes it, enters seal ' + H.branchRunSeal + ' and the odometer, and the van leaves for the Asia hub.',
    rule: 'Every middle-mile run is sealed: branch → hub, hub → hub, hub → branch.', go: 'hubops:br-departed', go2: ['Loading the run · 18:31', 'hubops:br-load'] },
  { lane: 'hub', d: 'Tue', t: '19:14', h: 'Inscan at the Asia hub', who: nM, role: 'Hub Supervisor · Sancaktepe',
    w: 'Murat checks seal ' + H.branchRunSeal + ', receives the Kadıköy run and unloads it: GLSBAG045 and the hero are Inscan at Hub at Sancaktepe, still sealed for Europe.',
    rule: 'A hub sorts, runs the line-haul and stores overnight. It takes no bookings.', go: 'hubops:br-received', go2: ['Asia hub parcel list', 'consignments:list-ashub'] },
  { lane: 'hub', d: 'Tue', t: '21:46', h: 'Loaded and frozen', who: nM, role: 'Hub Ops app · Dock 2',
    w: 'From about 21:15 Murat opens trip ' + H.mmTrip + ', which the system created from the 22:00 connection, and scans the bags onto ' + H.mmVehicle + '. At 21:46 he freezes the trip.',
    rule: 'Freeze locks the trip after loading: nothing more is added before departure.', go: 'hubops:mm-frozen' },
  { lane: 'truck', d: 'Tue', t: '22:00', h: 'Sealed and departed', who: nM, role: 'Driver ' + P.lineHaulDriver.name,
    w: 'Seal ' + H.seal + ' and odometer ' + H.odometerOut.toLocaleString('en') + ' are entered and the trip departs at 22:00.',
    rule: 'Seal number and odometer at every departure; the web Middle Mile tabs move to Departed.', go: 'hubops:departed' },
  { lane: 'truck', d: 'Night', t: '22–04', h: 'Across the Bosphorus', who: P.lineHaulDriver.name, role: 'Line-haul driver · ' + H.mmVehicle, bos: 1,
    w: 'The tautliner runs IST_AS_EU_LH overnight with 46 bags. The Europe hub sees it as an expected vehicle.',
    rule: 'Line-haul crosses the Bosphorus only between the two hubs, overnight (22:00 → 03:50 at İkitelli, Inscan 03:52).', go: 'middlemile:trip-detail' },
  { lane: 'hub', d: 'Wed', t: '03:52', h: 'Inscan at the Europe hub', who: nL, role: 'Hub Supervisor · İkitelli',
    w: 'Levent scans seal ' + H.seal + ' and the odometer at İkitelli. The seal matches, so the trip is received: Inscan at Hub.',
    rule: 'Seal mismatch: the trip cannot be received and the hub manager (' + nSA + ') is alerted.', go: 'hubops:receive', go2: ['Side path: seal mismatch', 'hubops:receive-mismatch'] },
  { lane: 'hub', d: 'Wed', t: '04:20', h: 'Unloaded, de-bagged, sorted', who: nL, role: 'Hub Supervisor · İkitelli',
    w: 'Unloaded 04:08, GLSBAG045 opened 04:16, and the sort scan sends both pieces to Beşiktaş at about 04:20.',
    rule: 'Hub sort runs 04:00–05:00, so the morning trucks leave full.', go: 'hubops:debag-select', go2: ['Sort to Beşiktaş', 'hubops:sort'] },
  { lane: 'truck', d: 'Wed', t: '07:30', h: 'Hub → branch truck, plan runs', who: nL, role: 'Hub Supervisor · İkitelli',
    w: 'Levent loads the system-created trip ' + H.hubToBranchTrip + ' for Beşiktaş, freezes it, seals it with ' + H.hubToBranchSeal + ' and it leaves İkitelli at 07:30. Its planned departure also runs Beşiktaş’s last-mile plan.',
    rule: 'The plan runs at a fixed time per branch, set to the hub truck’s planned departure.', go: 'hubops:eb-departed', go2: ['Loading the 07:30 truck', 'hubops:eb-load'] },
  { lane: 'branch', d: 'Wed', t: '08:30', h: 'At Beşiktaş branch', who: nS, role: 'Branch manager · Beşiktaş',
    w: 'The truck reaches Beşiktaş at 08:30: Selin checks seal ' + H.hubToBranchSeal + ' and unloads it, so the parcel is Reached at Hub at its destination branch.',
    rule: 'Reached at Hub only at the destination branch. Hub truck at the branch 08:30; couriers out at 09:30.', go: 'hubops:bsk-unloaded', go2: ['Seal check at Beşiktaş', 'hubops:bsk-receive'] },
  { lane: 'branch', d: 'Wed', t: '08:52', h: 'Delivery route confirmed', who: nS, role: 'Branch manager, as planner + dispatcher',
    w: 'Selin reviews the plan and confirms trip BESIKTAS000087 for Ozan Çelik: the hero is stop 4 of 8.',
    rule: 'Planner and dispatcher are separate screens; at GLS the branch manager does both today.', go: 'planner:lm-planned' },
  { lane: 'courier', d: 'Wed', t: '09:34', h: 'Loaded by group, out for delivery', who: P.courierLM.name, role: 'Courier · ' + P.courierLM.vehicle,
    w: 'Ozan checks the stops in the planner’s order, scans the parcels into van sections by that order, freezes the load and starts the trip at 09:34.',
    rule: 'A scan-count gap warns the courier and lists the missing parcels. It does not block the trip.', go: 'driver:lm-load' },
  { lane: 'courier', d: 'Wed', t: '10:41', h: 'Stop 3 not at home', who: P.courierLM.name, role: 'Stop 3 · ' + D.failedExample.cn,
    w: 'Deniz Aksoy is not available. Ozan records the failed attempt with a reason and a photo, and moves on.',
    rule: 'Undelivered parcels stay at the branch. Reattempt the same day if the customer calls back (15:20).', go: 'driver:lm-reason', go2: ['Same-day reattempt · 15:20', 'driver:lm-reattempted'] },
  { lane: 'consignee', d: 'Wed', t: '11:05', h: 'Delivered with OTP', who: P.consignee.name, role: 'Consignee · served by ' + P.courierLM.name,
    w: 'Ozan arrives 8 m inside the geofence at 11:02, scans both pieces, Can gives OTP ' + H.otp + ', signs, and a POD photo is taken.',
    rule: 'OTP is always required. Photo proof is required. No COD.', go: 'driver:lm-otp', go2: ['Delivered · live map', 'driver:lm-delivered'] }
];
var MILESTONES = [[1, 'Booked', 'Tue 10:00'], [4, 'Picked up', 'Tue 11:18'], [5, 'Inscan Kadıköy', '17:20'], [6, 'Bagged', '17:45'], [8, 'Asia hub', '19:14'], [10, 'Line-haul out', '22:00'],
  [12, 'Europe hub', 'Wed 03:52'], [13, 'Sorted', '04:20'], [15, 'At Beşiktaş', '08:30'], [17, 'Out for delivery', '09:34'], [19, 'Delivered', '11:05']];
var BOS = 11, sel = 1;
/* GLS SMS to the consignee (phone/consignee.html): small markers on the Consignee lane, click = jump to that step */
var SMS_AT = { '09:34': ['consignee:sms-ofd', 'Wed 09:34 · SMS to ' + P.consignee.name + ': out for delivery, tracking link, OTP ' + H.otp],
               '11:05': ['consignee:sms-delivered', 'Wed 11:06 · SMS to ' + P.consignee.name + ': delivered, rate your delivery'] };

function slideClock() {
  var cols = EV.length, h = '<div class="lane" id="laneGrid">';
  h += '<div class="band blank"></div><div class="band as">Asia side · Kadıköy → Sancaktepe</div><div class="band bos">Bosphorus</div><div class="band eu">Europe side · İkitelli → Beşiktaş</div>';
  h += '<div class="tm"></div>' + EV.map(function (e, i) { return '<div class="tm' + (i + 1 === BOS ? ' bos' : '') + (i === -1 ? ' brk' : '') + '"><b>' + e.t + '</b>' + e.d + '</div>'; }).join('');
  LANES.forEach(function (l, li) {
    var lastRow = li === LANES.length - 1;
    h += '<div class="lh' + (lastRow ? ' last' : '') + '"' + (lastRow ? ' style="border-bottom:0"' : '') + '>' + I(l.ic) + esc(l.n) + '</div>';
    EV.forEach(function (e, i) {
      h += '<div class="cell' + (i + 1 === BOS ? ' bos' : '') + (i === -1 ? ' brk' : '') + (lastRow ? ' last' : '') + '">' +
        (e.lane === l.k ? '<button type="button" class="dot" data-ev="' + (i + 1) + '" title="' + esc((i + 1) + '. ' + e.h) + '">' + (i + 1) + '</button>' : '') +
        (l.k === 'consignee' && SMS_AT[e.t] ? '<button type="button" class="sms-mk' + (e.lane === l.k ? ' with-dot' : '') + '" data-go="' + SMS_AT[e.t][0] + '" title="' + esc(SMS_AT[e.t][1]) + '">SMS</button>' : '') + '</div>';
    });
  });
  h += '<svg class="links" id="laneSvg"></svg></div>';
  return head('The clock · booked Tue 10:00 → delivered Wed 11:05 (night compressed)',
      '24 hours of ' + H.cn,
      'Who touches the parcel, when, and on which side of the Bosphorus. <b>Click a dot</b> for the story, then jump straight into the demo.', 3) +
    '<section class="card lane-card">' + h + '<div class="lane-cap"><span><i class="d"></i>Done</span><span><i class="n"></i>This moment</span><span><i></i>Still to come</span><span class="sp"></span><span>Booked Tue 10:00 · line-haul 22:00 → 03:50 (Inscan 03:52) · delivered Wed 11:05</span></div></section>' +
    '<section class="card stp" id="stp"></section>' +
    '<section class="card ev" id="evCard"></section>';
}

function laneName(k) { return LANES.filter(function (l) { return l.k === k; })[0].n; }
function stepKeyLabel(api, key) { var s = api.find(key); return s ? s.label + ' · step ' + s.num : key; }

function paintClock(root, api) {
  root.querySelectorAll('.dot').forEach(function (d) {
    var n = +d.getAttribute('data-ev');
    d.className = 'dot' + (n < sel ? ' done' : n === sel ? ' now' : '');
  });
  // links: drawn after the cards below are filled (their height changes the lane rows), and again whenever the grid resizes
  var grid = root.querySelector('#laneGrid');
  function drawLinks() {
  var svg = root.querySelector('#laneSvg');
  var pts = [].slice.call(root.querySelectorAll('.dot')).sort(function (a, b) { return a.getAttribute('data-ev') - b.getAttribute('data-ev'); }).map(function (d) {
    var c = d.parentNode; return [c.offsetLeft + d.offsetLeft + d.offsetWidth / 2, c.offsetTop + d.offsetTop + d.offsetHeight / 2];
  });
  var W = grid.offsetWidth, Hh = grid.offsetHeight;
  svg.setAttribute('width', W); svg.setAttribute('height', Hh); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Hh);
  function path(ps) { return ps.map(function (q, i) { if (!i) return 'M' + q[0] + ' ' + q[1]; var a = ps[i - 1], mx = (a[0] + q[0]) / 2; return 'C' + mx + ' ' + a[1] + ' ' + mx + ' ' + q[1] + ' ' + q[0] + ' ' + q[1]; }).join(' '); }
  svg.innerHTML = '<path d="' + path(pts) + '" fill="none" stroke="#BFC7EE" stroke-width="2" stroke-dasharray="4 4"/>' +
    (sel > 1 ? '<path d="' + path(pts.slice(0, sel)) + '" fill="none" stroke="#13289F" stroke-width="2.5"/>' : '');
  }
  // stepper
  root.querySelector('#stp').innerHTML = MILESTONES.map(function (m, i) {
    var nextM = MILESTONES[i + 1] ? MILESTONES[i + 1][0] : 99;
    var cls = m[0] <= sel ? (sel < nextM ? 'now' : 'done') : '';
    if (sel === EV.length && m[0] === EV.length) cls = 'done';
    return '<button class="' + cls + '" data-ev="' + m[0] + '"><span class="c">' + (cls === 'done' ? I('check') : i + 1) + '</span><span>' + esc(m[1]) + '<small>' + esc(m[2]) + '</small></span></button>';
  }).join('');
  // story card
  var e = EV[sel - 1];
  var side = e.bos ? 'Bosphorus' : sel < BOS ? 'Asia side' : 'Europe side';
  root.querySelector('#evCard').innerHTML =
    '<div class="when"><span class="n">' + sel + '</span><span class="d">' + esc(e.d === 'Night' ? 'Tue → Wed' : e.d + ' ' + (e.d === 'Mon' ? '11' : e.d === 'Tue' ? '12' : '13') + ' Jan') + '</span><span class="t">' + esc(e.t === '22–04' ? '22:00–03:50' : e.t) + '</span></div>' +
    '<div class="body"><h3>' + esc(e.h) + '<span class="lanechip">' + esc(laneName(e.lane)) + '</span><span class="side-tag">' + side + '</span></h3>' +
      '<div class="what">' + esc(e.w) + '</div>' +
      '<div class="meta"><span class="av">' + ini(e.who) + '</span><b>' + esc(e.who) + '</b><span>· ' + esc(e.role) + '</span></div>' +
      '<div class="rule">' + I('check') + '<span>' + esc(e.rule) + '</span></div></div>' +
    '<div class="go"><button class="golink primary" data-go="' + e.go + '"><span class="sp">Show in demo<small>' + esc(stepKeyLabel(api, e.go)) + '</small></span>' + I('arrow') + '</button>' +
      (e.go2 ? '<button class="golink" data-go="' + e.go2[1] + '"><span class="sp">' + esc(e.go2[0]) + '<small>' + esc(stepKeyLabel(api, e.go2[1])) + '</small></span>' + I('arrow') + '</button>' : '') +
      '<button class="golink" data-nav="' + (sel < EV.length ? sel + 1 : 1) + '"><span class="sp">' + (sel < EV.length ? 'Next moment' : 'Back to the start') + '<small>' + esc(sel < EV.length ? (sel + 1) + '. ' + EV[sel].h : '1. ' + EV[0].h) + '</small></span>' + I('arrow') + '</button></div>';
  drawLinks();
  if (window.ResizeObserver && !grid._ro) { grid._ro = new ResizeObserver(function () { drawLinks(); }); grid._ro.observe(grid); }
}

/* ======================= render ======================= */
var SLIDES = { overview: slideOverview, people: slidePeople, words: slideWords, clock: slideClock };
var bound = null;
function render(el, key, api) {
  el.innerHTML = '<div class="sx sx-' + key + '">' + SLIDES[key]() + '</div>';
  if (key === 'clock') paintClock(el, api);
  if (bound !== el) {
    bound = el;
    el.addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-ev],[data-go],[data-ch],[data-nav]'); if (!t) return;
      if (t.hasAttribute('data-go')) { el.__api.goKey(t.getAttribute('data-go')); return; }
      if (t.hasAttribute('data-ch')) { el.__api.goChapter(+t.getAttribute('data-ch')); return; }
      sel = +(t.getAttribute('data-ev') || t.getAttribute('data-nav'));
      paintClock(el, el.__api);
    });
  }
  el.__api = api;
}
window.GLS_STORY = { relayout: function (el) { if (el.querySelector('#laneGrid')) paintClock(el, el.__api); }, render: render, events: EV, select: function (n) { sel = n; } };
})();
