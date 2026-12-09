/* GLS Türkiye end-to-end demo: ONE shared dataset. Every screen reads window.DEMO.
   The hero parcel (DEMO.hero) must appear with the same IDs on every screen it touches. */
window.DEMO = (function () {
  const D = {};
  D.today = "Tue 12 Jan 2027"; D.todayISO = "2027-01-12";

  /* ---------- network ---------- */
  D.hubs = {
    AS: { code: "IST_AS_HUB", name: "Asia Hub – Sancaktepe", short: "Sancaktepe Hub", lat: 40.9785, lng: 29.2164, docks: ["IST_AS_HUB_DOCK_1","IST_AS_HUB_DOCK_2","IST_AS_HUB_DOCK_3","IST_AS_HUB_DOCK_4"], gates: ["GATE_1","GATE_2"] },
    EU: { code: "IST_EU_HUB", name: "Europe Hub – İkitelli", short: "İkitelli Hub", lat: 41.0807, lng: 28.8068, docks: ["IST_EU_HUB_DOCK_1","IST_EU_HUB_DOCK_2","IST_EU_HUB_DOCK_3","IST_EU_HUB_DOCK_4"], gates: ["GATE_1","GATE_2"] }
  };
  D.branches = {
    KDK: { code: "KADIKOY", name: "Kadıköy", hub: "AS", lat: 40.9918, lng: 29.0419, address: "Eğitim Mah., Poyraz Sok. No:24, Kadıköy, İstanbul" },
    UMR: { code: "UMRANIYE", name: "Ümraniye", hub: "AS", lat: 41.0204, lng: 29.0979 },
    ATS: { code: "ATASEHIR", name: "Ataşehir", hub: "AS", lat: 40.9713, lng: 29.1110 },
    BSK: { code: "BESIKTAS", name: "Beşiktaş", hub: "EU", lat: 41.0572, lng: 29.0140, address: "Balmumcu Mah., Çevirmeci Cad. No:16, Beşiktaş, İstanbul" },
    SSL: { code: "SISLI", name: "Şişli", hub: "EU", lat: 41.0584, lng: 28.9930 }
  };

  /* ---------- people ---------- */
  D.people = {
    shipper:   { name: "Moda Tekstil A.Ş.", contact: "Elif Aydın", phone: "+90 532 *** ** 18", customerCode: "CUST_MODATEKSTIL", address: "Caferağa Mah., Moda Cad. No:112, Kadıköy, İstanbul 34710", lat: 40.9862, lng: 29.0275 },
    consignee: { name: "Can Yılmaz", phone: "+90 533 *** ** 47", address: "Sinanpaşa Mah., Ihlamurdere Cad. No:38 D:5, Beşiktaş, İstanbul 34353", lat: 41.0449, lng: 29.0021 },
    plannerKDK: "Burak Demir (Kadıköy branch manager)",
    plannerBSK: "Selin Kaya (Beşiktaş branch manager)",
    hubOpAS: "Murat Ertaş (Asia Hub Supervisor)",
    hubOpEU: "Levent Koç (Europe Hub Supervisor)",
    hubMgrEU: "Serkan Aydoğan (Europe Hub Manager)",
    courierFM: { name: "Emre Şahin", id: "KDK_C07", phone: "+90 535 *** ** 21", vehicle: "34 KDK 207", make: "Ford Transit" },
    courierLM: { name: "Ozan Çelik", id: "BSK_C04", phone: "+90 536 *** ** 64", vehicle: "34 BSK 104", make: "Ford Transit" },
    lineHaulDriver: { name: "Hakan Öztürk", phone: "+90 532 *** ** 90" }
  };

  /* ---------- the hero parcel ---------- */
  D.hero = {
    cn: "GLSTR10421", pieces: 2, pieceIds: ["GLSTR10421-001", "GLSTR10421-002"],
    service: "EXPRESS", loadType: "NON-DOCUMENT", weightKg: 6.4, desi: 9, declaredValueTRY: 3850,
    description: "Textile samples (2 boxes)", customerRef: "MT-ORD-58812",
    origin: "KDK", destination: "BSK", promise: "Next day (Istanbul)",
    pickupTask: "PU-KDK-000318",
    fmTrip: "KADIKOY000041",
    bag: "GLSBAG045", bagType: "Express Service Bag", bagTag: "Positive",
    branchToHubTrip: "KADIKOY_AS_000019", branchRunVehicle: "34 KDK 290", branchRunSeal: "2214086", branchRunOdoOut: 61842, branchRunOdoIn: 61865,
    mmTrip: "IST_AS_HUB000312", mmRoute: "IST_AS_EU_LH", mmVehicle: "34 GLS 712", mmVehicleMake: "Tautliner 13.6m",
    seal: "9100457", odometerOut: 184213, odometerIn: 184251,
    hubToBranchTrip: "IST_EU_HUB000327", hubToBranchVehicle: "34 GLS 733", hubToBranchSeal: "3308214", hubToBranchOdoOut: 92417, hubToBranchOdoIn: 92436,
    lmTrip: "BESIKTAS000087", lmStop: 4, otp: "4821"
  };

  /* The hero parcel's status history. Screens show the subset up to the current chapter. */
  D.heroTimeline = [
    { t: "12 Jan 10:00", status: "Softdata Received",    hub: "KADIKOY",    source: "Customer Portal", by: "Elif Aydın" },
    { t: "12 Jan 10:00", status: "Pickup Awaited",       hub: "KADIKOY",    source: "API",             by: "" },
    { t: "12 Jan 10:04", status: "Pickup Scheduled",     hub: "KADIKOY",    source: "Ops Dashboard",   by: "Burak Demir", notes: "Added to running FM Trip KADIKOY000041 (same-day pickup)" },
    { t: "12 Jan 10:05", status: "Out For Pickup",       hub: "KADIKOY",    source: "Rider App",       by: "Emre Şahin" },
    { t: "12 Jan 11:18", status: "Pickup Completed",     hub: "KADIKOY",    source: "Rider App",       by: "Emre Şahin", geo: "40.9862, 29.0275" },
    { t: "12 Jan 17:20", status: "Inscan at Hub",        hub: "KADIKOY",    source: "Hub Ops App",     by: "Burak Demir", notes: "FLM unloading, FM Trip KADIKOY000041 closed" },
    { t: "12 Jan 17:45", status: "Added to Bag",         hub: "KADIKOY",    source: "Hub Ops App",     by: "Burak Demir", notes: "Bag GLSBAG045 → IST_EU_HUB" },
    { t: "12 Jan 18:45", status: "In Transit",           hub: "KADIKOY",    source: "Hub Ops App",     by: "Burak Demir", notes: "Branch → hub run KADIKOY_AS_000019, seal 2214086" },
    { t: "12 Jan 19:14", status: "Inscan at Hub",        hub: "IST_AS_HUB", source: "Hub Ops App",     by: "Murat Ertaş", notes: "Run KADIKOY_AS_000019 received, seal verified · bag GLSBAG045" },
    { t: "12 Jan 21:46", status: "Loaded",               hub: "IST_AS_HUB", source: "Hub Ops App",     by: "Murat Ertaş", notes: "MM Trip IST_AS_HUB000312" },
    { t: "12 Jan 22:00", status: "In Transit",           hub: "IST_AS_HUB", source: "Hub Ops App",     by: "Murat Ertaş", notes: "Departed, seal 9100457" },
    { t: "13 Jan 03:52", status: "Inscan at Hub",        hub: "IST_EU_HUB", source: "Hub Ops App",     by: "Levent Koç", notes: "Seal verified" },
    { t: "13 Jan 04:08", status: "Unloaded",             hub: "IST_EU_HUB", source: "Hub Ops App",     by: "Levent Koç" },
    { t: "13 Jan 04:16", status: "De-bagged",            hub: "IST_EU_HUB", source: "Hub Ops App",     by: "Levent Koç" },
    { t: "13 Jan 08:30", status: "Reached at Hub",       hub: "BESIKTAS",   source: "Hub Ops App",     by: "Selin Kaya", notes: "Hub → branch truck IST_EU_HUB000327, left İkitelli 07:30" },
    { t: "13 Jan 08:52", status: "Delivery Scheduled",   hub: "BESIKTAS",   source: "Ops Dashboard",   by: "Selin Kaya", notes: "LM Trip BESIKTAS000087 · plan ran 07:30" },
    { t: "13 Jan 09:34", status: "Out For Delivery",     hub: "BESIKTAS",   source: "Rider App",       by: "Ozan Çelik" },
    { t: "13 Jan 11:02", status: "Delivery Arrival",     hub: "BESIKTAS",   source: "Rider App",       by: "Ozan Çelik", geo: "41.0449, 29.0021", accuracy: "8 m" },
    { t: "13 Jan 11:05", status: "Delivered",            hub: "BESIKTAS",   source: "Rider App",       by: "Ozan Çelik", otpGenerated: "Yes", otpVerified: "Yes", notes: "POD photo + signature" }
  ];
  /* heroTimeline index map (used as &upto=N everywhere): 0 Softdata · 1 Pickup Awaited · 2 Pickup Scheduled · 3 Out For Pickup ·
     4 Pickup Completed · 5 Inscan at Hub KADIKOY (FLM unload) · 6 Added to Bag KADIKOY · 7 In Transit (branch → hub run 18:45) ·
     8 Inscan at Hub IST_AS_HUB (19:14) · 9 Loaded · 10 In Transit (line-haul 22:00) · 11 Inscan at Hub IST_EU_HUB (03:52) · 12 Unloaded ·
     13 De-bagged · 14 Reached at Hub BESIKTAS (destination) · 15 Delivery Scheduled · 16 Out For Delivery · 17 Delivery Arrival · 18 Delivered */

  /* ---------- supporting parcels (so lists aren't empty) ---------- */
  const names = ["Ayşe Koç","Mehmet Arslan","Zeynep Doğan","Ali Kurt","Fatma Yıldız","Hasan Polat","Deniz Aksoy","Ebru Şen","Kerem Tunç","Seda Erdem","Okan Bulut","Gizem Acar","Tolga Uçar","İrem Çakır","Barış Özkan","Melis Güler","Cem Aydın","Pınar Kılıç","Onur Taş","Esra Yalçın"];
  const kdkStreets = ["Moda Cad.","Bahariye Cad.","Bağdat Cad.","Fahrettin Kerim Gökay Cad.","Kuşdili Cad.","Söğütlüçeşme Cad.","Recep Peker Cad.","Kalamış Fener Cad."];
  const bskStreets = ["Barbaros Blv.","Ihlamurdere Cad.","Nispetiye Cad.","Ortaköy Dereboyu Cad.","Yıldız Posta Cad.","Akmerkez Sok.","Çırağan Cad.","Sinanpaşa Sok."];
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const pick = a => a[Math.floor(rnd() * a.length)];
  D.parcels = [];
  for (let i = 0; i < 38; i++) {
    const at = i < 20 ? "KDK" : "BSK";
    D.parcels.push({
      cn: "GLSTR" + (10390 + i + (i >= 31 ? 1 : 0)),
      service: rnd() < 0.7 ? "EXPRESS" : "PREMIUM", pieces: rnd() < 0.8 ? 1 : 2,
      weightKg: +(0.5 + rnd() * 12).toFixed(1),
      customer: pick(["Moda Tekstil A.Ş.","Kuşdili Ev Tekstili","Hepsiburada","Boyner","LC Waikiki","Koton","Defacto","Mavi"]),
      consignee: pick(names),
      address: (at === "KDK" ? pick(kdkStreets) + " No:" + (1 + Math.floor(rnd() * 140)) + ", Kadıköy" : pick(bskStreets) + " No:" + (1 + Math.floor(rnd() * 140)) + ", Beşiktaş"),
      branch: at,
      type: at === "KDK" && i % 3 === 0 ? "Pickup" : "Delivery",
      lat: (at === "KDK" ? 40.975 + rnd() * 0.03 : 41.040 + rnd() * 0.03),
      lng: (at === "KDK" ? 29.020 + rnd() * 0.05 : 28.995 + rnd() * 0.04),
      status: pick(["Reached at Hub","Pickup Awaited","Out For Delivery","Delivered","Bagged","In Transit"])
    });
  }
  /* A failed-delivery example on the same last-mile trip as the hero */
  D.failedExample = { cn: "GLSTR10433", consignee: "Deniz Aksoy", address: "Nispetiye Cad. No:57, Beşiktaş", reason: "Customer not available", stop: 3, reattemptAt: "13 Jan 15:20" };

  /* ---------- trips and bags ---------- */
  D.mmTrips = [
    { id: "IST_AS_HUB000312", vehicle: "34 GLS 712", route: "IST_AS_EU_LH", connection: "22:00", dock: "IST_AS_HUB_DOCK_2", gate: "GATE_1", from: "IST_AS_HUB", to: "IST_EU_HUB", bags: 46, waybills: 612, hero: true },
    { id: "IST_AS_HUB000311", vehicle: "34 GLS 709", route: "IST_AS_EU_LH", connection: "21:30", dock: "IST_AS_HUB_DOCK_1", gate: "GATE_1", from: "IST_AS_HUB", to: "IST_EU_HUB", bags: 38, waybills: 540 },
    { id: "KADIKOY_AS_000019",  vehicle: "34 KDK 290", route: "KDK_AS_FEED",  connection: "18:45", dock: "IST_AS_HUB_DOCK_3", gate: "GATE_2", from: "KADIKOY", to: "IST_AS_HUB", bags: 9, waybills: 121, seal: "2214086", arrival: "19:14" },
    { id: "IST_EU_HUB000327",   vehicle: "34 GLS 733", route: "EU_BSK_FEED",  connection: "07:30", dock: "IST_EU_HUB_DOCK_4", gate: "GATE_2", from: "IST_EU_HUB", to: "BESIKTAS", bags: 22, waybills: 388 }
  ];
  D.bags = [
    { id: "GLSBAG045", status: "Sealed", cns: 14, kg: 38.6, origin: "KADIKOY", destination: "IST_EU_HUB", cnDestination: "BESIKTAS", type: "Express Service Bag", tag: "Positive", trip: "IST_AS_HUB000312", hero: true },
    { id: "GLSBAG044", status: "Sealed", cns: 11, kg: 29.1, origin: "KADIKOY", destination: "IST_EU_HUB", cnDestination: "SISLI", type: "Express Service Bag", tag: "Positive", trip: "IST_AS_HUB000312" },
    { id: "GLSBAG046", status: "Created", cns: 0, kg: 0, origin: "KADIKOY", destination: "IST_EU_HUB", cnDestination: "BESIKTAS", type: "Premium Service Bag", tag: "Console", trip: "" },
    { id: "GLSBAG043", status: "Loaded", cns: 17, kg: 44.0, origin: "UMRANIYE", destination: "IST_EU_HUB", cnDestination: "BESIKTAS", type: "Express Service Bag", tag: "Positive", trip: "IST_AS_HUB000311" }
  ];
  /* CNs in GLSBAG045 (same rule as web/bags.html + phone/hubops.html): the 13 lightest single-piece Beşiktaş parcels + the hero (12th scanned) */
  D.bag45Cns = (function () {
    const b = D.bags.find(x => x.hero);
    const l = D.parcels.filter(p => p.branch === "BSK" && p.pieces === 1).slice().sort((a, c) => a.weightKg - c.weightKg)
      .slice(0, b.cns - 1).map(p => p.cn).sort();
    l.splice(11, 0, D.hero.cn); return l;
  })();
  /* The 46 bags on line-haul IST_AS_HUB000312 (Asia hub → Europe hub, 22:00). ONE list for hubops MM load / EU unload and
     middlemile trip detail. Kadıköy run KADIKOY_AS_000019 carries GLSBAG044, 045 and 049–055: only its IST_EU_HUB bags
     (044, 045, 050, 053, 055) ride the line-haul; 049, 051, 052, 054 (IST_AS_HUB) stay on the Asia side. Other branches' bags: GLSBAG060+.
     Bag CNs sum to 598 + 14 loose parcels = 612 waybills. */
  D.lineHaulBags = (function () {
    const B = (id, cns, kg, origin, cnDestination, type, tag) => ({ id, cns, kg, origin, destination: "IST_EU_HUB", cnDestination, type: type || "Express Service Bag", tag: tag || "Positive" });
    const b45 = D.bags.find(x => x.id === "GLSBAG045"), b44 = D.bags.find(x => x.id === "GLSBAG044");
    const l = [B(b45.id, b45.cns, b45.kg, b45.origin, b45.cnDestination, b45.type, b45.tag), B(b44.id, b44.cns, b44.kg, b44.origin, b44.cnDestination, b44.type, b44.tag),
      B("GLSBAG050", 12, 30.4, "KADIKOY", "SISLI"), B("GLSBAG053", 16, 39.4, "KADIKOY", "BESIKTAS"), B("GLSBAG055", 11, 27.9, "KADIKOY", "BAKIRKOY")];
    const org = ["UMRANIYE", "ATASEHIR", "USKUDAR", "MALTEPE", "KARTAL"], dst = ["BESIKTAS", "SISLI", "BAKIRKOY", "BEYLIKDUZU", "SARIYER", "FATIH", "BAGCILAR", "ESENYURT"];
    for (let n = 60; n <= 100; n++) {
      const c = 12 + (n % 3);
      l.push(B("GLSBAG" + String(n).padStart(3, "0"), c, +(c * (2.3 + ((n * 37) % 80) / 100)).toFixed(1), org[n % 5], dst[n % 8], n % 4 === 0 ? "Premium Service Bag" : "", n % 6 === 0 ? "Console" : ""));
    }
    const sum = l.reduce((s, x) => s + x.cns, 0); l[l.length - 1].cns += 598 - sum;
    return l;
  })();

  /* ---------- masters (Setup chapter) ---------- */
  D.routes = [
    { code: "IST_AS_EU_LH", origin: "IST_AS_HUB", destination: "IST_EU_HUB", nodes: 2, name: "Asia hub → Europe hub line-haul", make: "TAUTLINER_136" },
    { code: "IST_EU_AS_LH", origin: "IST_EU_HUB", destination: "IST_AS_HUB", nodes: 2, name: "Europe hub → Asia hub line-haul", make: "TAUTLINER_136" },
    { code: "KDK_AS_FEED",  origin: "KADIKOY",    destination: "IST_AS_HUB", nodes: 2, name: "Kadıköy → Asia hub", make: "GLS_VAN" },
    { code: "EU_BSK_FEED",  origin: "IST_EU_HUB", destination: "BESIKTAS",   nodes: 2, name: "Europe hub → Beşiktaş", make: "GLS_VAN" }
  ];
  D.connections = [
    { route: "IST_AS_EU_LH", hub: "IST_AS_HUB", arr: "—", dep: "21:30", mode: "SURFACE" },
    { route: "IST_AS_EU_LH", hub: "IST_AS_HUB", arr: "—", dep: "22:00", mode: "SURFACE" },
    { route: "IST_AS_EU_LH", hub: "IST_EU_HUB", arr: "03:50", dep: "—", mode: "SURFACE" },
    { route: "KDK_AS_FEED",  hub: "KADIKOY",    arr: "—", dep: "18:45", mode: "SURFACE" },
    { route: "KDK_AS_FEED",  hub: "IST_AS_HUB", arr: "19:12", dep: "—", mode: "SURFACE" },
    { route: "EU_BSK_FEED",  hub: "IST_EU_HUB", arr: "—", dep: "07:30", mode: "SURFACE" },
    { route: "EU_BSK_FEED",  hub: "BESIKTAS",   arr: "08:30", dep: "—", mode: "SURFACE" }
  ];
  D.tat = [
    { origin: "34710 Kadıköy", destination: "34353 Beşiktaş", service: "EXPRESS", tat: 1, cutoff: "18:00", pickupDays: "MON–SAT", deliveryDays: "MON–SAT", leadTime: 0 },
    { origin: "34 İstanbul",   destination: "34 İstanbul",    service: "EXPRESS", tat: 1, cutoff: "18:00", pickupDays: "MON–SAT", deliveryDays: "MON–SAT", leadTime: 0 },
    { origin: "34 İstanbul",   destination: "TR (national)",  service: "EXPRESS", tat: 3, cutoff: "17:00", pickupDays: "MON–FRI", deliveryDays: "MON–SAT", leadTime: 0 },
    { origin: "34 İstanbul",   destination: "34970 Adalar",   service: "EXPRESS", tat: 2, cutoff: "15:00", pickupDays: "MON–FRI", deliveryDays: "TUE,THU", leadTime: 1 }
  ];
  D.serviceability = [
    { origin: "34710", destination: "34353", service: "EXPRESS", customer: "Not Available", serviceable: "TRUE", days: "MON–SAT" },
    { origin: "34710", destination: "34353", service: "PREMIUM", customer: "Not Available", serviceable: "TRUE", days: "MON–SAT" },
    { origin: "34710", destination: "34970", service: "EXPRESS", customer: "Not Available", serviceable: "TRUE", days: "TUE,THU" },
    { origin: "34710", destination: "34450", service: "EXPRESS", customer: "CUST_MODATEKSTIL", serviceable: "TRUE", days: "MON–SAT" }
  ];
  D.vehicleMakes = [
    { name: "Tautliner 13.6m", code: "TAUTLINER_136", kg: 24000, m3: 90, cns: 600 },
    { name: "GLS Delivery Van", code: "GLS_VAN", kg: 1000, m3: 8, cns: 60 },
    { name: "Ford Transit", code: "FORD_TRANSIT", kg: 800, m3: 6, cns: 30 }
  ];
  return D;
})();
