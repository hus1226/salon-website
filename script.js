/* ========= EDIT YOUR SALON DETAILS HERE ========= */
const SALON = {
  phone: "(919) 555-0142",                 // replace with the real number
  email: "hello@nubianqueensbraids.com",   // replace
  instagram: "@nubianqueensbraids",        // replace
  tiktok: "@nubianqueensbraids",           // replace with the real TikTok handle
  address: "1234 Capital Blvd, Suite 5\nRaleigh, NC 27604", // replace
  hours: [ ["Monday","Closed"],["Tuesday","9 AM – 7 PM"],["Wednesday","9 AM – 7 PM"],["Thursday","9 AM – 7 PM"],["Friday","8 AM – 8 PM"],["Saturday","7 AM – 8 PM"],["Sunday","By appointment"] ],
  services: [
    {id:"knotless", name:"Knotless braids", price:180, time:"5–8 hrs", lasts:"6–8 weeks", who:["adults"], art:"fall",
     desc:"Starts with your own hair and feeds in extensions gradually, so the root lies flat with no knot. Lighter on the scalp than classic box braids.",
     tags:["Small, medium or large","Shoulder to butt length","Best for: sensitive scalps"],
     pattern:"Square box parts with braids that fall straight down.",
     photo:"photos/knotless.jpg", pos:"50% 60%", cap:"Knotless braids going in: flat roots, no knot",
     credit:{by:"OA1101", lic:"CC BY-SA 4.0", licUrl:"https://creativecommons.org/licenses/by-sa/4.0/", src:"https://commons.wikimedia.org/wiki/File:Knotless_braidss.jpg"}},
    {id:"box", name:"Box braids", price:150, time:"4–7 hrs", lasts:"6–8 weeks", who:["adults","kids"], art:"box",
     desc:"The classic. Square parts and crisp ends, with endless ways to wear them up or down. Beads and cuffs welcome.",
     tags:["Small to jumbo","Beads on request","Kids' version from $90"],
     pattern:"A brick layout of square parts.",
     photo:"photos/box.jpg", pos:"45% 30%", cap:"Box braids finished with beads",
     credit:{by:"Randen Pederson", lic:"CC BY 2.0", licUrl:"https://creativecommons.org/licenses/by/2.0/", src:"https://commons.wikimedia.org/wiki/File:Box_Braids.jpg"}},
    {id:"fulani", name:"Fulani braids", price:160, time:"4–6 hrs", lasts:"4–6 weeks", who:["adults"], art:"fulani",
     desc:"A center cornrow with side rows and braids falling around the face, finished with beads or cuffs. Named after the Fulani people of West Africa.",
     tags:["Beads and cuffs available","Center or side part"],
     pattern:"One center row, side rows toward the face, braids around it.",
     photo:"photos/fulani.jpg", pos:"62% 35%", cap:"The traditional Fulani style that inspired it",
     credit:{by:"Steve Evans", lic:"CC BY 2.0", licUrl:"https://creativecommons.org/licenses/by/2.0/", src:"https://commons.wikimedia.org/wiki/File:Fulani_Woman_from_Niger.jpg"}},
    {id:"cornrows", name:"Cornrows & feed-ins", price:70, time:"1–3 hrs", lasts:"2–4 weeks", who:["adults","kids"], art:"rows",
     desc:"Braids close to the scalp in straight, curved or stitch rows. Feed-ins add hair gradually for a fuller, longer finish.",
     tags:["2 to 12 rows","Stitch add-on","Great for kids"],
     pattern:"Rows braided flat along the scalp, straight back or curved.",
     photo:"photos/cornrows.jpg", pos:"50% 30%", cap:"Feed-in cornrows into two long braids",
     credit:{by:"@photosbyphab", lic:"CC0", licUrl:"https://creativecommons.org/publicdomain/zero/1.0/", src:"https://commons.wikimedia.org/wiki/File:Cornrows.jpg"}},
    {id:"twists", name:"Senegalese & passion twists", price:160, time:"4–6 hrs", lasts:"4–8 weeks", who:["adults"], art:"twist",
     desc:"Two strands twisted together instead of braided. Softer, bouncier and lighter, with lots of color options.",
     tags:["Shoulder to waist","Two-tone colors"],
     pattern:"Two strands wrapped around each other.",
     photo:"photos/twists.jpg", pos:"50% 40%", cap:"Two-tone Senegalese twists",
     credit:{by:"4028mdk09", lic:"CC BY-SA 3.0", licUrl:"https://creativecommons.org/licenses/by-sa/3.0/", src:"https://commons.wikimedia.org/wiki/File:Zweifarbige_Braids.JPG"}},
    {id:"goddess", name:"Goddess & boho braids", price:200, time:"6–8 hrs", lasts:"4–6 weeks", who:["adults"], art:"goddess",
     desc:"Knotless braids with curly pieces left out along the length, for a soft and textured finish. Curly ends are set with hot water.",
     tags:["Human-hair curls extra","Medium size works best"],
     pattern:"Knotless braids with loose curls between them.",
     photo:"photos/goddess.jpg", pos:"70% 30%", cap:"Setting the curly ends with hot water",
     credit:{by:"Confidence24", lic:"CC BY-SA 4.0", licUrl:"https://creativecommons.org/licenses/by-sa/4.0/", src:"https://commons.wikimedia.org/wiki/File:Creating_curls_with_hot_water_during_Hair_Braiding.jpg"}},
    {id:"kids", name:"Kids' braids", price:60, time:"1–4 hrs", lasts:"2–4 weeks", who:["kids"], art:"beads",
     desc:"Cornrows, beads and small box braids for ages 4 to 12, sized for comfort and a shorter sit.",
     tags:["Ages 4–12","Beads included","Parent can stay close"],
     pattern:"Light cornrows or braids finished with beads.",
     photo:"photos/kids.jpg", pos:"50% 35%", cap:"Cornrows finished with beads",
     credit:{by:"mkorcuska", lic:"CC BY-SA 2.0", licUrl:"https://creativecommons.org/licenses/by-sa/2.0/", src:"https://www.flickr.com/photos/53859752@N00/4383479070"}},
    {id:"wash", name:"Take-down & wash", price:40, time:"1–2 hrs", lasts:"Add-on", who:["adults","kids"], art:"wave",
     desc:"Careful removal of old braids, then a detangle and wash so your hair is ready for its next style.",
     tags:["Add-on to any style","Deep condition extra"],
     pattern:"Loose, freshly washed hair.",
     photo:"photos/wash.jpg", pos:"60% 50%", cap:"Washing and conditioning",
     credit:{by:"U.S. Navy", lic:"Public domain", licUrl:"", src:"https://commons.wikimedia.org/wiki/File:Flickr_-_Official_U.S._Navy_Imagery_-_An_officer_shampoos_the_hair_of_a_Sailor_in_the_new_beauty_salon_aboard_USS_Iwo_Jima..jpg"}}
  ]
};
/* ================================================ */

const $ = id => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

// ---------- Braid drawing ----------
const bez = (p,t) => { const u=1-t; return [
  u*u*u*p[0][0]+3*u*u*t*p[1][0]+3*u*t*t*p[2][0]+t*t*t*p[3][0],
  u*u*u*p[0][1]+3*u*u*t*p[1][1]+3*u*t*t*p[2][1]+t*t*t*p[3][1]]; };
function cornrow(svg, pts, {step=0.018, len=16, width=3, color="currentColor"}={}){
  const g = el("g", {stroke:color, "stroke-width":width, "stroke-linecap":"round", fill:"none"});
  let k = 0;
  for (let t = 0; t <= 1.0001; t += step, k++){
    const a = bez(pts, Math.max(0,t-0.001)), b = bez(pts, Math.min(1,t+0.001));
    const ang = Math.atan2(b[1]-a[1], b[0]-a[0]) + (k%2 ? 0.75 : -0.75);
    const c = bez(pts, t), dx = Math.cos(ang)*len/2, dy = Math.sin(ang)*len/2;
    g.appendChild(el("line", {x1:c[0]-dx, y1:c[1]-dy, x2:c[0]+dx, y2:c[1]+dy}));
  }
  svg.appendChild(g);
}
function motif(svg, kind){
  const C = "currentColor";
  const fall = (n, x0, gap, o={}) => { for (let i=0;i<n;i++){ const x=x0+i*gap, sw=(i%2?14:-14);
    cornrow(svg, [[x,-10],[x+sw,60],[x-sw,140],[x+sw/2,215]], {step:0.045, len:o.len||12, width:o.w||3}); } };
  if (kind==="fall") fall(11, 20, 36, {len:14, w:3.2});
  if (kind==="box") { for (let r=0;r<4;r++) for (let c=0;c<9;c++) svg.appendChild(el("rect",{x:-10+c*48+(r%2?24:0),y:14+r*46,width:38,height:34,rx:4,fill:"none",stroke:C,"stroke-width":2.2})); }
  if (kind==="fulani"){ cornrow(svg, [[200,-10],[200,60],[200,120],[200,210]], {step:0.05,len:13,width:3.5});
    for (let i=0;i<4;i++){ const o=34+i*40; cornrow(svg, [[200-o,-10],[200-o-30,80],[200-o+10,140],[200-o-20,210]], {step:0.06,len:11,width:3}); cornrow(svg, [[200+o,-10],[200+o+30,80],[200+o-10,140],[200+o+20,210]], {step:0.06,len:11,width:3}); }
    [[60,175],[340,175],[100,192],[300,192]].forEach(([x,y])=>svg.appendChild(el("circle",{cx:x,cy:y,r:7,fill:C}))); }
  if (kind==="rows") { for (let r=0;r<6;r++){ const o=r*34; cornrow(svg, [[-20,10+o],[120,-30+o],[260,70+o],[420,20+o]], {step:0.03,len:11,width:3}); } }
  if (kind==="twist"){ for (let i=0;i<9;i++){ const x=24+i*44; svg.appendChild(el("path",{d:`M${x} -10 `+Array.from({length:12},(_,k)=>`Q ${x+(k%2?16:-16)} ${k*20} ${x} ${k*20+10}`).join(" "),fill:"none",stroke:C,"stroke-width":3,"stroke-linecap":"round"})); } }
  if (kind==="goddess"){ fall(10, 20, 40, {len:12, w:3});
    for (let i=0;i<10;i++){ const x=40+i*40; svg.appendChild(el("path",{d:`M${x} 110 c 10 10, -10 20, 0 30 c 10 10, -10 20, 0 30`,fill:"none",stroke:C,"stroke-width":2,"stroke-linecap":"round",opacity:.7})); } }
  if (kind==="beads"){ fall(7, 40, 54, {len:12, w:3});
    for (let i=0;i<7;i++) for (let b=0;b<3;b++) svg.appendChild(el("circle",{cx:40+i*54+(i%2?7:-7),cy:150+b*16,r:6,fill:C,opacity:b===1?1:.6})); }
  if (kind==="wave"){ for (let i=0;i<12;i++){ const x=10+i*34; svg.appendChild(el("path",{d:`M${x} -10 C ${x+30} 50, ${x-30} 110, ${x} 160 S ${x+20} 210, ${x} 230`,fill:"none",stroke:C,"stroke-width":2.4,"stroke-linecap":"round"})); } }
}

// Logo: two plaited strands
(() => { const s = $("logo"); cornrow(s, [[9,2],[9,12],[9,24],[9,34]], {step:0.16,len:7,width:2}); cornrow(s, [[21,2],[21,12],[21,24],[21,34]], {step:0.16,len:7,width:2}); })();
// Hero weave: hairline cornrows across the hero
(() => { const s = $("weave"); for (let r=-2;r<11;r++){ const o=r*76; cornrow(s, [[-60,120+o],[420,-80+o],[900,420+o],[1460,140+o]], {step:0.009,len:18,width:1.6}); } })();
// Braid arrow: a short plait that ends in an arrowhead
document.querySelectorAll(".braid-arrow").forEach(s => {
  cornrow(s, [[11,2],[11,16],[11,32],[11,46]], {step:0.1, len:9, width:1.8});
  s.appendChild(el("path",{d:"M4 50 L11 60 L18 50",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"}));
});

// ---------- Catalog ----------
const LABEL = { adults:"Adults", kids:"Kids" };
let filter = "all";
const maxHours = s => s ? Math.max(...(s.time.match(/\d+/g) || [0]).map(Number)) : 0;
function renderCatalog(){
  const list = SALON.services.filter(s => filter==="all" || s.who.includes(filter));
  const card = s => `
    <button type="button" class="card" data-id="${s.id}" aria-haspopup="dialog">
      <div class="ph"><img src="${s.photo}" alt="${esc(s.cap)}" width="300" height="300" loading="lazy" style="object-position:${s.pos}"></div>
      <h3>${esc(s.name)}</h3>
      <span class="meta">From $${s.price} · ${s.time}</span>
    </button>`;
  const spot = s => `
    <button type="button" class="card spot" data-id="${s.id}" aria-haspopup="dialog">
      <div class="ph"><img src="${s.photo}" alt="${esc(s.cap)}" width="340" height="425" loading="lazy" style="object-position:${s.pos}"></div>
      <div>
        <span class="kicker">Most booked</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
        <div class="facts-line"><div><b>$${s.price}</b><span>Starting at</span></div><div><b>${s.time}</b><span>Sitting time</span></div><div><b>${s.lasts}</b><span>Lasts</span></div></div>
        <span class="go">See photo &amp; details</span>
      </div>
    </button>`;
  $("catalog").innerHTML = !list.length ? `<p class="empty">No styles match this filter yet.</p>`
    : (list.length >= 3 ? spot(list[0]) + list.slice(1).map(card).join("") : list.map(card).join(""));
  document.querySelectorAll(".filters button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === filter)));
}
document.querySelector(".filters").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; filter = b.dataset.f; renderCatalog(); });
document.querySelectorAll("[data-filter]").forEach(a => a.addEventListener("click", () => { filter = a.dataset.filter; renderCatalog(); }));
renderCatalog();

// ---------- Style detail ----------
const dlg = $("dlg"); let current = null;
function openStyle(id){
  const s = SALON.services.find(x => x.id === id); if (!s) return; current = s;
  $("d-img").src = s.photo; $("d-img").alt = s.cap; $("d-img").style.objectPosition = s.pos;
  $("d-cap").textContent = s.cap;
  $("d-credit").innerHTML = `Photo: <a href="${s.credit.src}" target="_blank" rel="noopener">${esc(s.credit.by)}</a>, ${s.credit.licUrl ? `<a href="${s.credit.licUrl}" target="_blank" rel="noopener">${s.credit.lic}</a>` : s.credit.lic}`;
  const art = $("d-art"); art.innerHTML = ""; motif(art, s.art);
  const th = $("d-th-art"); th.innerHTML = ""; motif(th, s.art);
  $("d-th-img").src = s.photo; $("d-th-img").style.objectPosition = s.pos;
  $("d-pattern").textContent = "Pattern: " + s.pattern;
  setView("photo");
  $("d-for").textContent = s.who.map(w => LABEL[w]).join(" · ");
  $("d-name").textContent = s.name;
  $("d-desc").textContent = s.desc;
  $("d-price").textContent = `$${s.price}`; $("d-time").textContent = s.time; $("d-lasts").textContent = s.lasts;
  $("d-tags").innerHTML = s.tags.map(t => `<li>${esc(t)}</li>`).join("");
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open","");
}
function setView(v){
  $("d-img").hidden = v !== "photo"; $("d-artwrap").hidden = v !== "pattern";
  document.querySelector("#dlg figcaption").hidden = v !== "photo";
  document.querySelectorAll(".thumbs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
}
document.querySelector(".thumbs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setView(b.dataset.view); });
$("d-sizes").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
  $("d-sizes").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); });
$("catalog").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openStyle(c.dataset.id); });
const closeDlg = () => dlg.close ? dlg.close() : dlg.removeAttribute("open");
$("d-close").addEventListener("click", closeDlg);
$("d-back").addEventListener("click", closeDlg);
dlg.addEventListener("click", e => { if (e.target === dlg) closeDlg(); });
$("d-book").addEventListener("click", () => {
  const size = $("d-sizes").querySelector('[aria-pressed="true"]'); closeDlg();
  if (size) F.size.value = size.textContent; chooseStyle(current.name); });

// ---------- Contact, visit, credits ----------
$("c-phone").innerHTML = `<a href="tel:${SALON.phone.replace(/\D/g,"")}">${SALON.phone}</a>`;
$("s-phone").textContent = SALON.phone;
$("c-email").innerHTML = `<a href="mailto:${SALON.email}">${SALON.email}</a>`;
$("c-ig").textContent = SALON.instagram;
const ttUrl = "https://www.tiktok.com/" + SALON.tiktok;
document.querySelectorAll(".tt-link").forEach(a => a.href = ttUrl);
$("c-tt").textContent = SALON.tiktok;
$("f-ig").href = "https://www.instagram.com/" + SALON.instagram.replace("@","") + "/";
$("v-addr").textContent = SALON.address;
$("v-map").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SALON.address.replace("\n"," "));
// "Text us" button in Visit section — links to sms: on mobile, falls back to WhatsApp on desktop
const rawPhone = SALON.phone.replace(/\D/g,"");
if ($("v-sms")) $("v-sms").href = `sms:+1${rawPhone}`;
const today = (new Date().getDay() + 6) % 7;
$("hours").innerHTML = SALON.hours.map((h,i)=>`<tr${i===today?' class="today"':""}><td>${h[0]}${i===today?" (today)":""}</td><td>${h[1]}</td></tr>`).join("");
$("yr").textContent = new Date().getFullYear();
$("credits").innerHTML = SALON.services.map(s => `<li>${esc(s.name)}: <a href="${s.credit.src}" target="_blank" rel="noopener">${esc(s.credit.by)}</a>, ${s.credit.lic}${s.credit.lic.startsWith("CC BY") ? ", photo cropped" : ""}</li>`).join("");

// ---------- Booking ----------
const f = $("bookform");
const F = new Proxy({}, {get:(_,k)=>f.elements.namedItem(k)});
$("f-style").innerHTML = SALON.services.map((s,i)=>`<option${i===0?" selected":""}>${esc(s.name)}</option>`).join("") + "<option>Not sure, I'd like a consult</option>";
const SLOTS = [8, 9, 10, 11, 13, 15];
const fmtHour = h => `${((h + 11) % 12) + 1}:00 ${h < 12 ? "AM" : "PM"}`;
const to24 = (n, ap) => (n % 12) + (ap === "PM" ? 12 : 0);
function dayHours(date){
  const txt = SALON.hours[(date.getDay() + 6) % 7][1];
  if (/closed/i.test(txt)) return null;
  const m = [...txt.matchAll(/(\d+)\s*(AM|PM)/gi)];
  if (m.length >= 2) return { open: to24(+m[0][1], m[0][2].toUpperCase()), close: to24(+m[1][1], m[1][2].toUpperCase()), note: "" };
  return { open: 8, close: 21, note: txt };
}
const service = () => SALON.services.find(s => s.name === F.style.value);
const days = [];
for (let i = 1; i <= 14; i++){ const dt = new Date(); dt.setHours(12,0,0,0); dt.setDate(dt.getDate() + i); days.push(dt); }
$("days").innerHTML = days.map((dt, i) => {
  const h = dayHours(dt), id = "d" + i;
  return `<input type="radio" name="day" id="${id}" value="${i}"${h ? "" : " disabled"}>
    <label for="${id}" class="day${h ? "" : " closed"}" title="${h ? "" : "Closed"}">
      <small>${dt.toLocaleDateString("en-US",{weekday:"short"})}</small><b>${dt.getDate()}</b><small>${dt.toLocaleDateString("en-US",{month:"short"})}</small></label>`;
}).join("");
function renderSlots(){
  const dayIdx = F.day.value, prev = F.slot ? F.slot.value : "";
  const h = dayIdx !== "" ? dayHours(days[+dayIdx]) : null;
  const need = maxHours(service());
  $("slots").innerHTML = SLOTS.map((s, i) => {
    const off = h ? (s < h.open || s + need > h.close) : false;
    return `<input type="radio" name="slot" id="t${i}" value="${s}"${off ? " disabled" : ""}${String(s) === prev && !off ? " checked" : ""}>
      <label for="t${i}" class="slot${off ? " off" : ""}">${fmtHour(s)}</label>`;
  }).join("");
  const anyOff = SLOTS.some(s => h && (s < h.open || s + need > h.close));
  $("slot-hint").textContent = !h ? "Pick a day to see which start times work."
    : h.note ? `${h.note}: we'll confirm availability by text.`
    : anyOff ? `This style can take up to ${need} hours, so start times that would run past ${fmtHour(h.close)} closing are unavailable.`
    : "Every start time works for this style on this day.";
  updateTicket();
}
function updateTicket(){
  const s = service();
  $("r-style").textContent = s ? s.name : F.style.value;
  $("r-size").textContent = `${F.size.value}, ${F.length.value}`;
  $("r-dur").textContent = s ? s.time : "We'll estimate";
  $("r-price").textContent = s ? `$${s.price}` : "Quote at consult";
  $("r-day").textContent = F.day.value !== "" ? days[+F.day.value].toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}) : "Pick a day";
  $("r-time").textContent = F.slot && F.slot.value ? fmtHour(+F.slot.value) : "Pick a time";
}
function chooseStyle(name){
  F.style.value = name; renderSlots();
  $("book").scrollIntoView({behavior: smooth()});
  F.style.focus({preventScroll:true});
}
document.querySelectorAll("[data-book]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); chooseStyle(a.dataset.book); }));
f.addEventListener("change", e => { if (e.target.name === "day" || e.target.name === "style") renderSlots(); else updateTicket(); });
const firstOpen = days.findIndex((dt, i) => i >= 2 && dayHours(dt));
if (firstOpen >= 0) F.day.value = String(firstOpen);
renderSlots();
{ const nine = [...f.querySelectorAll('input[name="slot"]')].find(x => x.value === "9" && !x.disabled); if (nine) nine.checked = true; }
updateTicket();
f.addEventListener("submit", e => {
  e.preventDefault();
  let ok = true;
  const set = (id,msg) => { $(id).textContent = msg; if (msg) ok = false; };
  set("e-name", F.name.value.trim() ? "" : "Add your name so we know who's booking.");
  set("e-phone", F.phone.value.replace(/\D/g,"").length >= 10 ? "" : "Enter a 10-digit phone number so we can text you back.");
  set("e-date", F.day.value !== "" && F.slot.value ? "" : "Pick a day and a start time. We'll confirm or offer the closest opening.");
  if (!ok) return;
  const date = days[+F.day.value].toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
  const msgText = `Hi African Nubian Queens! I'd like to book:\n${F.style.value} (${F.size.value}, ${F.length.value})\n${date} at ${fmtHour(+F.slot.value)}\nHair: ${F.hair.value}\nName: ${F.name.value.trim()}, ${F.phone.value.trim()}${F.notes.value.trim() ? "\nNotes: "+F.notes.value.trim() : ""}`;

  $("s-text").textContent = msgText;
  // Wire "Open in Messages" (sms: URI)
  const smsLink = $("sms-link");
  if (smsLink) smsLink.href = "sms:" + rawPhone + "?body=" + encodeURIComponent(msgText);
  $("summary").hidden = false; $("copied").textContent = "";
  $("summary").scrollIntoView({behavior: smooth(), block:"nearest"});
});
$("copy").addEventListener("click", () => {
  const txt = $("s-text").textContent;
  const fallback = () => { const r = document.createRange(); r.selectNodeContents($("s-text")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $("copied").textContent = "Selected. Press copy on your keyboard."; };
  try { navigator.clipboard.writeText(txt).then(()=>{ $("copied").textContent = "Copied"; }, fallback); } catch(e){ fallback(); }
});
