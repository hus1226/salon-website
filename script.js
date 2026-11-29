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
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const maxHours = s => s ? Math.max(...(s.time.match(/\d+/g) || [0]).map(Number)) : 0;
const fmtHour = h => `${((h + 11) % 12) + 1}:00 ${h < 12 ? "AM" : "PM"}`;
const to24 = (n, ap) => (n % 12) + (ap === "PM" ? 12 : 0);
const SLOTS = [8, 9, 10, 11, 13, 15];
const longDay = d => d.toLocaleDateString("en-US", {weekday:"long", month:"long", day:"numeric"});
function dayHours(date){
  const txt = SALON.hours[(date.getDay() + 6) % 7][1];
  if (/closed/i.test(txt)) return null;
  const m = [...txt.matchAll(/(\d+)\s*(AM|PM)/gi)];
  if (m.length >= 2) return { open: to24(+m[0][1], m[0][2].toUpperCase()), close: to24(+m[1][1], m[1][2].toUpperCase()), note: "" };
  return { open: 8, close: 21, note: txt };
}

const S = { who: "adults", style: null, day: null, slot: null };
const f = $("bookform");
const days = [];
for (let i = 1; days.length < 7 && i < 30; i++){ const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() + i); if (dayHours(d)) days.push(d); }
const svc = () => SALON.services.find(s => s.id === S.style);

function renderStyles(){
  $("styles").innerHTML = SALON.services.filter(s => s.who.includes(S.who)).map(s => `
    <div class="style"><input type="radio" name="style" id="st-${s.id}" value="${s.id}"${S.style === s.id ? " checked" : ""}>
    <label for="st-${s.id}"><img src="${s.photo}" alt="" loading="lazy" width="72" height="72" style="object-position:${s.pos}">
      <span><b>${esc(s.name)}</b><small>From $${s.price} · ${esc(s.time)}</small></span>
      <p class="desc">${esc(s.desc)}</p></label></div>`).join("");
}
function renderDays(){
  $("days").innerHTML = days.map((d, i) => `<input type="radio" name="day" id="d${i}" value="${i}"${S.day === i ? " checked" : ""}>
    <label for="d${i}" class="day"><small>${d.toLocaleDateString("en-US",{weekday:"short"})}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString("en-US",{month:"short"})}</small></label>`).join("");
}
function renderSlots(){
  if (S.day === null){ $("slots").innerHTML = ""; $("slot-hint").textContent = "Pick a day to see start times."; return; }
  const h = dayHours(days[S.day]), need = maxHours(svc());
  $("slots").innerHTML = SLOTS.map((t, i) => {
    const off = t < h.open || t + need > h.close;
    return `<input type="radio" name="slot" id="t${i}" value="${t}"${off ? " disabled" : ""}${S.slot === t && !off ? " checked" : ""}>
      <label for="t${i}" class="slot${off ? " off" : ""}">${fmtHour(t)}</label>`;
  }).join("");
  if (S.slot !== null && (S.slot < h.open || S.slot + need > h.close)) S.slot = null;
  $("slot-hint").textContent = h.note ? `${h.note}: we'll confirm by text.` : `This style takes up to ${need} hours, so late starts are unavailable.`;
}
function update(){
  $("details").hidden = S.slot === null;
  const s = svc();
  $("line").textContent = s && S.day !== null && S.slot !== null ? `${s.name} · from $${s.price} · ${days[S.day].toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})} at ${fmtHour(S.slot)}` : "";
}
function reveal(el){ el.hidden = false; el.scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"nearest"}); }

document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
  S.who = c.dataset.who;
  document.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", String(x === c)));
  if (S.style && !svc().who.includes(S.who)){ S.style = null; S.slot = null; $("when").hidden = true; }
  renderStyles(); update();
}));
f.addEventListener("change", e => {
  const n = e.target.name;
  if (n === "style"){ S.style = e.target.value; S.slot = null; renderSlots(); if ($("when").hidden) reveal($("when")); }
  else if (n === "day"){ S.day = +e.target.value; renderSlots(); }
  else if (n === "slot"){ S.slot = +e.target.value; const was = $("details").hidden; update(); if (was) reveal($("details")); return; }
  update();
});
f.addEventListener("submit", e => {
  e.preventDefault();
  const el = f.elements, set = (id, m) => { $(id).textContent = m; return !m; };
  const a = set("e-name", el.name.value.trim() ? "" : "Add your name so we know who's booking.");
  const b = set("e-phone", el.phone.value.replace(/\D/g, "").length >= 10 ? "" : "Enter a 10-digit phone number so we can text you back.");
  if (!(a && b)) return;
  const s = svc();
  const text = `Hi African Nubian Queens! I'd like to book:
${s.name}
${longDay(days[S.day])} at ${fmtHour(S.slot)}
Name: ${el.name.value.trim()}, ${el.phone.value.trim()}${el.notes.value.trim() ? "\nNotes: " + el.notes.value.trim() : ""}`;
  $("s-text").textContent = text;
  $("sms").href = `sms:${SALON.phone.replace(/[^\d+]/g, "")}?&body=${encodeURIComponent(text)}`;
  f.hidden = true; $("done").hidden = false; $("copied").textContent = "";
  $("done").scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"start"});
});
$("copy").addEventListener("click", () => {
  const fb = () => { const r = document.createRange(); r.selectNodeContents($("s-text")); const g = getSelection(); g.removeAllRanges(); g.addRange(r); $("copied").textContent = "Selected. Press copy on your keyboard."; };
  try { navigator.clipboard.writeText($("s-text").textContent).then(() => { $("copied").textContent = "Copied"; }, fb); } catch (e) { fb(); }
});

/* footer */
const tdy = SALON.hours[(new Date().getDay() + 6) % 7];
$("today").textContent = `Today: ${tdy[1]}`;
$("addr").innerHTML = esc(SALON.address).replace(/\n/g, "<br>");
$("tel").textContent = SALON.phone; $("tel").href = "tel:" + SALON.phone.replace(/[^\d+]/g, "");
$("tt").href = "https://www.tiktok.com/" + SALON.tiktok; $("ig").href = "https://www.instagram.com/" + SALON.instagram.replace("@", "");
$("hours").innerHTML = SALON.hours.map(h => `<li>${h[0]}: ${h[1]}</li>`).join("");
$("credits").innerHTML = SALON.services.map(s => `<li>${esc(s.name)}: ${esc(s.credit.by)}, ${s.credit.licUrl ? `<a href="${s.credit.licUrl}">${esc(s.credit.lic)}</a>` : esc(s.credit.lic)}, <a href="${s.credit.src}">source</a></li>`).join("");
$("year").textContent = new Date().getFullYear();

renderStyles(); renderDays(); renderSlots();
