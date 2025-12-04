// /src/logic/aiManual.js
import { PLACES } from "../data/placesData.js";

const IMG = (f) => `/places/${f}`;
const has = (msg, ...alts) => alts.some(a => new RegExp(`\\b${a}\\b`, "i").test(msg));

// typos/variants handled
const isCouple   = (m) => has(m,"couple","husband","wife","partner","bf","gf","boyfriend","girlfriend");
const isFriends  = (m) => has(m,"friends","friend","gang","group","buddies");
const isFamily   = (m) => has(m,"family","fam");
const isParents  = (m) => has(m,"parents","parants","grandparents","elders");
const isKids     = (m) => has(m,"kids","kid","children","child","childern");
const isSolo     = (m) => has(m,"solo","alone","single","myself","only me");
const isTourist  = (m) => has(m,"tourist","new to pune","first time");
const isTrek     = (m) => has(m,"trek","trekking","hike","hiking");
const isShop     = (m) => has(m,"shopping","shop","clothes","street shopping");
const isSunrise  = (m) => has(m,"sunrise","morning view");
const isSunset   = (m) => has(m,"sunset","evening view");
const isFood     = (m) => has(m,"food","eat","lunch","dinner","cafe","cafes","restaurant");
const isMovies   = (m) => has(m,"movie","movies","cinema","multiplex");
const isTemples  = (m) => has(m,"temple","temples","mandir","darshan");
const isHill     = (m) => has(m,"hill","lonavala","mulshi","pawna","mountain");
const oneDay     = (m) => /(1|one)[ -]?day|day trip/i.test(m);
const twoDay     = (m) => /(2|two)[ -]?day/i.test(m);

// basic selector
const pickBy = (cats) => PLACES.filter(p => cats.some(c => p.categories.includes(c)))
  .map(p => ({...p, image: IMG(p.image)}));

const listLines = (ps) =>
  ps.map(p => `• **${p.name}** — ${p.why}  \n  ⏳ ${p.timeNeeded} • 🕒 ${p.bestTime}`).join("\n");

export function aiReply(message) {
  const msg = (message || "").toLowerCase().trim();

  if (!msg || has(msg,"hi","hello","hey","namaste","start")) {
    return {
      text:
`Hi! 👋 I'm your **Pune Travel Guide**.
Tell me:
• Who are you with? (couple/friends/family/parents/kids/solo/tourist)
• Mood? (food/temples/trek/shopping/sunrise/sunset/hill/movies/nature)
• 1-day or 2-day?

Example: **"Couple romantic 1-day plan with sunset"**`,
      places: []
    };
  }

  // Category detection (can combine)
  const cats = [];
  if (isCouple(msg))  cats.push("couple","romantic");
  if (isFriends(msg)) cats.push("friends");
  if (isFamily(msg))  cats.push("family");
  if (isParents(msg)) cats.push("parents");
  if (isKids(msg))    cats.push("kids");
  if (isSolo(msg))    cats.push("solo");
  if (isTourist(msg)) cats.push("tourist");
  if (isTrek(msg))    cats.push("trekking");
  if (isShop(msg))    cats.push("shopping");
  if (isSunrise(msg)) cats.push("sunrise");
  if (isSunset(msg))  cats.push("sunset");
  if (isFood(msg))    cats.push("food");
  if (isMovies(msg))  cats.push("movies");
  if (isTemples(msg)) cats.push("temples");
  if (isHill(msg))    cats.push("hill","nature");

  // Build suggestions
  let picks = pickBy(cats.length ? cats : ["tourist","family","friends"]);

  // Special 1-day templates
  if (oneDay(msg)) {
    if (isCouple(msg) || has(msg,"romantic")) {
      const route = [
        "Osho Teerth Park",
        "Pu La Deshpande Garden",
        "FC Road (Lunch)",
        "Parvati Hill (Sunset)",
        "Koregaon Park (Dinner)"
      ];
      picks = pickBy(["romantic","couple","food","sunset"]).filter(p =>
        route.some(r => p.name.startsWith(r.split(" (")[0]))
      );
      return {
        text:
`💑 **Couple 1-Day Romantic Pune Plan**

9:30 — Osho Teerth Park (walk, photos)  
11:15 — Pu La Deshpande Garden (Japanese style)  
13:00 — 🍽 FC Road (Vaishali / Goodluck)  
17:30 — Parvati Hill **Sunset** (reach 45 min early)  
20:00 — Koregaon Park rooftop dinner (Paasha / Cocoparra)

**Why you'll love it:** calm green spaces + golden hour views + cozy dinner.  
**Carry:** water, light jacket (windy at sunset).`,
        places: picks
      };
    }

    if (isTrek(msg)) {
      picks = pickBy(["trekking","sunrise"]).filter(p => ["Sinhgad Fort","Kalsubai Peak"].includes(p.name));
      return {
        text:
`🧗 **1-Day Trek Plan**

5:30 — Start early  
7:00 — **Sinhgad Fort** climb (2–3 hrs). Try pitla-bhakri and kanda-bhaji at the top.  
12:30 — Return + lunch (local dhabas)  
16:30 — **Vetal Tekdi** easy sunset hike

Optional tough option: **Kalsubai Peak** (requires full day + stamina).`,
        places: picks.concat(pickBy(["sunset"]).filter(p => p.name === "Vetal Tekdi"))
      };
    }

    if (isFamily(msg) || isParents(msg) || isKids(msg)) {
      picks = pickBy(["family","parents","kids","temples","nature"]).filter(p =>
        ["Sarasbaug","Pataleshwar Cave Temple","Pu La Deshpande Garden","Khadakwasla Lake"].includes(p.name)
      );
      return {
        text:
`👨‍👩‍👧‍👦 **1-Day Family/Parents Plan**

9:30 — **Sarasbaug** (temple + garden)  
11:15 — **Pataleshwar Cave Temple**  
13:00 — 🍽 Lunch (Tilak Road / FC Road)  
16:30 — **Pu La Deshpande Garden** walk  
18:15 — **Khadakwasla Lake** for sunset & snacks`,
        places: picks
      };
    }

    if (isShop(msg) || isFood(msg) || isFriends(msg)) {
      picks = pickBy(["shopping","food","friends"]).filter(p =>
        ["FC Road","JM Road","Phoenix Mall"].includes(p.name)
      );
      return {
        text:
`🛍️ **1-Day Food + Shopping Plan (Friends)**

11:00 — **Phoenix Mall** (brunch + shopping + movie)  
16:30 — **JM Road** (desserts / stroll)  
18:30 — **FC Road** (street food + budget shopping)  
20:30 — **Koregaon Park** café hop (optional)`,
        places: picks.concat(pickBy(["food"]).filter(p => p.name === "Koregaon Park"))
      };
    }
  }

  // Two-day high-level suggestion
  if (twoDay(msg)) {
    const day1 = ["Shaniwar Wada","Kelkar Museum","FC Road","Parvati Hill"];
    const day2 = ["Aga Khan Palace","Pu La Deshpande Garden","Pashan Lake","Koregaon Park"];
    return {
      text:
`🗓️ **2-Day Pune Highlights**

**Day 1**  
• Shaniwar Wada → Kelkar Museum → FC Road (lunch) → Parvati Hill (sunset)

**Day 2**  
• Aga Khan Palace → Pu La Deshpande Garden → Pashan Lake (sunset) → Koregaon Park (dinner)`,
      places: PLACES.filter(p => [...day1, ...day2].includes(p.name)).map(p => ({...p, image: IMG(p.image)}))
    };
  }

  // If user asked specific mood only (e.g., "sunset spots")
  if (cats.length) {
    const few = picks.slice(0, 6);
    return {
      text: `Here are good matches:\n\n${listLines(few)}`,
      places: few
    };
  }

  // Fallback
  return {
    text:
`Pune Guide ready!  
Please tell: who (couple/friends/family/parents/kids/solo/tourist) + mood (food/temples/trek/shopping/sunrise/sunset/hill/movies) + 1-day/2-day.`,
    places: []
  };
}
