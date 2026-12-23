/* GLS Türkiye demo · "Agent Fleet" story slide + persona shortcuts (story/fleet-story.js)
   Loaded by index.html only. Wraps GLS_STORY.render:
   - key 'fleet': the AgentFleet umbrella with Sage, Forge, Vigil, Clara; every item links to its step in the demo
   - key 'people': clicking the Regional Manager or Branch Manager opens that persona's view (chapters R and B) */
(function () {
'use strict';
var S = window.GLS_STORY;
if (!S) return;
var css = document.createElement('style');
css.textContent =
  '.sx-fleet{display:flex;flex-direction:column;gap:12px;height:100%}' +
  '.sx-fleet .fu{background:var(--nav,#0F1E37);color:#fff;border-radius:14px;padding:14px 20px;display:flex;align-items:center;gap:18px;position:relative}' +
  '.sx-fleet .fu .hx{width:42px;height:42px;flex:none}.sx-fleet .fu h2{margin:0;font-size:19px;letter-spacing:-.01em}.sx-fleet .fu p{margin:3px 0 0;font-size:12.5px;color:#c9d1de;max-width:720px;line-height:1.45}' +
  '.sx-fleet .fu .pr{margin-left:auto;display:flex;flex-direction:column;gap:5px}.sx-fleet .fu .pr span{font-size:11.5px;color:#e7ebf2;display:flex;gap:7px;align-items:center;white-space:nowrap}.sx-fleet .fu .pr i{width:6px;height:6px;border-radius:50%;background:#ffd100}' +
  '.sx-fleet .fl{height:16px;position:relative;margin:-6px 0}.sx-fleet .fl:before{content:"";position:absolute;left:12.5%;right:12.5%;top:8px;border-top:2px solid #cfd5df}.sx-fleet .fl:after{content:"";position:absolute;left:50%;top:-6px;height:14px;border-left:2px solid #cfd5df}' +
  '.sx-fleet .fg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;flex:1;min-height:0}' +
  '.sx-fleet .fa{background:#fff;border:1px solid var(--line,#e8e6e2);border-radius:12px;display:flex;flex-direction:column;overflow:hidden;position:relative;box-shadow:0 1px 2px rgba(0,0,0,.04)}' +
  '.sx-fleet .fa:before{content:"";position:absolute;left:50%;top:-14px;height:14px;border-left:2px solid #cfd5df}' +
  '.sx-fleet .fh{padding:12px 14px 10px;border-top:4px solid var(--c);display:flex;align-items:center;gap:10px}.sx-fleet .fh .dot{width:30px;height:30px;border-radius:9px;background:var(--c);color:#fff;font-weight:800;font-size:14px;display:grid;place-items:center;flex:none}' +
  '.sx-fleet .fh b{font-size:16px;color:#111;display:block}.sx-fleet .fh small{font-size:11.5px;color:var(--c);font-weight:700;letter-spacing:.02em}' +
  '.sx-fleet .fd{padding:0 14px 8px;font-size:12.3px;color:#333;line-height:1.45}.sx-fleet .fd em{font-style:normal;color:#666;display:block;margin-top:4px;font-size:11.5px}' +
  '.sx-fleet .fs{padding:2px 8px 10px;overflow:auto;flex:1}.sx-fleet .fs h4{margin:8px 6px 3px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#8a8f98}' +
  '.sx-fleet .lk{display:flex;align-items:baseline;gap:8px;width:100%;text-align:left;border:0;background:none;padding:4px 6px;border-radius:6px;font-size:12px;color:#1b2a44;cursor:pointer;line-height:1.3}' +
  '.sx-fleet .lk:hover{background:var(--w)}.sx-fleet .lk span{font:600 10.5px var(--font-mono,monospace);color:var(--c);min-width:22px;text-align:right;flex:none}.sx-fleet .lk:after{content:"→";margin-left:auto;color:#b5bac3;padding-left:6px}' +
  '.sx-fleet .fb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}' +
  '.sx-fleet .fv{border:1px solid var(--line,#e8e6e2);background:#fff;border-radius:12px;padding:10px 14px;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:2px}' +
  '.sx-fleet .fv:hover{border-color:#1b2a44;box-shadow:0 0 0 2px #ffd100}.sx-fleet .fv small{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#8a8f98;font-weight:700}.sx-fleet .fv b{font-size:13.5px;color:#111}.sx-fleet .fv i{font-style:normal;font-size:11.5px;color:#666}' +
  '.sx .xo-n[data-xrole="R01"],.sx .xo-n[data-xrole="B01"]{position:relative;padding-bottom:20px}' +
  '.sx .xo-n[data-xrole="R01"]:after,.sx .xo-n[data-xrole="B01"]:after{content:"Open their view →";position:absolute;left:10px;bottom:4px;font-size:10px;font-weight:700;color:#1659CB}';
document.head.appendChild(css);
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

var AG = [
  { k: 'S', n: 'Sage', r: 'Plans', c: '#0F8A5F', w: '#ECF8F1',
    d: 'Builds the day’s trips at 07:30 and tomorrow’s at 18:30, and re-plans by itself whenever new CNs or same-day pickups arrive.',
    h: 'Hands over: unconfirmed addresses, CNs outside the zones, a full van.',
    demo: ['New pickup: Sage plans it in', 'Sage’s plan is ready', 'Truck CNs re-planned by Sage', 'Ad-hoc pickups: Sage plans them in', 'Tomorrow already planned'],
    sc: ['Sage re-plans: hub truck CNs', 'Sage re-plans: ad-hoc pickups', 'Clara gets location pins, Sage places them'] },
  { k: 'F', n: 'Forge', r: 'Dispatches', c: '#1659CB', w: '#EFF6FF',
    d: 'Checks every courier against the roster, gets the vans out on time and reconciles couriers when they are back.',
    h: 'Hands over: a no-show with a trip to cover, a trip still open after return.',
    demo: ['Forge checks the roster', 'No-show: Selin assigns a courier', 'Reconciliation: who still has to settle'],
    sc: ['Forge: courier no-show', 'Forge: late start', 'Forge: trip not closed'] },
  { k: 'V', n: 'Vigil', r: 'Watches the road', c: '#B45309', w: '#FFF7ED',
    d: 'Follows every van live: recalculates ETAs, notices idle vans and lost GPS, and checks deliveries scanned away from the address.',
    h: 'Hands over: a suspicious scan, a courier who does not answer.',
    demo: ['New pickup in the courier app', 'Control tower: Vigil watches every van', 'Control tower: exceptions at 11:05'],
    sc: ['Vigil: ETA breach', 'Vigil: idle courier', 'Vigil: idle courier who needs you', 'Vigil: no GPS signal', 'Vigil: suspicious delivery'] },
  { k: 'C', n: 'Clara', r: 'Talks to consignees', c: '#7C3AED', w: '#F5F3FF',
    d: 'Writes to consignees on WhatsApp in GLS’s voice: new delivery windows, reasons for a delay, location pins, a new time after a failed attempt.',
    h: 'Hands over: a disputed reason, no reply by 17:00.',
    demo: ['Clara follows up the failed delivery', 'Deniz replied to Clara: Failed Tasks'],
    sc: ['Clara explains the delay to the consignee', 'Clara: failed delivery, new time booked', 'Clara: failed attempt, retry booked same day', 'Clara gets location pins, Sage places them'] }
];
var HEXI = '<svg class="hx" viewBox="0 0 26 28" aria-hidden="true"><path d="M13 1.2 23.6 7.3a1.8 1.8 0 0 1 .9 1.6v10.2a1.8 1.8 0 0 1-.9 1.6L13 26.8 2.4 20.7a1.8 1.8 0 0 1-.9-1.6V8.9a1.8 1.8 0 0 1 .9-1.6z" fill="#22A877"/><rect x="8" y="11" width="3.4" height="6" rx="1.6" fill="#fff"/><rect x="14.6" y="11" width="3.4" height="6" rx="1.6" fill="#fff"/></svg>';

function links(api, L) {
  return L.map(function (l) { var n = api.stepNo ? api.stepNo(l) : 0; if (!n) return ''; return '<button class="lk" data-fstep="' + esc(l) + '"><span>' + n + '</span>' + esc(l) + '</button>'; }).join('');
}
function slideFleet(api) {
  var h = '<header class="sx-h"><div class="tt"><div class="sx-kick"><span class="chip">GLS</span>Shipsy AgentFleet · how the agents work in this demo</div><h1>Agent Fleet</h1>' +
    '<div class="lede">Four agents run the routine work of every branch. <b>Click any line</b> to jump to that moment in the demo.</div></div></header>';
  h += '<div class="sx-fleet">';
  h += '<div class="fu">' + HEXI + '<div><h2>AgentFleet</h2><p>One fleet of agents for planning, dispatch, the road and consignees. They act on their own inside GLS’s rules, message couriers and consignees on WhatsApp, and bring a person only the decisions that need one, each with a recommendation.</p></div>' +
    '<div class="pr"><span><i></i>Acts on its own, every run logged</span><span><i></i>WhatsApp to couriers and consignees</span><span><i></i>Hands over with a recommendation</span></div></div>';
  h += '<div class="fl"></div><div class="fg">' + AG.map(function (a) {
    return '<section class="fa" style="--c:' + a.c + ';--w:' + a.w + '"><div class="fh"><span class="dot">' + a.k + '</span><div><b>' + a.n + '</b><small>' + a.r + '</small></div></div>' +
      '<div class="fd">' + esc(a.d) + '<em>' + esc(a.h) + '</em></div>' +
      '<div class="fs"><h4>In the story</h4>' + links(api, a.demo) + '<h4>Scenarios</h4>' + links(api, a.sc) + '</div></section>';
  }).join('') + '</div>';
  h += '<div class="fb">' +
    '<button class="fv" data-fch="A"><small>Every scenario</small><b>Agents at work, one by one →</b><i>14 situations, each with the agent’s trace and WhatsApp thread</i></button>' +
    '<button class="fv" data-fch="B"><small>Branch manager · Selin Kaya</small><b>Planner · Dispatch · Control tower →</b><i>Where the agents hand over the few decisions they cannot make</i></button>' +
    '<button class="fv" data-fch="R"><small>Regional manager · Nihat Arslan</small><b>Command centre →</b><i>All branches, and what AgentFleet closed without a person</i></button>' +
    '</div></div>';
  return h;
}

var prev = S.render;
S.render = function (el, key, api) {
  if (key === 'fleet') {
    prev.call(S, el, 'overview', api); // keeps story.js's binding and api
    el.innerHTML = '<div class="sx sx-x-fleet">' + slideFleet(api) + '</div>';
  } else prev.apply(S, arguments);
  el.__fapi = api;
  if (!el.__fleetBound) {
    el.__fleetBound = true;
    el.addEventListener('click', function (ev) {
      var a = el.__fapi; if (!a) return;
      var t = ev.target.closest('[data-fstep],[data-fch]');
      if (t) { ev.stopPropagation(); if (t.hasAttribute('data-fstep')) a.goLabel(t.getAttribute('data-fstep')); else a.goChapter(t.getAttribute('data-fch')); return; }
      var r = ev.target.closest('[data-xrole="R01"],[data-xrole="B01"]');
      if (r && el.querySelector('.sx-x-org')) { ev.stopPropagation(); a.goChapter(r.getAttribute('data-xrole') === 'R01' ? 'R' : 'B'); }
    }, true);
  }
};
})();
