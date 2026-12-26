/* ==========================================================================
       SIDES OF SUNDAY: THE AGENT — MULTI-YEAR LEAGUE & AGENCY SIMULATION ENGINE
       ========================================================================== */
    const STORAGE_KEY = "sides_of_sunday_agent_v2";
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    const LEGACY_DPF_TEAMS = [
      { code: "DAL", name: "Dallas Outlaws", conf: "National", div: "East", capSpace: 34.5, need: "QB / EDGE", prestige: 93, coach: "Ray Vance" },
      { code: "NYG", name: "New York Empire", conf: "National", div: "East", capSpace: 42.8, need: "DB / WR", prestige: 89, coach: "Dean Mercer" },
      { code: "PHI", name: "Philadelphia Liberty", conf: "National", div: "East", capSpace: 28.4, need: "LB / DB", prestige: 91, coach: "Cole Halstead" },
      { code: "WAS", name: "Washington Sentinels", conf: "National", div: "East", capSpace: 61.2, need: "QB / OT", prestige: 80, coach: "Grant Maddox" },
      { code: "CHI", name: "Chicago Marauders", conf: "National", div: "North", capSpace: 53.0, need: "DB / WR", prestige: 86, coach: "Brett Kroll" },
      { code: "DET", name: "Detroit Ironworks", conf: "National", div: "North", capSpace: 36.1, need: "EDGE / DB", prestige: 88, coach: "Hank Decker" },
      { code: "GB",  name: "Green Bay Tundra", conf: "National", div: "North", capSpace: 39.7, need: "WR / LB", prestige: 92, coach: "Lyle Bennett" },
      { code: "MIN", name: "Minnesota Valkyries", conf: "National", div: "North", capSpace: 47.5, need: "QB / DL", prestige: 85, coach: "Soren Lind" },
      { code: "ATL", name: "Atlanta Phoenix", conf: "National", div: "South", capSpace: 44.0, need: "EDGE / QB", prestige: 82, coach: "Darius Sterling" },
      { code: "CAR", name: "Carolina Panthers", conf: "National", div: "South", capSpace: 58.6, need: "WR / EDGE", prestige: 77, coach: "Nolan Reid" },
      { code: "NO",  name: "New Orleans Brass", conf: "National", div: "South", capSpace: 22.3, need: "QB / OT", prestige: 84, coach: "Jules Moreau" },
      { code: "TB",  name: "Tampa Bay Corsairs", conf: "National", div: "South", capSpace: 33.9, need: "RB / DB", prestige: 85, coach: "Vic Drago" },
      { code: "ARI", name: "Arizona Scorpions", conf: "National", div: "West", capSpace: 64.1, need: "WR / DL", prestige: 78, coach: "Owen Cruz" },
      { code: "LAR", name: "Los Angeles Royals", conf: "National", div: "West", capSpace: 31.8, need: "QB / DB", prestige: 90, coach: "Evan Sinclair" },
      { code: "SF",  name: "San Francisco Gold", conf: "National", div: "West", capSpace: 26.5, need: "OT / DB", prestige: 95, coach: "Kyle Harmon" },
      { code: "SEA", name: "Seattle Cascades", conf: "National", div: "West", capSpace: 49.4, need: "QB / LB", prestige: 86, coach: "Tate Mercer" },
      { code: "BUF", name: "Buffalo Blizzard", conf: "American", div: "East", capSpace: 29.0, need: "WR / DB", prestige: 90, coach: "Sean McCall" },
      { code: "MIA", name: "Miami Barracudas", conf: "American", div: "East", capSpace: 51.2, need: "WR / OT", prestige: 87, coach: "Marco Reyes" },
      { code: "NE",  name: "New England Minutemen", conf: "American", div: "East", capSpace: 68.5, need: "QB / WR", prestige: 88, coach: "Arthur Vance" },
      { code: "NYJ", name: "New York Aviators", conf: "American", div: "East", capSpace: 38.4, need: "OT / WR", prestige: 81, coach: "Sal Romano" },
      { code: "BAL", name: "Baltimore Ravenswood", conf: "American", div: "North", capSpace: 27.6, need: "WR / EDGE", prestige: 93, coach: "John Hargrave" },
      { code: "CIN", name: "Cincinnati Tigers", conf: "American", div: "North", capSpace: 45.3, need: "OT / DB", prestige: 89, coach: "Zac Taylor-Reed" },
      { code: "CLE", name: "Cleveland Forge", conf: "American", div: "North", capSpace: 32.1, need: "QB / WR", prestige: 80, coach: "Kevin Steeler" },
      { code: "PIT", name: "Pittsburgh Foundry", conf: "American", div: "North", capSpace: 41.9, need: "QB / DB", prestige: 91, coach: "Mike Tomlin-Hayes" },
      { code: "HOU", name: "Houston Apollos", conf: "American", div: "South", capSpace: 55.7, need: "DL / DB", prestige: 87, coach: "DeMeco Brooks" },
      { code: "IND", name: "Indianapolis Racers", conf: "American", div: "South", capSpace: 48.8, need: "DB / TE", prestige: 82, coach: "Shane Caldwell" },
      { code: "JAX", name: "Jacksonville Armada", conf: "American", div: "South", capSpace: 43.2, need: "DB / WR", prestige: 81, coach: "Doug Mercer" },
      { code: "TEN", name: "Tennessee Titans", conf: "American", div: "South", capSpace: 63.0, need: "OT / WR", prestige: 79, coach: "Brian Callahan-West" },
      { code: "DEN", name: "Denver Summit", conf: "American", div: "West", capSpace: 37.8, need: "QB / TE", prestige: 84, coach: "Sean Payton-Cole" },
      { code: "KC",  name: "Kansas City Monarchs", conf: "American", div: "West", capSpace: 24.9, need: "WR / OT", prestige: 97, coach: "Andy Reid-Shaw" },
      { code: "LV",  name: "Las Vegas Syndicate", conf: "American", div: "West", capSpace: 57.4, need: "QB / DB", prestige: 83, coach: "Antonio Pierce-Bell" },
      { code: "LAC", name: "Los Angeles Bolts", conf: "American", div: "West", capSpace: 46.5, need: "WR / DL", prestige: 85, coach: "Jim Harbaugh-Kerr" }
    ];

    // Shared founding registry: stable SoS franchise IDs, official logos and founding Bible profiles. Owner biographies from the recovered editorial draft.
    const DPF_FOUNDING = [
  {
    "id": "columbus-war-banners",
    "name": "Columbus War Banners",
    "code": "CWB",
    "conf": "Heritage",
    "div": "North",
    "identity": "Historic standards and disciplined football",
    "logo": "./dpf-art/cwb.svg",
    "owner": "Malcolm Vance",
    "bio": "Industrial manufacturing entrepreneur seeking to establish Columbus as a premier football destination. War Banners represents supporters rallying under a common cause. Values discipline, accountability and physical football.",
    "quote": "Give this city something worth rallying behind."
  },
  {
    "id": "toledo-forge-hounds",
    "name": "Toledo Forge Hounds",
    "code": "TFH",
    "conf": "Heritage",
    "div": "North",
    "identity": "Industrial resilience and pursuit",
    "logo": "./dpf-art/tfh.svg",
    "owner": "Elena Mercer",
    "bio": "Third-generation metalworking business owner determined to prove smaller industrial markets can compete with wealthier rivals. Forge represents industry; hounds represent loyalty and relentless pursuit. Values overlooked talent and development.",
    "quote": "Greatness isn't purchased. It's forged."
  },
  {
    "id": "grand-rapids-timberjacks",
    "name": "Grand Rapids Timberjacks",
    "code": "GRT",
    "conf": "Heritage",
    "div": "North",
    "identity": "Woodland strength and hard work",
    "logo": "./dpf-art/grt.svg",
    "owner": "Nathaniel Cole",
    "bio": "Building materials and construction executive who wants football accessible to working families. Timberjacks honors Michigan's lumber heritage. Values physical football, affordable fan experiences and stability.",
    "quote": "Build something that stands."
  },
  {
    "id": "fort-wayne-bastions",
    "name": "Fort Wayne Bastions",
    "code": "FWB",
    "conf": "Heritage",
    "div": "North",
    "identity": "Fortification and dependable defense",
    "logo": "./dpf-art/fwb.svg",
    "owner": "Rebecca Harlan",
    "bio": "Infrastructure engineering entrepreneur seeking a lasting institution. Bastions represents Fort Wayne's historic fortifications and resilience. Values defense, stability and patience.",
    "quote": "Nobody takes what we aren't willing to surrender."
  },
  {
    "id": "birmingham-ironclads",
    "name": "Birmingham Ironclads",
    "code": "BI",
    "conf": "Heritage",
    "div": "South",
    "identity": "Industrial toughness",
    "logo": "./dpf-art/bi.svg",
    "owner": "Isaiah Redmond",
    "bio": "Former professional defensive lineman turned business executive seeking an organization that respects athletes. Ironclads honors Birmingham's iron and steel heritage. Values dominant line play and player relationships.",
    "quote": "Everything starts in the trenches."
  },
  {
    "id": "montgomery-regiment",
    "name": "Montgomery Regiment",
    "code": "MR",
    "conf": "Heritage",
    "div": "South",
    "identity": "Discipline and coordination",
    "logo": "./dpf-art/mr.svg",
    "owner": "Caroline Prescott",
    "bio": "Transportation and logistics executive seeking recognition through organization rather than extravagant spending. Regiment represents coordination and collective responsibility. Values preparation, intelligent spending and team-first personalities.",
    "quote": "Thirty-two franchises. We intend to be the best prepared."
  },
  {
    "id": "mobile-sea-wardens",
    "name": "Mobile Sea Wardens",
    "code": "MSW",
    "conf": "Heritage",
    "div": "South",
    "identity": "Gulf Coast maritime guardians",
    "logo": "./dpf-art/msw.svg",
    "owner": "Gabriel Navarro",
    "bio": "Maritime shipping entrepreneur who wants to bring national attention to Mobile and its coastal communities. Sea Wardens represents maritime identity and stewardship. Values adaptability, aggressive scouting and regional loyalty.",
    "quote": "Our home. Our responsibility."
  },
  {
    "id": "jackson-marshals",
    "name": "Jackson Marshals",
    "code": "JM",
    "conf": "Heritage",
    "div": "South",
    "identity": "Regional lawman heritage",
    "logo": "./dpf-art/jm.svg",
    "owner": "Evelyn Brooks",
    "bio": "Regional banking executive seeking a professional football identity for Mississippi and opportunities for overlooked athletes. Marshals represents leadership, authority and accountability. Values character, development and community investment.",
    "quote": "Talent gets you noticed. Character determines what you become."
  },
  {
    "id": "hartford-oakguard",
    "name": "Hartford Oakguard",
    "code": "HO",
    "conf": "Heritage",
    "div": "East",
    "identity": "Charter Oak and civic resilience",
    "logo": "./dpf-art/ho.svg",
    "owner": "Margaret Ashford, 67",
    "bio": "Retired insurance executive investing despite her family's objections. A storm-resistant oak outside her childhood home inspired the name. Patient, stubborn and quietly competitive; wants the franchise to outlive her.",
    "quote": "I'm not building something for next Sunday. I'm building something for the next generation."
  },
  {
    "id": "providence-watchmen",
    "name": "Providence Watchmen",
    "code": "PW",
    "conf": "Heritage",
    "div": "East",
    "identity": "Vigilance and subtle biblical symbolism",
    "logo": "./dpf-art/pw.svg",
    "owner": "Vincent Moretti, 51",
    "bio": "Former investigative journalist turned media entrepreneur who wants transparent sports ownership. Watchmen represents vigilance and accountability. Suspicious, outspoken and demanding; willing to challenge the commissioner.",
    "quote": "Winning doesn't excuse everything."
  },
  {
    "id": "albany-griffins",
    "name": "Albany Griffins",
    "code": "AG",
    "conf": "Heritage",
    "div": "East",
    "identity": "Mythic strength and vigilance",
    "logo": "./dpf-art/ag.svg",
    "owner": "Julian Sterling, 34",
    "bio": "Commercial real estate heir seeking independence from his father's reputation. The griffin appeared on his family's personal crest. Charismatic, impulsive and insecure; wants the first Crown at almost any cost.",
    "quote": "Nobody remembers who came second."
  },
  {
    "id": "syracuse-snowhawks",
    "name": "Syracuse Snowhawks",
    "code": "SS",
    "conf": "Heritage",
    "div": "East",
    "identity": "Winter endurance and aerial speed",
    "logo": "./dpf-art/ss.svg",
    "owner": "Daniel Kessler, 58",
    "bio": "Former professional coach dismissed following disagreements with ownership; an investment group offered him controlling interest. The Snowhawks embrace winter conditions, precision and survival. Obsessive, blunt and prone to coaching interference. Wants to vindicate his football philosophy.",
    "quote": "Cold weather doesn't beat football teams. Poor preparation does."
  },
  {
    "id": "portland-rain-wolves",
    "name": "Portland Rain Wolves",
    "code": "PRW",
    "conf": "Heritage",
    "div": "West",
    "identity": "Rainy Northwest and pack identity",
    "logo": "./dpf-art/prw.svg",
    "owner": "Naomi Chen, 42",
    "bio": "Outdoor equipment company founder challenging the commercialization of professional sports. Rain reflects the climate; wolves represent cooperation. Innovative, unconventional and independent; wants the most loyal fanbase.",
    "quote": "A franchise without its people is just a business with uniforms."
  },
  {
    "id": "spokane-ospreys",
    "name": "Spokane Ospreys",
    "code": "SO",
    "conf": "Heritage",
    "div": "West",
    "identity": "River wildlife and precision",
    "logo": "./dpf-art/so.svg",
    "owner": "Thomas Rourke, 63",
    "bio": "Retired commercial pilot and aviation company founder seeking a new competitive outlet. Ospreys hunting near the Spokane River inspired the identity. Adventurous, generous and risk-tolerant; wants an exciting offense.",
    "quote": "If people are paying to watch us, give them something worth watching."
  },
  {
    "id": "boise-ridgebacks",
    "name": "Boise Ridgebacks",
    "code": "BR",
    "conf": "Heritage",
    "div": "West",
    "identity": "Rugged mountain ridges and endurance",
    "logo": "./dpf-art/br.svg",
    "owner": "Clara Bennett, 46",
    "bio": "Cattle rancher and agricultural technology investor who reconsidered joining after hearing Boise dismissed as a football market. Ridgeback dogs on the family ranch inspired the name. Practical, competitive and intolerant of excuses.",
    "quote": "They said we didn't belong. That's all the motivation I need."
  },
  {
    "id": "eugene-foxes",
    "name": "Eugene Foxes",
    "code": "EF",
    "conf": "Heritage",
    "div": "West",
    "identity": "Agility and cleverness",
    "logo": "./dpf-art/ef.svg",
    "owner": "Adrian Wells, 39",
    "bio": "Sports analytics software developer testing unconventional roster construction. Foxes represents intelligence and adaptability. Analytical, eccentric and occasionally arrogant; wants a championship on a smaller budget.",
    "quote": "If we're doing exactly what everyone else is doing, we've already lost our advantage."
  },
  {
    "id": "milwaukee-steel-barons",
    "name": "Milwaukee Steel Barons",
    "code": "MSB",
    "conf": "Legacy",
    "div": "North",
    "identity": "Industrial ambition and craftsmanship",
    "logo": "./dpf-art/msb.svg",
    "owner": "Victor Halden, 61",
    "bio": "Steel manufacturing magnate viewing the DPF as an early investment. Steel Barons reflects industry and ambition. Calculating, intimidating and financially ruthless; wants the most valuable franchise.",
    "quote": "Everybody has a price. The trick is knowing what they're worth."
  },
  {
    "id": "madison-crown-knights",
    "name": "Madison Crown Knights",
    "code": "MCK",
    "conf": "Legacy",
    "div": "North",
    "identity": "Honor and royal pageantry",
    "logo": "./dpf-art/mck.svg",
    "owner": "Abigail Rhodes, 49",
    "bio": "Novelist and publishing founder fulfilling a dream shared with her late husband. Crown Knights was his own fictional team concept; she kept the drawing. Sentimental, approachable and protective; wants the Crown in his memory.",
    "quote": "Some dreams deserve to outlive the people who dreamed them."
  },
  {
    "id": "des-moines-harvest-kings",
    "name": "Des Moines Harvest Kings",
    "code": "DMHK",
    "conf": "Legacy",
    "div": "North",
    "identity": "Agricultural heritage",
    "logo": "./dpf-art/dmhk.svg",
    "owner": "Russell Decker, 55",
    "bio": "Agricultural equipment manufacturer who believes in patient investment. Harvest Kings celebrates agricultural identity and cultivating results. Frugal, methodical and publicity-averse; wants a championship built through homegrown talent.",
    "quote": "You don't harvest what you haven't planted."
  },
  {
    "id": "omaha-prairie-guard",
    "name": "Omaha Prairie Guard",
    "code": "OPG",
    "conf": "Legacy",
    "div": "North",
    "identity": "Great Plains resilience",
    "logo": "./dpf-art/opg.svg",
    "owner": "Marcus Bellamy, 44",
    "bio": "Disaster response and emergency services technology founder recruited for organizational expertise. Prairie Guard honors people protecting communities during emergencies. Calm, collaborative and occasionally too trusting; wants a dependable organization.",
    "quote": "When everything goes wrong, that's when you discover what you've built."
  },
  {
    "id": "little-rock-copperheads",
    "name": "Little Rock Copperheads",
    "code": "LRC",
    "conf": "Legacy",
    "div": "South",
    "identity": "Arkansas wildlife and copper identity",
    "logo": "./dpf-art/lrc.svg",
    "owner": "Jerry Masters",
    "bio": "Jerry Masters is a hog farmer and founding owner. A plainspoken, hands-on patriarch, he wants to prove smaller markets can succeed. Son Chad Masters serves as general manager; grandson Bryce Masters is the founding head coach. Copperheads references an Arkansas snake that is dangerous when underestimated.",
    "quote": "Don't much care what those other owners think. Let's play football."
  },
  {
    "id": "memphis-scepters",
    "name": "Memphis Scepters",
    "code": "MS",
    "conf": "Legacy",
    "div": "South",
    "identity": "Royal Egyptian symbolism",
    "logo": "./dpf-art/ms.svg",
    "owner": "Cassandra King, 38",
    "bio": "Music producer and entertainment executive seeking to make athletes cultural icons. Scepters represents royalty and Memphis's musical culture. Bold, persuasive and image-conscious; wants the most recognizable brand.",
    "quote": "Winning gets attention. Personality makes people remember you."
  },
  {
    "id": "tulsa-oil-barons",
    "name": "Tulsa Oil Barons",
    "code": "TOB",
    "conf": "Legacy",
    "div": "South",
    "identity": "Oil industry heritage",
    "logo": "./dpf-art/tob.svg",
    "owner": "Everett Langston, 72",
    "bio": "Independent oil producer taking one final great risk despite family pressure to retire. Oil Barons honors Tulsa's petroleum heritage. Extravagant, impatient and unpredictable; wants a championship in his lifetime.",
    "quote": "I'm seventy-two. Don't talk to me about a five-year rebuild."
  },
  {
    "id": "st.-louis-arch-knights",
    "name": "St. Louis Arch Knights",
    "code": "SLAK",
    "conf": "Legacy",
    "div": "South",
    "identity": "Gateway architecture and chivalry",
    "logo": "./dpf-art/slak.svg",
    "owner": "Dominic Price, 47",
    "bio": "Former professional quarterback turned restaurateur and investor who wants to improve athlete-owner relationships. Arch references St. Louis's landmark and new opportunities; Knights represents respect. Competitive, empathetic and skeptical of agents.",
    "quote": "I've sat on the other side of that contract. I haven't forgotten."
  },
  {
    "id": "raleigh-copper-kings",
    "name": "Raleigh Copper Kings",
    "code": "RCK",
    "conf": "Legacy",
    "div": "East",
    "identity": "Copper regalia with turquoise accents",
    "logo": "./dpf-art/rck.svg",
    "owner": "Beatrice Holloway, 70",
    "bio": "Telecommunications entrepreneur and arts patron seeking a publicly celebrated legacy after years building communications infrastructure. Copper represents the material behind her fortune; Kings reflects ambition. Eccentric, witty and fiercely competitive; wants the first Crown.",
    "quote": "I've spent my life connecting people. Now I want to give them something to cheer for."
  },
  {
    "id": "richmond-liberty-guard",
    "name": "Richmond Liberty Guard",
    "code": "RLG",
    "conf": "Legacy",
    "div": "East",
    "identity": "Civic history and resolve",
    "logo": "./dpf-art/rlg.svg",
    "owner": "Preston Whitmore, 64",
    "bio": "Hotel executive and historical preservation investor seeking a lasting civic institution. Liberty Guard reflects Virginia's connection to American independence and civic responsibility. Formal, traditional and demanding; wants a respected institutional culture.",
    "quote": "A reputation is earned long before it becomes a tradition."
  },
  {
    "id": "norfolk-dreadnoughts",
    "name": "Norfolk Dreadnoughts",
    "code": "ND",
    "conf": "Legacy",
    "div": "East",
    "identity": "Naval strength",
    "logo": "./dpf-art/nd.svg",
    "owner": "Eleanor Hayes, 59",
    "bio": "Retired naval officer and maritime defense executive seeking renewed leadership responsibility. Dreadnoughts honors naval heritage and formidable strength. Disciplined, decisive and intolerant of dishonesty; wants a feared opponent.",
    "quote": "Respect your opponent. Fear no one."
  },
  {
    "id": "charleston-paladins",
    "name": "Charleston Paladins",
    "code": "CP",
    "conf": "Legacy",
    "div": "East",
    "identity": "Chivalry and honor",
    "logo": "./dpf-art/cp.svg",
    "owner": "Theodore Grayson, 45",
    "bio": "Trial attorney who misses courtroom competition after becoming financially independent. Paladins represents champions defending a cause. Persuasive, argumentative and competitive; wants to win on the field and at the negotiating table.",
    "quote": "Never enter a negotiation without knowing what you're willing to lose."
  },
  {
    "id": "san-diego-tidebreakers",
    "name": "San Diego Tidebreakers",
    "code": "SDT",
    "conf": "Legacy",
    "div": "West",
    "identity": "Pacific surf and coastal power",
    "logo": "./dpf-art/sdt.svg",
    "owner": "Dr. Miriam Solano, 57",
    "bio": "Orthopedic surgeon and medical technology investor challenging the false choice between athlete care and winning. Tidebreakers draws on coastal waves and their relentless force. Principled, measured and resistant to pressure; wants premier development and recovery.",
    "quote": "Strength means being able to come back tomorrow."
  },
  {
    "id": "reno-silver-stallions",
    "name": "Reno Silver Stallions",
    "code": "RSS",
    "conf": "Legacy",
    "div": "West",
    "identity": "Silver mining and Western horses",
    "logo": "./dpf-art/rss.svg",
    "owner": "Silas Beckett, 43",
    "bio": "Casino and hospitality entrepreneur drawn to the uncertainty of a new league. Silver honors Nevada mining; stallions represent freedom and untamed ambition. Entertaining, unpredictable and risk-tolerant; wants an exciting franchise.",
    "quote": "Nobody ever made history by playing it safe."
  },
  {
    "id": "fresno-sandfangs",
    "name": "Fresno Sandfangs",
    "code": "FS",
    "conf": "Legacy",
    "div": "West",
    "identity": "Arid landscape and fierce predator imagery",
    "logo": "./dpf-art/fs.svg",
    "owner": "Rafael Mendoza, 48",
    "bio": "Agricultural distribution entrepreneur raised working alongside his parents. Sandfangs draws inspiration from rattlesnakes of dry landscapes, patience and explosive aggression. Protective, humble and emotionally invested; wants to represent working families.",
    "quote": "Never mistake quiet for harmless."
  },
  {
    "id": "bakersfield-oil-hounds",
    "name": "Bakersfield Oil Hounds",
    "code": "BOH",
    "conf": "Legacy",
    "div": "West",
    "identity": "Oilfield heritage and tenacity",
    "logo": "./dpf-art/boh.svg",
    "owner": "Helena Cross, 54",
    "bio": "Oilfield services founder repeatedly challenged by established companies and denied entry into an established football ownership group. Oil Hounds honors petroleum and relentless pursuit. Strategic, relentless and unforgiving; wants outsiders to outperform the establishment.",
    "quote": "We weren't invited. We built our own way in."
  }
];
    const DPF_HQ_CITY_BY_CODE = Object.freeze({
      CWB:"Columbus, OH", TFH:"Toledo, OH", GRT:"Grand Rapids, MI", FWB:"Fort Wayne, IN",
      BI:"Birmingham, AL", MR:"Montgomery, AL", MSW:"Mobile, AL", JM:"Jackson, MS",
      HO:"Hartford, CT", PW:"Providence, RI", AG:"Albany, NY", SS:"Syracuse, NY",
      PRW:"Portland, OR", SO:"Spokane, WA", BR:"Boise, ID", EF:"Eugene, OR",
      MSB:"Milwaukee, WI", MCK:"Madison, WI", DMHK:"Des Moines, IA", OPG:"Omaha, NE",
      LRC:"Little Rock, AR", MS:"Memphis, TN", TOB:"Tulsa, OK", SLAK:"St. Louis, MO",
      RCK:"Raleigh, NC", RLG:"Richmond, VA", ND:"Norfolk, VA", CP:"Charleston, SC",
      SDT:"San Diego, CA", RSS:"Reno, NV", FS:"Fresno, CA", BOH:"Bakersfield, CA"
    });
    const DPF_HQ_MARKETS = DPF_FOUNDING.map(club => ({id:club.id,city:DPF_HQ_CITY_BY_CODE[club.code],name:club.name,logo:club.logo,conf:club.conf}))
      .sort((a,b) => a.city.localeCompare(b.city));
    const DEFAULT_HQ_CITY = DPF_HQ_CITY_BY_CODE.LRC;
    const FOUNDING_DPF_TEAMS = LEGACY_DPF_TEAMS.map((old, index) => {
      const conference = old.conf === "National" ? "Heritage" : "Legacy";
      const slot = LEGACY_DPF_TEAMS.slice(0,index).filter(t => t.conf === old.conf && t.div === old.div).length;
      const club = DPF_FOUNDING.filter(t => t.conf === conference && t.div === old.div)[slot];
      return { ...old, id: club.id, code: club.code, name: club.name, conf: club.conf, div: club.div, logo: club.logo, balanceCode: old.code, coach: club.code === "LRC" ? "Bryce Masters" : "" };
    });
    function getDpfTeams() {
      return state.leagueRoster === "founding" ? FOUNDING_DPF_TEAMS : LEGACY_DPF_TEAMS;
    }
    function teamBalanceKey(team) { return team.balanceCode || team.code; }
    function getFranchiseStakeOffers() {
      return [
        { code: "DAL", pct: 3, cost: 65000, div: 4200 },
        { code: "KC", pct: 2, cost: 55000, div: 3600 },
        { code: "SF", pct: 4, cost: 72000, div: 4800 }
      ].map(offer => ({...offer, code: getDpfTeams().find(t => teamBalanceKey(t) === offer.code).code}));
    }

    // Shared Sides of Sunday 8.4.52.4 college identity; Agent economy retains its previous balance.
    const COLLEGES = [
      {"id": "col-ozark-state", "name": "Ozark State", "mascot": "Timberwolves", "conf": "Southern Premier", "code": "OS", "primary": "#173d32", "secondary": "#e8b94f", "logo": "./college-art/ozark-state.svg", "sourcePrestige": 83.8, "nilPool": 18.2, "prestige": 95, "dev": 92, "pitch": "Balanced spread"},
      {"id": "col-red-valley", "name": "Red Valley", "mascot": "Falcons", "conf": "Southern Premier", "code": "RV", "primary": "#842b37", "secondary": "#eee0cc", "logo": "./college-art/red-valley.svg", "sourcePrestige": 79.0, "nilPool": 16.0, "prestige": 91, "dev": 89, "pitch": "Aggressive vertical"},
      {"id": "col-magnolia-state", "name": "Magnolia State", "mascot": "Copperbacks", "conf": "Southern Premier", "code": "MS", "primary": "#636925", "secondary": "#88eb78", "logo": "./college-art/magnolia-state.svg", "sourcePrestige": 74.2, "nilPool": 13.6, "prestige": 90, "dev": 91, "pitch": "Balanced spread"},
      {"id": "col-bayou-a-m", "name": "Bayou A&M", "mascot": "Bears", "conf": "Southern Premier", "code": "BA", "primary": "#5d2d21", "secondary": "#94ebe8", "logo": "./college-art/bayou-a-m.svg", "sourcePrestige": 83.8, "nilPool": 16.8, "prestige": 96, "dev": 96, "pitch": "Option and power run"},
      {"id": "col-north-ridge", "name": "North Ridge", "mascot": "Storm", "conf": "National Athletic", "code": "NR", "primary": "#343864", "secondary": "#a9c9f4", "logo": "./college-art/north-ridge.svg", "sourcePrestige": 88.6, "nilPool": 16.5, "prestige": 97, "dev": 96, "pitch": "Tempo spread"},
      {"id": "col-lakeshore-tech", "name": "Lakeshore Tech", "mascot": "Mariners", "conf": "National Athletic", "code": "LT", "primary": "#173f69", "secondary": "#b6dce8", "logo": "./college-art/lakeshore-tech.svg", "sourcePrestige": 86.2, "nilPool": 17.4, "prestige": 96, "dev": 95, "pitch": "Ball control"},
      {"id": "col-capital-state", "name": "Capital State", "mascot": "Titans", "conf": "National Athletic", "code": "CS", "primary": "#521d40", "secondary": "#ebddb0", "logo": "./college-art/capital-state.svg", "sourcePrestige": 79.0, "nilPool": 14.2, "prestige": 92, "dev": 90, "pitch": "Defense and field position"},
      {"id": "col-penn-valley", "name": "Penn Valley", "mascot": "Wildcats", "conf": "National Athletic", "code": "PV", "primary": "#185a5d", "secondary": "#eb94de", "logo": "./college-art/penn-valley.svg", "sourcePrestige": 72.6, "nilPool": 12.9, "prestige": 89, "dev": 89, "pitch": "Multiple offense"},
      {"id": "col-great-northern", "name": "Great Northern", "mascot": "Bulls", "conf": "Great Lakes Athletic", "code": "GN", "primary": "#695a2e", "secondary": "#78b0eb", "logo": "./college-art/great-northern.svg", "sourcePrestige": 80.6, "nilPool": 15.1, "prestige": 93, "dev": 92, "pitch": "Air raid"},
      {"id": "col-metro-state", "name": "Metro State", "mascot": "Owls", "conf": "Great Lakes Athletic", "code": "MET", "primary": "#4b2974", "secondary": "#6deb5b", "logo": "./college-art/metro-state.svg", "sourcePrestige": 74.2, "nilPool": 13.5, "prestige": 89, "dev": 88, "pitch": "Balanced spread"},
      {"id": "col-union-tech", "name": "Union Tech", "mascot": "Spartans", "conf": "Great Lakes Athletic", "code": "UT", "primary": "#15521f", "secondary": "#b0ebe7", "logo": "./college-art/union-tech.svg", "sourcePrestige": 82.2, "nilPool": 14.8, "prestige": 94, "dev": 93, "pitch": "Aggressive vertical"},
      {"id": "col-lake-michigan-state", "name": "Lake Michigan State", "mascot": "Lions", "conf": "Great Lakes Athletic", "code": "LMS", "primary": "#5d2930", "secondary": "#cfeb94", "logo": "./college-art/lake-michigan-state.svg", "sourcePrestige": 75.8, "nilPool": 14.6, "prestige": 90, "dev": 88, "pitch": "Ball control"},
      {"id": "col-chesapeake-state", "name": "Chesapeake State", "mascot": "Broncos", "conf": "Atlantic Collegiate", "code": "CHE", "primary": "#254169", "secondary": "#eb789c", "logo": "./college-art/chesapeake-state.svg", "sourcePrestige": 70.8, "nilPool": 12.5, "prestige": 87, "dev": 88, "pitch": "Tempo spread"},
      {"id": "col-carolina-valley", "name": "Carolina Valley", "mascot": "Hurricanes", "conf": "Atlantic Collegiate", "code": "CV", "primary": "#5b741e", "secondary": "#625beb", "logo": "./college-art/carolina-valley.svg", "sourcePrestige": 78.8, "nilPool": 14.4, "prestige": 91, "dev": 90, "pitch": "Pro-style play action"},
      {"id": "col-blue-ridge-state", "name": "Blue Ridge State", "mascot": "Panthers", "conf": "Atlantic Collegiate", "code": "BRS", "primary": "#512452", "secondary": "#b0ebc8", "logo": "./college-art/blue-ridge-state.svg", "sourcePrestige": 72.4, "nilPool": 14.9, "prestige": 88, "dev": 87, "pitch": "Creative RPO spread"},
      {"id": "col-piedmont-tech", "name": "Piedmont Tech", "mascot": "Raptors", "conf": "Atlantic Collegiate", "code": "PIE", "primary": "#215d4b", "secondary": "#94c0eb", "logo": "./college-art/piedmont-tech.svg", "sourcePrestige": 80.4, "nilPool": 15.9, "prestige": 92, "dev": 90, "pitch": "Defense and field position"}
    ];
    const LEGACY_COLLEGE_NAMES = Object.freeze({"Texas Longhorns": "Ozark State", "USC Trojans": "Red Valley", "Penn State Nittany Lions": "Magnolia State", "Georgia Bulldogs": "Bayou A&M", "Alabama Crimson": "North Ridge", "Ohio State Buckeyes": "Lakeshore Tech", "Notre Dame Irish": "Capital State", "Clemson Tigers": "Penn Valley", "LSU Tigers": "Great Northern", "Florida State Seminoles": "Metro State", "Michigan Wolverines": "Union Tech", "Tennessee Volunteers": "Lake Michigan State", "Washington Huskies": "Chesapeake State", "Oklahoma Sooners": "Carolina Valley", "Miami Hurricanes": "Blue Ridge State", "Oregon Ducks": "Piedmont Tech"});
    const LEGACY_COLLEGE_IDS = Object.freeze({"col-tex": "col-ozark-state", "col-usc": "col-red-valley", "col-psu": "col-magnolia-state", "col-uga": "col-bayou-a-m", "col-ala": "col-north-ridge", "col-osu": "col-lakeshore-tech", "col-nd": "col-capital-state", "col-clem": "col-penn-valley", "col-lsu": "col-great-northern", "col-fsu": "col-metro-state", "col-mich": "col-union-tech", "col-tenn": "col-lake-michigan-state", "col-wash": "col-chesapeake-state", "col-ou": "col-carolina-valley", "col-mia": "col-blue-ridge-state", "col-ore": "col-piedmont-tech"});
    function collegeLogo(col, size = 40) {
      return col && col.logo ? `<img src="${col.logo}" alt="${escapeHtml(col.name)} logo" style="width:${size}px;height:${size}px;object-fit:contain;flex:none;">` : "";
    }
    function collegeForName(name) { return COLLEGES.find(col => col.name === name); }


    const SPONSORS = [
      { id: "sp-gridiron", name: "Gridiron Hydration", tier: "Local", payout: 22000, minGrade: 74, exclusivity: "Beverage", desc: "Regional retail appearances & training camp social series" },
      { id: "sp-vanguard", name: "Vanguard Recovery Lab", tier: "Regional", payout: 44000, minGrade: 82, exclusivity: "Wellness", desc: "Cryotherapy & sports science ambassador program" },
      { id: "sp-apex", name: "Apex Cleats & Turf", tier: "National", payout: 78000, minGrade: 88, exclusivity: "Footwear", desc: "Signature cleat colorway & national broadcast spot" },
      { id: "sp-titan", name: "Titan Motors", tier: "National", payout: 115000, minGrade: 87, exclusivity: "Automotive", desc: "Dealership network campaign & Sunday pregame feature" },
      { id: "sp-sovereign", name: "Sovereign Timepieces", tier: "Signature", payout: 185000, minGrade: 92, exclusivity: "Luxury", desc: "Draft night suite ambassador & global print campaign" }
    ];

    const STAFF_ROLES = [
      { key: "scout", title: "Lead Talent Scout", salary: 6200, desc: "Uncovers hidden prospect attributes and supports scouting coverage." },
      { key: "contracts", title: "Senior Contract Counsel", salary: 8000, desc: "Increases team contract leverage and unlocks higher guaranteed money." },
      { key: "marketing", title: "Brand & NIL Director", salary: 6800, desc: "Boosts sponsorship payouts by +15% and automates client brand appearances." },
      { key: "dev", title: "Player Development Coach", salary: 6000, desc: "Accelerates client ability growth during offseason & combine prep." }
    ];

    const INITIAL_PROSPECTS = [
      {
        id: "p-wesley",
        name: "Wesley Lane",
        pos: "DB",
        stage: "Draft prospect",
        age: 22,
        grade: 95,
        potential: 97,
        scouted: true,
        competition: "Strong competition",
        priority: "Early first-round lock & immediate signature endorsement visibility",
        askFee: 2.25,
        signed: false,
        trust: 58,
        morale: 86,
        team: "Draft Eligible",
        salary: 0,
        guaranteed: 0,
        contractYears: 0,
        sponsors: [],
        stats: "5 INTs · 14 PD · 4.38 40-yd"
      },
      {
        id: "p-elijah",
        name: "Elijah Warren",
        pos: "QB",
        stage: "High school",
        age: 18,
        grade: 88,
        potential: 96,
        scouted: true,
        competition: "Moderate competition",
        priority: "5-star pocket passer looking for a premier Southern Premier/National Athletic NIL roadmap",
        askFee: 3.0,
        signed: false,
        trust: 62,
        morale: 88,
        team: "Westlake Prep",
        salary: 0,
        guaranteed: 0,
        contractYears: 0,
        sponsors: [],
        stats: "3,840 YDS · 41 TD · 4 INT"
      },
      {
        id: "p-isaiah",
        name: "Isaiah Coleman",
        pos: "WR",
        stage: "College",
        age: 20,
        grade: 85,
        potential: 91,
        scouted: true,
        competition: "Light competition",
        priority: "Explosive slot receiver seeking national NIL deals before junior year",
        askFee: 2.75,
        signed: false,
        trust: 66,
        morale: 84,
        team: "Piedmont Tech",
        salary: 65000,
        guaranteed: 65000,
        contractYears: 1,
        sponsors: [],
        stats: "78 REC · 1,190 YDS · 11 TD"
      },
      {
        id: "p-marcus",
        name: "Marcus Bennett",
        pos: "QB",
        stage: "Pro",
        age: 31,
        grade: 83,
        potential: 83,
        scouted: true,
        competition: "Veteran free agent",
        priority: "Former professional all-star starter seeking a multi-year contender bridge contract",
        askFee: 2.5,
        signed: false,
        trust: 60,
        morale: 78,
        team: "Unrestricted FA",
        salary: 0,
        guaranteed: 0,
        contractYears: 0,
        sponsors: [],
        stats: "11-yr Pro · 29,400 Career YDS"
      },
      {
        id: "p-devon",
        name: "Devon Brooks",
        pos: "EDGE",
        stage: "Draft prospect",
        age: 21,
        grade: 90,
        potential: 94,
        scouted: false,
        competition: "Strong competition",
        priority: "Explosive pass rusher projected top-12 overall in the DPF Draft",
        askFee: 2.5,
        signed: false,
        trust: 55,
        morale: 85,
        team: "Draft Eligible",
        salary: 0,
        guaranteed: 0,
        contractYears: 0,
        sponsors: [],
        stats: "14.5 SACKS · 21 TFL"
      },
      {
        id: "p-caleb",
        name: "Caleb Vance",
        pos: "RB",
        stage: "College",
        age: 21,
        grade: 81,
        potential: 87,
        scouted: false,
        competition: "Open recruitment",
        priority: "Workhorse back maximizing senior NIL value ahead of draft declaration",
        askFee: 3.0,
        signed: false,
        trust: 70,
        morale: 86,
        team: "Ozark State",
        salary: 50000,
        guaranteed: 50000,
        contractYears: 1,
        sponsors: [],
        stats: "1,410 RUSH YDS · 16 TD"
      },
      {
        id: "p-julian",
        name: "Julian Mercer",
        pos: "OT",
        stage: "Pro",
        age: 27,
        grade: 87,
        potential: 89,
        scouted: false,
        competition: "Rival agency interest",
        priority: "Former league-honored left tackle entering prime unrestricted free agency",
        askFee: 2.5,
        signed: false,
        trust: 54,
        morale: 80,
        team: "Unrestricted FA",
        salary: 0,
        guaranteed: 0,
        contractYears: 0,
        sponsors: [],
        stats: "0 Sacks Allowed · 91.4 Pass Block"
      },
      {
        id: "p-malik",
        name: "Malik Thorne",
        pos: "WR",
        stage: "High school",
        age: 17,
        grade: 84,
        potential: 94,
        scouted: false,
        competition: "Open recruitment",
        priority: "4-star track speedster fielding early offers from Southern Premier and National Athletic powers",
        askFee: 3.0,
        signed: false,
        trust: 68,
        morale: 90,
        team: "Mater Dei Prep",
        salary: 0,
        guaranteed: 0,
        contractYears: 0,
        sponsors: [],
        stats: "1,520 REC YDS · 19 TD · 10.4 100m"
      }
    ];

    const SCHEMA_VERSION = 7;
    const HQ_TIERS = {
      1: {
        tier: 1,
        name: "Starter Office",
        maxClients: 3,
        monthlyOverhead: 2800,
        maxContractFee: 1.25,
        scoutDiscount: 0,
        nextUpgradeCost: 110000,
        nextName: "Boutique Firm"
      },
      2: {
        tier: 2,
        name: "Boutique Firm",
        maxClients: 6,
        monthlyOverhead: 5600,
        maxContractFee: 2.0,
        scoutDiscount: 0.20,
        nextUpgradeCost: 310000,
        nextName: "Powerhouse Agency"
      },
      3: {
        tier: 3,
        name: "Powerhouse Agency",
        maxClients: 10,
        monthlyOverhead: 9800,
        maxContractFee: 3.0,
        scoutDiscount: 0.20,
        nextUpgradeCost: 750000,
        nextName: "Global Sports Empire"
      },
      4: {
        tier: 4,
        name: "Global Sports Empire",
        maxClients: 15,
        monthlyOverhead: 16500,
        maxContractFee: 3.0,
        scoutDiscount: 0.30,
        nextUpgradeCost: null,
        nextName: null
      }
    };

    function getHqConfig(tier = (typeof state !== "undefined" && state ? state.facilityTier : 1)) {
      return HQ_TIERS[Math.min(4, Math.max(1, Number(tier) || 1))];
    }

    function getScoutCost() {
      return Math.round(1200 * (1 - getHqConfig().scoutDiscount));
    }

    function getProContractFeePct(client) {
      if (client && typeof client.negotiatedProFee === "number" && client.negotiatedProFee >= 0.5 && client.negotiatedProFee <= 3) return client.negotiatedProFee;
      const hq = getHqConfig();
      const repScaled = 1.5 + Math.max(0, (state.reputation || 14) - 14) * 0.022;
      return Math.min(hq.maxContractFee, Math.max(1.0, Number(repScaled.toFixed(2))));
    }

    function getMarketingFeePct(client) {
      if (client && typeof client.negotiatedMarketingFee === "number" && client.negotiatedMarketingFee >= 5 && client.negotiatedMarketingFee <= 15) return client.negotiatedMarketingFee;
      let pct = 12;
      if (state.origin === "marketing" || (state.staff && state.staff.includes("marketing"))) pct += 1.5;
      if ((state.facilityTier || 1) >= 2 || (state.reputation || 0) >= 50) pct += 1.5;
      return Math.min(15, Math.max(12, Number(pct.toFixed(1))));
    }

    function getProspectMinReputation(p) {
      if (!p) return 0;
      if (p.grade >= 92) return 35;
      if (p.grade >= 88 && (p.pipelineType === "Draft Class" || p.stage === "Pro")) return 22;
      return 0;
    }

    function splitProContractCommission(client, totalCommission) {
      const total = Math.max(0, Math.round(totalCommission || 0));
      const upfront = Math.round(total * 0.40);
      const deferred = Math.max(0, total - upfront);
      if (client && deferred > 0) {
        client.installmentPool = (client.installmentPool || 0) + deferred;
        client.installmentWeeksLeft = 17;
      }
      return { total, upfront, deferred };
    }

    const PROSPECT_TRAITS = [
      "Clutch Performer",
      "Media Magnet",
      "Locker Room Leader",
      "Film Junkie",
      "Combine Freak",
      "High-Maintenance"
    ];

    function ensureProspectPipelineFields(p, idx = 0) {
      let pipelineType = p.pipelineType;
      if (p.stage === "Pro") {
        pipelineType = "Pro FA";
      } else if (!pipelineType || !["Draft Class", "Transfer Portal", "College", "Pro FA"].includes(pipelineType)) {
        if (p.stage === "Draft prospect") pipelineType = "Draft Class";
        else if (p.stage === "High school") pipelineType = "College";
        else pipelineType = (idx % 2 === 0 || (p.age && p.age >= 21)) ? "Transfer Portal" : "College";
      }

      const projRound = p.projRound || (p.grade >= 88 ? "Rd 1" : (p.grade >= 83 ? "Rd 2" : "Rd 3"));
      const combineStatus = p.combineStatus || (p.scouted ? "Combine Verified" : ((idx % 2 === 0) ? "Combine Invite" : "Pro Day Pending"));
      const eligibility = p.eligibility || (p.stage === "Pro" ? "Unrestricted FA" : (p.age >= 21 ? "1 Yr Left" : "2 Yrs Left"));
      const portalPriorities = ["Starting Snaps", "NIL / Rev-Share", "Contender Exposure"];
      const portalPriority = p.portalPriority || portalPriorities[idx % portalPriorities.length];
      const classYear = p.classYear || (p.age <= 18 ? "FR" : (p.age <= 20 ? "SO" : "JR"));
      const upsideCeiling = p.upsideCeiling || (p.potential >= 92 ? "High" : (p.potential >= 86 ? "Starter" : "Depth"));
      const motivation = p.motivation || (
        pipelineType === "Draft Class"
          ? "Combine & Draft Stock"
          : (pipelineType === "Transfer Portal" ? portalPriority : "Development & Pro Path")
      );
      const stipend = typeof p.stipend === "number" ? p.stipend : (pipelineType === "College" ? (p.grade >= 86 ? 1000 : 500) : 0);

      return Object.assign({
        signingBonus: 0,
        incentives: 0,
        sponsors: [],
        trait: PROSPECT_TRAITS[idx % PROSPECT_TRAITS.length],
        rivalDaysLeft: 26 + ((idx * 7) % 24),
        pitchCooldownUntil: 0,
        teamCooldowns: {},
        installmentPool: 0,
        installmentWeeksLeft: 0,
        holdoutActive: false,
        holdoutCooldownUntil: 0
      }, p, {
        pipelineType,
        projRound,
        combineStatus,
        eligibility,
        portalPriority,
        classYear,
        upsideCeiling,
        motivation,
        stipend,
        installmentPool: typeof p.installmentPool === "number" ? p.installmentPool : 0,
        installmentWeeksLeft: typeof p.installmentWeeksLeft === "number" ? p.installmentWeeksLeft : 0
      });
    }

    function getEstGradeRange(p) {
      let hash = 0;
      const str = String(p.id || p.name || "");
      for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) % 997;
      const lowPad = 3 + (hash % 4);
      const highPad = 3 + ((hash >> 2) % 4);
      return {
        min: Math.max(68, p.grade - lowPad),
        max: Math.min(99, p.grade + highPad)
      };
    }

    function getDayNumber(year, monthIdx, day) {
      let total = (year - 1) * 365 + day;
      for (let i = 0; i < monthIdx; i++) total += DAYS_IN_MONTH[i];
      return total;
    }

    function getCurrentDayNumber() {
      return getDayNumber(state.year, state.monthIdx, state.day);
    }

    // Reputation is a living measure of recent agency performance, not a permanent XP bar.
    function adjustAgencyReputation(delta) {
      const current = Math.max(1, Math.min(100, Number(state.reputation) || 1));
      const change = Number(delta) || 0;
      if (change <= 0) { state.reputation = Math.max(1, current + change); return; }
      // Established agencies must keep delivering results to maintain elite standing.
      const multiplier = current >= 85 ? 0.20 : current >= 70 ? 0.35 : current >= 50 ? 0.65 : 1;
      state.reputation = Math.min(100, Math.round((current + change * multiplier) * 10) / 10);
    }
    function applyAnnualReputationReview() {
      // An annual soft reset prevents passive reputation accumulation without erasing achievements.
      adjustAgencyReputation(-Math.max(3, Math.round((state.reputation - 15) * 0.12)));
    }

    function defaultState() {
      const prospects = JSON.parse(JSON.stringify(INITIAL_PROSPECTS)).map((p, idx) => {
        const rec = ensureProspectPipelineFields(p, idx);
        rec.weeklyLog = Array.isArray(rec.weeklyLog) ? rec.weeklyLog : [];
        rec.suspendedWeeks = Number(rec.suspendedWeeks) || 0;
        if (idx < 3) {
          rec.signed = true;
          rec.trust = Math.max(76, Number(rec.trust) || 78);
          rec.agentFee = rec.agentFee || 2.0;
        }
        return rec;
      });

      return {
        schemaVersion: SCHEMA_VERSION,
        leagueRoster: "founding",
        started: false,
        onboardingDismissed: false,
        theme: "obsidian",
        agencyName: "OP SPORTS",
        hqCity: DEFAULT_HQ_CITY,
        origin: "scouting",
        year: 1,
        monthIdx: 0,
        day: 15,
        capital: 50000,
        reputation: 14,
        rosterCap: 3,
        facilityTier: 1,
        baseOverhead: 2800,
        staff: [],
        autoCheckIn: false,
        activeTab: "HQ",
        clientSubTab: "Directory",
        marketSubTab: "Athletes",
        marketStageFilter: "All",
        marketPosFilter: "All",
        marketQuickFilter: "All",
        marketSortBy: "grade",
        prospects,
        formerClients: [],
        pendingEvent: null,
        completedEvents: {},
        careerStats: { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 },
        transactions: [
          { date: "Y1 · Jan 15", label: "Founder seed capital", amount: 50000 }
        ],
        inbox: [
          {
            id: "msg-welcome",
            unread: true,
            from: "DPF League Office",
            date: "Year 1 · Jan 15",
            title: "Inaugural Offseason Window Open",
            body: "History Starts Here. Your agent license is active across high school, college NIL, and all 32 founding DPF franchises. The inaugural Draft is Apr 24."
          }
        ],
        news: [
          "DPF Scouting Combine invites 320 draft-eligible prospects to Indianapolis.",
          "DB Wesley Lane (95 Grade) headlines early Top-10 mock drafts.",
          "Veteran OT Julian Mercer set to test unrestricted free agency on March 10.",
          "Southern Premier & National Athletic collectives expand quarterback NIL budgets ahead of spring camp."
        ],
        rivalAgencies: [
          { id: "riv-apex", name: "Apex Sports Group", city: "New York, NY", rep: 62, volume: 18500000, deals: 4, poaches: 1, style: "Aggressive Recruiter" },
          { id: "riv-crown", name: "Crown & Gridiron Mgmt", city: "Atlanta, GA", rep: 54, volume: 14200000, deals: 3, poaches: 0, style: "Draft & NIL Specialists" },
          { id: "riv-harbor", name: "Harborview Athletics", city: "Chicago, IL", rep: 41, volume: 9600000, deals: 2, poaches: 0, style: "Veteran Contract Desk" },
          { id: "riv-westcoast", name: "Pacific Syndicate", city: "Los Angeles, CA", rep: 32, volume: 6800000, deals: 2, poaches: 0, style: "Brand & Media Push" },
          { id: "riv-ironclad", name: "Ironclad Talent", city: "Pittsburgh, PA", rep: 21, volume: 3400000, deals: 1, poaches: 0, style: "Regional Scouts" }
        ],
        seasonAwards: [],
        hallOfFame: [],
        retiredClients: [],
        championshipHistory: [],
        ownedStakes: [],
        sundayHistory: []
      };
    }

    let saveWarning = "";
    let negDraft = null;

    // Imported careers are untrusted input. Validate the entire JSON tree, not just top-level fields.
    const MAX_CAREER_JSON_BYTES = 4 * 1024 * 1024;
    const MAX_CAREER_DEPTH = 28;
    const MAX_CAREER_NODES = 140000;
    const MAX_CAREER_TEXT = 12000;
    const FORBIDDEN_SAVE_KEYS = new Set(["__proto__", "prototype", "constructor"]);
    // Initialize after import validation constants exist, otherwise boot cannot read an existing save.
    let state = loadState();
    function inspectCareerData(root) {
      let nodes = 0;
      const stack = [{ value: root, depth: 0 }];
      const visited = new WeakSet();
      while (stack.length) {
        const { value, depth } = stack.pop();
        if (++nodes > MAX_CAREER_NODES || depth > MAX_CAREER_DEPTH) throw new Error("Save exceeds complexity limits.");
        if (typeof value === "string") {
          if (value.length > MAX_CAREER_TEXT) throw new Error("Save contains oversized text.");
          // HTML markup is never required in career data; prevent it from reaching HTML templates.
          if (/[<>]/.test(value) || /["\x27]\s+(?:on[a-z]+|style|src|href|srcdoc)\s*=/i.test(value) || /(?:javascript\s*:|data\s*:\s*text\/html|\bon[a-z]+\s*=|\bsrcdoc\s*=)/i.test(value)) {
            throw new Error("Save contains unsafe markup or script content.");
          }
          continue;
        }
        if (value === null || typeof value === "boolean") continue;
        if (typeof value === "number") {
          if (!Number.isFinite(value)) throw new Error("Save contains invalid numbers.");
          continue;
        }
        if (!value || typeof value !== "object") throw new Error("Save contains an unsupported value.");
        if (visited.has(value)) throw new Error("Save contains a circular reference.");
        visited.add(value);
        if (Array.isArray(value)) {
          if (value.length > 30000) throw new Error("Save contains an oversized list.");
          for (const child of value) stack.push({ value: child, depth: depth + 1 });
        } else {
          const keys = Object.keys(value);
          if (keys.length > 400) throw new Error("Save contains an oversized record.");
          for (const key of keys) {
            if (FORBIDDEN_SAVE_KEYS.has(key)) throw new Error("Save contains a forbidden property.");
            stack.push({ value: value[key], depth: depth + 1 });
          }
        }
      }
    }
    function parseCareerJson(raw) {
      if (typeof raw !== "string" || raw.length > MAX_CAREER_JSON_BYTES) throw new Error("Career file exceeds the 4 MB import limit.");
      const parsed = JSON.parse(raw);
      inspectCareerData(parsed);
      return parsed;
    }
    // Validate before migration. Never replace a working career with malformed input.
    function validateCareerSave(candidate) {
      inspectCareerData(candidate);
      if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) throw new Error("Save must be an object.");
      if (!Array.isArray(candidate.prospects) || !Array.isArray(candidate.staff) || !Array.isArray(candidate.inbox)) throw new Error("Missing career collections.");
      if (!Number.isInteger(candidate.year) || candidate.year < 1 || candidate.year > 10000) throw new Error("Invalid career year.");
      if (!Number.isInteger(candidate.monthIdx) || candidate.monthIdx < 0 || candidate.monthIdx > 11) throw new Error("Invalid career month.");
      if (!Number.isInteger(candidate.day) || candidate.day < 1 || candidate.day > DAYS_IN_MONTH[candidate.monthIdx]) throw new Error("Invalid career day.");
      if (typeof candidate.capital !== "number" || !Number.isFinite(candidate.capital)) throw new Error("Invalid agency balance.");
      if (typeof candidate.started !== "boolean" || typeof candidate.agencyName !== "string") throw new Error("Not an Agent career save.");
      if (Number(candidate.schemaVersion || 0) > SCHEMA_VERSION) throw new Error("Save was created by a newer game version.");
      if (candidate.prospects.length > 20000 || candidate.inbox.length > 100000) throw new Error("Save exceeds supported limits.");
      for (const prospect of candidate.prospects) {
        if (!prospect || typeof prospect !== "object" || Array.isArray(prospect) || typeof prospect.name !== "string") throw new Error("Invalid athlete record.");
        if (prospect.id != null && (typeof prospect.id !== "string" || !/^[\w-]+$/.test(prospect.id))) throw new Error("Invalid athlete identifier.");
      }
      return candidate;
    }

    function migrateCareerSave(parsed) {
      validateCareerSave(parsed);
      const savedVersion = Number(parsed.schemaVersion || 0);
      const migrated = Object.assign(defaultState(), parsed);
      // Pre-registry careers retain their original teams and records; do not silently relocate contracts.
      migrated.leagueRoster = parsed.leagueRoster === "founding" ? "founding" :
        (parsed.leagueRoster === "legacy" || parsed.started ? "legacy" : "founding");
      if (!migrated.completedEvents || typeof migrated.completedEvents !== "object" || Array.isArray(migrated.completedEvents)) migrated.completedEvents = {};
      migrated.careerStats = Object.assign({ contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 }, migrated.careerStats || {});
      if (!Array.isArray(migrated.rivalAgencies) || !migrated.rivalAgencies.length) migrated.rivalAgencies = defaultState().rivalAgencies;
      for (const key of ["seasonAwards", "hallOfFame", "retiredClients", "championshipHistory", "ownedStakes", "sundayHistory", "formerClients", "transactions", "news"]) {
        if (!Array.isArray(migrated[key])) migrated[key] = [];
      }
      if (typeof migrated.pendingEvent === "undefined") migrated.pendingEvent = null;
      if (!["All", "Draft Class", "Transfer Portal", "College", "Pro FA"].includes(migrated.marketStageFilter)) migrated.marketStageFilter = "All";
      if (!migrated.marketPosFilter) migrated.marketPosFilter = "All";
      if (!migrated.marketQuickFilter || migrated.marketQuickFilter === "urgent") migrated.marketQuickFilter = "All";
      if (!["grade", "available"].includes(migrated.marketSortBy)) migrated.marketSortBy = "grade";
      migrated.onboardingDismissed = typeof parsed.onboardingDismissed === "boolean" ? parsed.onboardingDismissed : Boolean(parsed.started);
      migrated.prospects = migrated.prospects.map((p, idx) => {
        const record = ensureProspectPipelineFields(p, idx);
        if (!Array.isArray(record.weeklyLog)) record.weeklyLog = [];
        if (!Number.isFinite(Number(record.suspendedWeeks))) record.suspendedWeeks = 0;
        if (Object.hasOwn(LEGACY_COLLEGE_NAMES, record.team)) record.team = LEGACY_COLLEGE_NAMES[record.team];
        if (record.teamCooldowns && typeof record.teamCooldowns === "object") {
          for (const [oldId, newId] of Object.entries(LEGACY_COLLEGE_IDS)) {
            if (Object.hasOwn(record.teamCooldowns, oldId)) {
              record.teamCooldowns[newId] = Math.max(Number(record.teamCooldowns[newId]) || 0, Number(record.teamCooldowns[oldId]) || 0);
              delete record.teamCooldowns[oldId];
            }
          }
        }
        return record;
      });
      if (savedVersion < 7) {
        const renameCollegeText = value => typeof value === "string" ? Object.entries(LEGACY_COLLEGE_NAMES).reduce((str,[oldName,newName]) => str.split(oldName).join(newName),value) : value;
        for (const record of [...migrated.prospects, ...migrated.formerClients, ...migrated.retiredClients]) {
          if (!record || typeof record !== "object") continue;
          if (Object.hasOwn(LEGACY_COLLEGE_NAMES, record.team)) record.team = LEGACY_COLLEGE_NAMES[record.team];
          if (typeof record.priority === "string") record.priority = record.priority.replace(/SEC\/Big Ten|SEC and Big Ten|SEC & Big Ten/g,"Southern Premier and National Athletic");
        }
        migrated.news = migrated.news.map(renameCollegeText);
        for (const item of [...migrated.inbox, ...migrated.transactions]) {
          if (!item || typeof item !== "object") continue;
          for (const key of ["title","body","from","label"]) if (typeof item[key] === "string") item[key] = renameCollegeText(item[key]);
        }
      }
      migrated.facilityTier = Math.min(3, Math.max(1, Number(migrated.facilityTier || 1)));
      const hqCfg = getHqConfig(migrated.facilityTier);
      migrated.rosterCap = Math.max(hqCfg.maxClients, Number(migrated.rosterCap || hqCfg.maxClients));
      if (savedVersion < 6 || typeof migrated.baseOverhead !== "number") migrated.baseOverhead = hqCfg.monthlyOverhead;
      if (savedVersion < 6) migrated.theme = "obsidian";
      delete migrated.customHomeBg;
      delete migrated.customHqBanner;
      migrated.schemaVersion = SCHEMA_VERSION;
      return migrated;
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        const migrated = migrateCareerSave(parseCareerJson(raw));
        // Keep the original intact until the migrated version is ready.
        if (migrated.schemaVersion !== Number(JSON.parse(raw).schemaVersion || 0)) {
          try { localStorage.setItem(STORAGE_KEY + "_pre_migration_backup", raw); } catch (_) {}
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated)); } catch (_) { saveWarning = "Save migration could not be written. Export your career backup."; }
        }
        return migrated;
      } catch (e) {
        saveWarning = "Saved career could not be loaded. Original data was preserved; export or recover it before starting over.";
        return defaultState();
      }
    }

    function saveState() {
      try {
        delete state.customHomeBg;
        delete state.customHqBanner;
        const serialized = JSON.stringify(state);
        localStorage.setItem(STORAGE_KEY, serialized);
        if (localStorage.getItem(STORAGE_KEY) !== serialized) throw new Error("Save verification failed");
        saveWarning = "";
        return true;
      } catch (e) {
        saveWarning = "SAVE FAILED: Your latest progress may be lost. Check device storage and export a backup.";
        if (typeof document !== "undefined" && document.getElementById("notice-text")) showNotice(saveWarning);
        return false;
      }
    }

    function fmtMoney(num) {
      const sign = num < 0 ? "-" : "";
      const abs = Math.abs(Math.round(num));
      if (abs >= 1000000) {
        return sign + "$" + (abs / 1000000).toFixed(2) + "M";
      }
      return sign + "$" + abs.toLocaleString("en-US");
    }

    function fmtExact(num) {
      const sign = num < 0 ? "-" : "";
      return sign + "$" + Math.abs(Math.round(num)).toLocaleString("en-US");
    }

    function getSeasonPhase() {
      const m = state.monthIdx;
      if (m <= 1) return "Pre-Draft & Combine";
      if (m === 2) return "Free Agency";
      if (m === 3) return "DPF Draft";
      if (m >= 4 && m <= 6) return "Offseason Camp";
      if (m === 7) return "Preseason";
      return "Regular Season";
    }

    function getDateString() {
      return `Year ${state.year} · ${MONTHS[state.monthIdx]} ${state.day}`;
    }

    function getMonthlyOverhead() {
      const staffPayroll = state.staff.reduce((sum, key) => {
        const role = STAFF_ROLES.find(r => r.key === key);
        return sum + (role ? role.salary : 0);
      }, 0);
      return state.baseOverhead + staffPayroll;
    }

    function showNotice(text) {
      const bar = document.getElementById("notice");
      document.getElementById("notice-text").textContent = text;
      bar.classList.remove("hidden");
    }

    document.getElementById("notice-dismiss").addEventListener("click", () => {
      document.getElementById("notice").classList.add("hidden");
    });


    /* ==========================================================================
       RIVAL AGENCIES, AWARDS / HALL OF FAME & FRANCHISE STAKES
       ========================================================================== */
    function tickRivalAgencies() {
      const rivals = state.rivalAgencies || [];
      rivals.forEach((r, idx) => {
        const volBump = Math.round((450000 + ((state.year + idx) % 4) * 350000) * (1 + (state.reputation || 14) / 220));
        r.volume = (r.volume || 0) + volBump;
        if (Math.random() < 0.22) {
          r.deals = (r.deals || 0) + 1;
          r.rep = Math.min(98, (r.rep || 30) + 1);
        }
        // Rival agencies compete for unsigned prospects only. Signed clients cannot be randomly poached.

      });
    }


    /* ==========================================================================
       NEW CAREER INTERACTIVE TUTORIAL
       ========================================================================== */
    function openTutorialDrawer(step = 0) {
      const steps = [
        {
          kicker: "STEP 1 OF 5 · WELCOME",
          title: "Welcome to " + state.agencyName,
          body: "You are a newly licensed agent in Dominion Professional Football (DPF). You start with <strong>" + fmtExact(state.capital) + "</strong> in capital, <strong>" + state.rosterCap + " roster slots</strong>, and a <strong>" + state.reputation + "/100</strong> reputation score. Your goal is to sign players, negotiate contracts and NIL deals, climb the Rival Agencies leaderboard, and build a Powerhouse Agency.",
          tip: "Watch your monthly burn in the Agency tab—office lease and staff payroll are billed on the 1st of every month."
        },
        {
          kicker: "STEP 2 OF 5 · RECRUITING",
          title: "Sign Your First Client in Market",
          body: "Open the <strong>Market</strong> tab to scout four pipelines: <strong>Draft Class</strong>, <strong>Transfer Portal</strong>, <strong>College</strong>, and <strong>Pro FA</strong>. Unscouted prospects show an estimated OVR range—running a private eval ($1,200) reveals their exact grade and trait. Athletes state their representation terms up front.",
          tip: "Balance your commission against the cost of preparation. Athletes may accept, counter, or decline; you only spend cash when they sign."
        },
        {
          kicker: "STEP 3 OF 5 · NEGOTIATIONS",
          title: "Master the Contract & NIL Desk",
          body: "Once a client signs, open <strong>Clients → Negotiations</strong> or tap them to pitch deals. DPF franchises and college collectives have a live <strong>Patience Meter</strong> and walk-away threshold based on their archetype (Contender, Rebuilder, Aggressive Spender), cap space, and positional need.",
          tip: "Pro free agency opens March 10. Pro contract fees pay 40% upfront and 60% across 17 regular-season weeks."
        },
        {
          kicker: "STEP 4 OF 5 · SEASON CALENDAR",
          title: "Play Key League Set-Pieces",
          body: "Use <strong>Next Event</strong> or <strong>+7 Days</strong> on HQ to advance the calendar. You will hit major interactive events: <strong>FA Opening Bell (Mar 10)</strong>, <strong>DPF Draft Night (Apr 24)</strong>, <strong>Training Camp (Jul 20)</strong>, <strong>53-Man Cutdown (Aug 28)</strong>, <strong>Trade Deadline (Nov 3)</strong>, and the <strong>Dominion Crown (Dec 28)</strong>.",
          tip: "During the regular season (Sep–Dec), every 7 days triggers a Sunday Game-Week Pulse with breakouts, sponsor bonuses, and dilemmas."
        },
        {
          kicker: "STEP 5 OF 5 · ENDGAME EMPIRE",
          title: "Rivals, Awards & Minority Ownership",
          body: "Keep client trust healthy to improve negotiations and cooperation; signed clients cannot be randomly poached. Use <strong>Rivals</strong> on HQ to track the leaderboard or pay buyouts to flip top prospects, check <strong>Legacy</strong> for Season Awards and your Hall of Fame, and visit <strong>Agency</strong> to upgrade your HQ and buy minority stakes in DPF franchises for weekly dividends.",
          tip: "You can replay this guide anytime from Settings → New Career Tutorial."
        }
      ];

      const idx = Math.max(0, Math.min(steps.length - 1, Number(step) || 0));
      const s = steps[idx];
      const isLast = idx === steps.length - 1;

      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">${s.kicker}</span>
          <button type="button" class="btn-action sm" onclick="finishTutorial()">Skip</button>
        </div>
        <div style="display:flex;gap:5px;margin:2px 0;">
          ${steps.map((_, i) => `<i style="flex:1;height:3px;border-radius:99px;background:${i <= idx ? "#D4B876" : "rgba(255,255,255,0.12)"};"></i>`).join("")}
        </div>
        <h2 style="margin:2px 0 0;font-family:'Oswald',sans-serif;font-size:24px;color:#F4F6FA;">${s.title}</h2>
        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <p style="margin:0;font-size:13px;color:#CBD3E1;line-height:1.55;">${s.body}</p>
          <div style="padding:9px 11px;border-radius:6px;background:rgba(212,184,118,0.09);border:1px solid rgba(212,184,118,0.28);font-size:11.5px;color:#E2C98A;line-height:1.45;">
            <strong>Pro Tip:</strong> ${s.tip}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:${idx > 0 ? "1fr 1.6fr" : "1fr"};gap:8px;">
          ${idx > 0 ? `<button type="button" class="btn-action" onclick="openTutorialDrawer(${idx - 1})">Back</button>` : ""}
          <button type="button" class="btn-action primary" onclick="${isLast ? "finishTutorial(true)" : `openTutorialDrawer(${idx + 1})`}">
            ${isLast ? "Go to Market &amp; Sign First Client" : "Next Step &rsaquo;"}
          </button>
        </div>
      `);
    }

    function finishTutorial(goToMarket = false) {
      state.tutorialSeen = true;
      saveState();
      closeDrawer();
      if (goToMarket) {
        switchTab('Market');
        showNotice("Scout a prospect and make your first pitch!");
      }
    }

    function openRivalsDrawer() {
      const signedCount = state.prospects.filter(p => p.signed).length;
      const myVol = (state.careerStats && state.careerStats.contractVolume) || 0;
      const myDeals = (state.careerStats && state.careerStats.dealsClosed) || 0;
      const myPoaches = (state.formerClients || []).filter(f => String(f.reason || "").toLowerCase().includes("poach")).length;

      const board = [
        {
          id: "player-agency",
          name: state.agencyName,
          city: state.hqCity,
          rep: state.reputation,
          volume: myVol,
          deals: myDeals,
          poaches: myPoaches,
          style: "Your War Room",
          isPlayer: true
        },
        ...(state.rivalAgencies || [])
      ].sort((a, b) => (b.volume || 0) - (a.volume || 0));

      const availableToPoach = state.prospects.filter(p => !p.signed && p.grade >= 82).slice(0, 4);

      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">LEAGUE AGENCY RANKINGS</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <h2 style="margin:0;font-family:'Oswald',sans-serif;">Rival Agencies Leaderboard</h2>
        <div class="tile-list" style="gap:8px !important;">
          ${board.map((ag, idx) => `
            <div class="card" style="border-color:${ag.isPlayer ? "rgba(212,184,118,0.55)" : "rgba(255,255,255,0.08)"};">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div>
                  <span class="pill">#${idx + 1} &middot; ${ag.isPlayer ? "YOU" : escapeHtml(ag.style)}</span>
                  <strong style="display:block;font-size:15px;margin-top:4px;color:${ag.isPlayer ? "#E2C98A" : "#F2F4F8"};">${escapeHtml(ag.name)}</strong>
                  <small style="color:var(--text-secondary);">${escapeHtml(ag.city)} &middot; ${ag.deals} deals &middot; ${ag.poaches} poaches</small>
                </div>
                <div style="text-align:right;">
                  <strong class="font-mono-num" style="color:#E2C98A;font-size:15px;">${fmtMoney(ag.volume)}</strong>
                  <small class="font-mono-num" style="display:block;color:var(--text-secondary);font-size:10.5px;">${ag.rep} Rep</small>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:8px;">
          <div class="eyebrow">RIVAL TERMINATION BUYOUTS</div>
          <p style="margin:0;font-size:12px;color:var(--text-secondary);">Pay a rival buyout to flip a high-grade prospect onto your board (${signedCount}/${state.rosterCap} roster slots used).</p>
          ${availableToPoach.map(p => {
            const buyout = 6500 + Math.max(0, p.grade - 80) * 900;
            const minRep = getProspectMinReputation(p);
            const repOk = state.reputation >= minRep;
            const canBuy = signedCount < state.rosterCap && state.capital >= buyout && repOk;
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.06);">
                <div>
                  <strong style="font-size:13px;">${escapeHtml(p.name)} (${p.pos} &middot; ${p.grade} OVR)</strong>
                  <small style="display:block;color:var(--text-secondary);">Buyout: ${fmtExact(buyout)}${minRep > 0 ? ` &middot; Min ${minRep} Rep` : ""}</small>
                </div>
                <button type="button" class="btn-action sm primary" ${canBuy ? "" : "disabled"} onclick="poachRivalTarget('${p.id}', ${buyout})">
                  ${repOk ? "Flip Client" : `Needs ${minRep} Rep`}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      `);
    }

    function poachRivalTarget(prospectId, buyout) {
      const p = state.prospects.find(x => x.id === prospectId);
      const signedCount = state.prospects.filter(x => x.signed).length;
      const minRep = getProspectMinReputation(p);
      if (!p || signedCount >= state.rosterCap || state.capital < buyout || state.reputation < minRep) return;
      state.capital -= buyout;
      p.signed = true;
      p.agentFee = p.askFee || 2.5;
      delete p.negotiatedProFee; delete p.negotiatedMarketingFee; delete p.recruitCounter;
      p.trust = 74;
      adjustAgencyReputation(3);
      const topRival = (state.rivalAgencies || [])[0];
      if (topRival) topRival.rep = Math.max(10, (topRival.rep || 20) - 3);
      state.transactions.unshift({
        date: getDateString(),
        label: `Rival buyout: ${p.name}`,
        amount: -buyout
      });
      state.news = [
        `Power Move: ${state.agencyName} bought out ${p.name}'s rival deal (${fmtExact(buyout)}).`,
        ...(state.news || [])
      ].slice(0, 14);
      closeDrawer();
      saveState();
      renderAll();
      showNotice(`Flipped ${p.name} to ${state.agencyName} for ${fmtExact(buyout)}!`);
    }

    function openAwardsDrawer() {
      const awards = state.seasonAwards || [];
      const immortals = state.hallOfFame || [];
      const retired = state.retiredClients || [];
      const crowns = state.championshipHistory || [];
      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">AGENCY LEGACY</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <h2 style="margin:0;font-family:'Oswald',sans-serif;">Awards &amp; Legacy</h2>
        <div class="card"><div class="eyebrow">CAREER DEFINING MOMENTS</div>
          ${(state.milestoneArchive || []).length ? state.milestoneArchive.slice(0,40).map(m => `<div class="legacy-entry"><div class="eyebrow">${escapeHtml(m.kind)} · Year ${Number(m.year)}</div><strong>${escapeHtml(m.title)}</strong><div style="font-size:12px;color:var(--text-secondary);margin-top:4px">${escapeHtml(m.detail)}</div></div>`).join('') : '<p>Draft selections, major deals, honors and retirements will be recorded as they happen.</p>'}
        </div>
        <div class="card"><div class="eyebrow">DOMINION CROWN HISTORY</div>
          ${crowns.length ? crowns.slice(0, 20).map(c => `<div class="line"><strong>Year ${Number(c.year)} · ${escapeHtml(c.champion)}</strong><span>${Number(c.clients)} agency client(s)</span></div>`).join('') : '<p>No championships completed yet. DPF history begins in Year One.</p>'}
        </div>
        <div class="card"><div class="eyebrow">SEASON HONORS</div>
          ${awards.length ? awards.slice(0, 25).map(a => `<div class="line"><div><strong>${escapeHtml(a.award)} · ${escapeHtml(a.player)}</strong><div style="font-size:11px;color:var(--text-secondary)">Year ${Number(a.year)} · ${escapeHtml(a.agency)}</div></div><strong>${Number(a.ovr)} OVR</strong></div>`).join('') : '<p>Individual awards will appear after a completed season.</p>'}
        </div>
        <div class="card"><div class="eyebrow">THE IMMORTALS · ${immortals.length} INDUCTED</div>
          <p style="font-size:12px;color:var(--text-secondary)">Reserved for retired clients with exceptional sustained careers. A championship or high rating alone does not guarantee induction.</p>
          ${immortals.length ? immortals.map(h => `<div class="line"><div><strong>${escapeHtml(h.name)} · ${escapeHtml(h.pos)}</strong><div style="font-size:11px">${escapeHtml(h.note)} · ${escapeHtml(h.yearLabel)}</div></div><strong>${Number(h.peakOvr)} OVR</strong></div>`).join('') : '<p>No inductees yet.</p>'}
        </div>
        <div class="card"><div class="eyebrow">RETIRED CLIENTS · ${retired.length}</div>
          ${retired.length ? retired.slice(0, 30).map(r => `<div class="line"><div><strong>${escapeHtml(r.name)} · ${escapeHtml(r.pos)}</strong><div style="font-size:11px">${Number(r.seasons)} pro seasons · ${Number(r.crowns)} crowns · ${Number(r.honors)} honors</div></div><span>Year ${Number(r.year)}</span></div>`).join('') : '<p>Your clients’ completed careers will be archived here.</p>'}
        </div>
      `);
    }

    function buyFranchiseStake(teamCode, stakePct, cost, weeklyDiv) {
      const team = getDpfTeams().find(t => t.code === teamCode);
      if (!team || state.capital < cost) return;
      state.ownedStakes = state.ownedStakes || [];
      if (state.ownedStakes.some(s => s.code === teamCode)) {
        showNotice(`You already hold a stake in ${team.name}.`);
        return;
      }
      state.capital -= cost;
      adjustAgencyReputation(5);
      state.ownedStakes.push({
        code: team.code,
        name: team.name,
        pct: stakePct,
        cost,
        weeklyDiv
      });
      state.transactions.unshift({
        date: getDateString(),
        label: `Minority stake (${stakePct}%) in ${team.name}`,
        amount: -cost
      });
      state.news = [
        `Ownership Wire: ${state.agencyName} acquires a ${stakePct}% minority stake in ${team.name}!`,
        ...(state.news || [])
      ].slice(0, 14);
      saveState();
      renderAll();
      showNotice(`Acquired ${stakePct}% of ${team.name} (+${fmtExact(weeklyDiv)}/wk dividend & +5 Rep)!`);
    }

    function getNextMilestone() {
      if (state.pendingEvent) return {label: state.pendingEvent.title, date: getDateString(), days: 0};
      const roster = state.prospects || [];
      const signed = roster.filter(p => p.signed);
      const pro = signed.filter(isCampClient);
      const draft = roster.filter(p => p.stage === "Draft prospect");
      const hasWeekly = signed.length > 0 || (state.ownedStakes || []).length > 0;
      const milestones = [
        { m:1, d:15, type:"COMBINE", label:"DPF Scouting Combine", eligible:draft.length > 0 },
        { m:2, d:10, type:"FREE_AGENCY", label:"DPF Free Agency", eligible:signed.some(p => p.stage === "Pro" && (!p.salary || p.team === "Unrestricted FA")) },
        { m:3, d:24, type:"DRAFT", label:"DPF Draft Night", eligible:draft.some(p => p.signed) },
        { m:4, d:5, type:"TRANSFER_PORTAL", label:"College Transfer Portal", eligible:signed.some(isPortalClient) },
        { m:5, d:10, type:"SPONSORSHIP", label:"Brand Partnership Summit", eligible:signed.some(p=>eligibleSponsors(p).length>0) },
        { m:6, d:20, type:"TRAINING_CAMP", label:"DPF Training Camp", eligible:pro.length > 0 },
        { m:7, d:28, type:"CUTDOWN", label:"DPF Roster Cutdown", eligible:pro.length > 0 },
        { m:10,d:3, type:"TRADE_DEADLINE", label:"DPF Trade Deadline", eligible:pro.length > 0 },
        { m:11,d:28, type:"DOMINION_CROWN", label:"Dominion Crown & Awards", eligible:true }
      ];
      let cm = state.monthIdx, cd = state.day, days = 0, weekly = state.sundayPulseDays || 0;
      // Walk the same calendar as advanceDays; passive billing and league news never
      // become calendar stops. The year's rollover remains a market-refresh checkpoint.
      while (cm < 12) {
        days++; cd++;
        if (cd > DAYS_IN_MONTH[cm]) {cd = 1; cm++;}
        if (cm >= 12) break;
        const date = `Year ${state.year} · ${MONTHS[cm]} ${cd}`;
        const event = milestones.find(x => x.m === cm && x.d === cd && x.eligible && !state.completedEvents?.[`${x.type}-${state.year}`]);
        if (event) return {label:event.label,date,days};
        if (cm >= 8) {
          weekly++;
          if (weekly >= 7) {
            weekly = 0;
            if (hasWeekly) return {label:"Game Week · Client Results",date,days};
          }
        } else weekly = 0;
      }
      return {label:"New Career Year · Market Refresh",date:`Year ${state.year + 1} · Jan 1`,days};
    }

    function generateSeasonalNews(phase) {
      const topProspect = state.prospects.find(p => !p.signed) || state.prospects[0];
      const topTeam = getDpfTeams()[(state.year + state.monthIdx * 3) % getDpfTeams().length];
      const altTeam = getDpfTeams()[(state.year * 2 + state.monthIdx * 5 + 7) % getDpfTeams().length];
      const topCol = COLLEGES[(state.year + state.monthIdx) % COLLEGES.length];
      const pName = topProspect ? `${topProspect.pos} ${topProspect.name} (${topProspect.grade} OVR)` : "Top offseason talent";

      const byPhase = {
        "Pre-Draft & Combine": [
          `Year ${state.year} Combine: ${pName} turns heads in Indianapolis positional drills.`,
          `${topTeam.name} ($${topTeam.capSpace.toFixed(1)}M cap) scouting ${topTeam.need} aggressively ahead of spring.`,
          `${topCol.name} NIL collective commits $${topCol.nilPool.toFixed(1)}M for incoming recruiting class.`
        ],
        "Free Agency": [
          `Free Agency Wire: ${topTeam.name} and ${altTeam.name} open bidding for premier ${topTeam.need} talent.`,
          `Market watch: Agencies report rising signing-bonus demands as cap ceilings climb in Year ${state.year}.`,
          `${pName} draws multi-team interest from front offices seeking immediate impact.`
        ],
        "DPF Draft": [
          `Draft War Room: ${topTeam.name} evaluating trade-up scenarios for top-10 ${topTeam.need} prospects.`,
          `${pName} headlines final Year ${state.year} DPF mock boards ahead of Apr 24 selection night.`,
          `Analysts project strong rookie-scale guaranteed packages in this year's first round.`
        ],
        "Offseason Camp": [
          `OTAs & Minicamp: ${topTeam.name} ${topTeam.coach ? "HC " + topTeam.coach : "coaching staff"} praises offseason conditioning and playbook install.`,
          `${topCol.name} opens summer camp with ${topCol.pitch.toLowerCase()}.`,
          `Rising prospect ${pName} logs private film sessions to boost Year ${state.year} stock.`
        ],
        "Preseason": [
          `Preseason Slate: ${topTeam.name} vs. ${altTeam.name} showcases rookie starters and camp battles.`,
          `College Kickoff: ${topCol.name} unveils Year ${state.year} captains and NIL ambassador roster.`,
          `Front offices finalize 53-man depth charts ahead of the DPF regular-season opener.`
        ],
        "Regular Season": [
          `Week ${Math.min(18, Math.max(1, state.monthIdx * 2 - 14))} Power Pulse: ${topTeam.name} surges behind disciplined cap management.`,
          `National spotlight: ${topCol.name} dominates prime-time broadcasts as draft scouts pack the press box.`,
          `Midseason contract talks heat up for breakout performers eyeing Year ${state.year + 1} extensions.`
        ]
      };

      const pool = byPhase[phase] || byPhase["Regular Season"];
      return pool.slice(0, 2);
    }

    const GRADE_POINTS = Object.freeze({ "A+": 12, "A": 11, "A-": 10, "B+": 9, "B": 8, "B-": 7, "C+": 6, "C": 5, "C-": 4, "D": 2, "F": 0 });
    function pointsToLetterGrade(pts) {
      if (pts >= 11.5) return "A+";
      if (pts >= 10.5) return "A";
      if (pts >= 9.5) return "A-";
      if (pts >= 8.5) return "B+";
      if (pts >= 7.5) return "B";
      if (pts >= 6.5) return "B-";
      if (pts >= 5.5) return "C+";
      if (pts >= 4.5) return "C";
      if (pts >= 3.2) return "C-";
      if (pts >= 1.5) return "D";
      return "F";
    }
    function getSeasonPerfSummary(c) {
      const log = Array.isArray(c?.weeklyLog) ? c.weeklyLog : [];
      const played = log.filter(e => e && e.grade && Object.prototype.hasOwnProperty.call(GRADE_POINTS, e.grade));
      if (!played.length) return { seasonGrade: "—", avgPoints: null, gamesPlayed: 0, latestStats: "", status: (c?.suspendedWeeks || 0) > 0 ? "Suspended" : "No games logged" };
      const avg = played.reduce((sum, e) => sum + GRADE_POINTS[e.grade], 0) / played.length;
      return {
        seasonGrade: pointsToLetterGrade(avg),
        avgPoints: avg,
        gamesPlayed: played.length,
        latestStats: played[0].stats || "",
        status: (c?.suspendedWeeks || 0) > 0 ? "Suspended" : (log[0]?.status || "Consistent")
      };
    }
    function pickWeeklyOpponent(c, weekNum) {
      const pool = c.stage === "Pro" ? getDpfTeams() : COLLEGES;
      if (!pool || !pool.length) return "League Rival";
      const seed = (Number(weekNum) || 1) * 7 + (state.year || 1) * 3 + String(c.id || "").length;
      for (let offset = 0; offset < pool.length; offset++) {
        const opp = pool[(seed + offset) % pool.length];
        if (opp && opp.name && opp.name !== c.team) return opp.code || opp.name;
      }
      return pool[0].code || pool[0].name;
    }
    function recordClientWeeklyLog(c, entry) {
      if (!c) return;
      c.weeklyLog = Array.isArray(c.weeklyLog) ? c.weeklyLog : [];
      c.weeklyLog.unshift({
        year: state.year,
        week: entry.week,
        opponent: entry.opponent || "OPP",
        stats: entry.stats || "—",
        grade: entry.grade || "—",
        trend: entry.trend || "—",
        status: entry.status || "Consistent"
      });
      if (c.weeklyLog.length > 8) c.weeklyLog.length = 8;
    }

    function runSundayGameWeekPulse() {
      const signed = state.prospects.filter(p => p.signed);
      if (!signed.length) return null;

      const weekNum = Math.min(18, Math.max(1, (state.monthIdx - 8) * 4 + Math.ceil(state.day / 7)));
      const lines = [];
      let totalSponsorBonus = 0;
      let totalInstallmentPayout = 0;

      signed.forEach(c => {
        if ((c.suspendedWeeks || 0) > 0) return;
        if ((c.installmentPool || 0) > 0 && (c.installmentWeeksLeft || 0) > 0) {
          const payout = c.installmentWeeksLeft <= 1
            ? Math.round(c.installmentPool)
            : Math.round(c.installmentPool / c.installmentWeeksLeft);
          c.installmentPool = Math.max(0, Math.round(c.installmentPool - payout));
          c.installmentWeeksLeft = Math.max(0, c.installmentWeeksLeft - 1);
          totalInstallmentPayout += payout;
        }
      });

      if (totalInstallmentPayout > 0) {
        state.capital += totalInstallmentPayout;
        state.transactions.unshift({
          date: getDateString(),
          label: `Week ${weekNum} DPF contract installments`,
          amount: totalInstallmentPayout
        });
        lines.push(`Game-week contract installments deposited: +${fmtExact(totalInstallmentPayout)}.`);
      }

      const buildWeeklyStat = (pos, tier) => {
        if (pos === "QB") {
          if (tier === "A") return `${285 + Math.floor(Math.random()*95)} YDS · 3 TD · 0 INT`;
          if (tier === "B") return `${215 + Math.floor(Math.random()*65)} YDS · 1 TD · 1 INT`;
          return `${148 + Math.floor(Math.random()*55)} YDS · 0 TD · 2 INT`;
        }
        if (pos === "WR" || pos === "TE") {
          if (tier === "A") return `${7 + Math.floor(Math.random()*4)} REC · ${104 + Math.floor(Math.random()*52)} YDS · 1 TD`;
          if (tier === "B") return `${4 + Math.floor(Math.random()*3)} REC · ${54 + Math.floor(Math.random()*32)} YDS`;
          return `2 REC · 19 YDS · 1 Drop`;
        }
        if (pos === "RB") {
          if (tier === "A") return `${108 + Math.floor(Math.random()*48)} YDS · 2 TD`;
          if (tier === "B") return `${64 + Math.floor(Math.random()*28)} YDS · 0 TD`;
          return `32 YDS · 1 Fumble`;
        }
        if (pos === "EDGE" || pos === "LB") {
          if (tier === "A") return `2.0 SACKS · 6 TKL · 2 TFL`;
          if (tier === "B") return `4 TKL · 1 QBH`;
          return `1 TKL · 2 Missed TKL`;
        }
        if (pos === "DB") {
          if (tier === "A") return `1 INT · 3 PD · 5 TKL`;
          if (tier === "B") return `4 TKL · 1 PD`;
          return `2 TKL · 68 YDS Allowed`;
        }
        return tier === "A" ? `0 Sacks Allowed · 91 PBK` : (tier === "B" ? `1 Pressure · 74 PBK` : `2 Sacks Allowed · 51 PBK`);
      };

      // Career simulation v2: performance reflects talent, current form and chosen strategy.
      // Weekly performances build development XP; a single good game cannot award an OVR point.
      const weekEntries = [];
      signed.forEach((c, idx) => {
        const opp = pickWeeklyOpponent(c, weekNum);
        if ((c.suspendedWeeks || 0) > 0) {
          c.suspendedWeeks = Math.max(0, Number(c.suspendedWeeks) - 1);
          recordClientWeeklyLog(c, { week: weekNum, opponent: opp, stats: "Suspended (0 snaps)", grade: "—", trend: "—", status: "Suspended" });
          weekEntries.push({ id: c.id, name: c.name, pos: c.pos, grade: "—", stats: "Suspended (0 snaps)", note: `${c.suspendedWeeks} wk${c.suspendedWeeks === 1 ? "" : "s"} left` });
          lines.push(`[SUSP] ${c.name} (${c.pos}) vs ${opp} — Suspended (${c.suspendedWeeks} wk${c.suspendedWeeks === 1 ? "" : "s"} left)`);
          return;
        }
        const prevAvg = getSeasonPerfSummary(c).avgPoints;
        const calcTrend = (g) => {
          if (prevAvg === null || !Object.prototype.hasOwnProperty.call(GRADE_POINTS, g)) return "—";
          const diff = GRADE_POINTS[g] - prevAvg;
          return diff >= 1.0 ? "▲" : (diff <= -1.0 ? "▼" : "—");
        };
        const overall = Math.max(35, Math.min(99, Number(c.grade) || 65));
        const ceiling = Math.max(overall, Math.min(99, Number(c.potential) || overall));
        const form = Math.max(-12, Math.min(12, Number(c.careerForm) || 0));
        const plan = c.careerPlan || '';
        const preparation = Math.max(0, Math.min(8, Number(c.careerPrepBonus) || 0));
        const planBoost = plan === 'development' ? 3 : plan === 'draft' ? 2 : 0;
        // Rookie opportunity is earned. Depth roles affect early production;
        // existing career plans and ratings still drive results.
        const rookie = c.stage === 'Pro' && Number(c.rookieDraftYear) === Number(state.year);
        const rookieRole = rookie ? (overall >= 85 ? 'Starter' : overall >= 76 ? 'Rotation' : 'Developmental') : null;
        const rookiePenalty = rookieRole === 'Developmental' ? 8 : rookieRole === 'Rotation' ? 3 : 0;
        // Elite performances remain possible, but ratings above 85 provide diminishing returns.
        const talentScore = Math.min(overall, 85) * 0.60 + Math.max(0, overall - 85) * 0.30;
        const sponsorLoad=c.sponsorCampaignYear===state.year&&Number(c.sponsorCampaignWeeks)>0?3:0;
        if(sponsorLoad)c.sponsorCampaignWeeks--;
        const portalRoleBoost=c.stage==="College"&&c.portalDevelopmentYear===state.year?Math.max(-2,Math.min(2,Number(c.portalRoleModifier)||0)):0;
        const performanceScore = talentScore + 19 + form * 0.65 + preparation * 0.5 + planBoost + portalRoleBoost - rookiePenalty - sponsorLoad + (Math.random() - 0.5) * 35;
        const excellent = performanceScore >= 72;
        const solid = performanceScore >= 55;
        c.careerForm = Math.max(-12, Math.min(12, form * 0.65 + (excellent ? 2.5 : solid ? 0 : -2.5)));
        c.careerDevelopmentXP = Math.max(0, Number(c.careerDevelopmentXP) || 0);
        const gain = excellent ? (plan === 'development' ? 23 : 15) : solid ? (plan === 'development' ? 12 : 7) : 2;
        c.careerDevelopmentXP += gain + (c.stage==="College"&&c.portalDevelopmentYear===state.year?Math.max(0,Math.min(3,Number(c.portalDevelopmentBonus)||0)):0);
        // Progression slows materially for established stars; potential is still a hard ceiling.
        const threshold = 110 + Math.max(0, overall - 65) * 3 + Math.max(0, overall - 82) * 16;
        let developed = false;
        if (c.careerDevelopmentXP >= threshold && overall < ceiling) {
          c.grade = Math.min(ceiling, overall + 1);
          c.careerDevelopmentXP -= threshold;
          developed = true;
        }
        const growthNote = developed ? ' · +1 OVR (sustained development)' : '';
        if (rookie) {
          c.rookieGamesPlayed = (Number(c.rookieGamesPlayed) || 0) + 1;
          if (excellent) c.rookieStrongGames = (Number(c.rookieStrongGames) || 0) + 1;
          if (!solid) c.rookieStruggles = (Number(c.rookieStruggles) || 0) + 1;
          const games = c.rookieGamesPlayed;
          const strong = c.rookieStrongGames;
          const struggles = c.rookieStruggles;
          c.rookieStatus = games < 3 ? `${rookieRole} · earning first impressions` :
            strong >= 4 && strong > struggles * 2 ? 'Breakout rookie' :
            struggles >= 4 && struggles > strong ? 'Adjusting to the professional game' :
            `${rookieRole} · developing`;
          c.rookieSeasonGrade = games < 3 ? 'Early evaluation' :
            strong >= 5 ? 'Promising' : struggles >= 5 ? 'Under pressure' : 'Developing';
          c.rookieStory = Array.isArray(c.rookieStory) ? c.rookieStory : [];
          if ([1, 4, 8, 12, 17].includes(games)) {
            const report = `${state.year} W${weekNum}: ${c.rookieStatus} (${strong} strong, ${struggles} difficult games).`;
            c.rookieStory.unshift(report);
            c.rookieStory = c.rookieStory.slice(0, 12);
          }
        }
        if (excellent) {
          c.trust = Math.min(100, c.trust + 3);
          // Rookie-scale contracts are fixed; a good Sunday cannot raise salary.
          // Salaries only change during negotiated contracts, never after individual games.
          // Sponsor activation fee: at most once per client per season, not every strong week.
          const spBonus = c.sponsors.length > 0 && c.lastSundaySponsorBonusYear !== state.year
            ? Math.min(3000, 800 + c.sponsors.length * 500) : 0;
          if (spBonus > 0) c.lastSundaySponsorBonusYear = state.year;
          if (spBonus > 0) {
            state.capital += spBonus;
            totalSponsorBonus += spBonus;
            state.transactions.unshift({
              date: getDateString(),
              label: `${c.name} Sunday breakout sponsor bonus`,
              amount: spBonus
            });
          }
          // Reputation grows from contracts, awards and agency milestones, not every good game.
          const lGrade = Math.random() < 0.45 ? "A+" : "A";
          const st = buildWeeklyStat(c.pos, "A");
          c.hotStreak = (c.hotStreak || 0) + 1;
          c.coldStreak = 0;
          const streakTag = c.hotStreak >= 3 ? " · HOT STREAK" : "";
          if (c.hotStreak === 3 && Array.isArray(c.sponsors) && c.sponsors.length > 0 && c.lastSponsorRenewalYear !== state.year) {
            c.lastSponsorRenewalYear = state.year;
            const brandName = c.sponsors[c.sponsors.length - 1];
            const renewalBonus = Math.min(18000, Math.max(4500, Math.round((Number(c.grade) || 80) * 120)));
            state.inbox.unshift({
              id: `msg-sponsor-renew-${c.id}-${state.year}-${weekNum}`,
              unread: true,
              from: brandName,
              date: getDateString(),
              title: `SPONSOR RENEWAL: ${brandName} Wants to Expand ${c.name}`,
              body: `Riding a 3-week Hot Streak, ${c.name} (${c.pos}) drew major broadcast attention. ${brandName} is offering an immediate renewal bonus or a bigger market campaign.`,
              dilemma: {
                clientId: c.id,
                kind: "sponsor_renewal",
                options: [
                  { label: `Lock In Renewal Bonus (+${fmtExact(renewalBonus)} agency fee · +4% Trust)`, trust: 4, rep: 2, capital: renewalBonus, grade: 0, note: `Locked in ${brandName} renewal for ${c.name} (+${fmtExact(renewalBonus)}, +4% Trust, +2 Rep).` },
                  { label: "Hold Out for National Tier ($0 now · +8% Trust · -1 Rep)", trust: 8, rep: -1, capital: 0, grade: 0, note: `Passed on early ${brandName} renewal to build ${c.name}'s national leverage (+8% Trust, -1 Rep).` }
                ]
              }
            });
          }
          c.gameLog = Array.isArray(c.gameLog) ? c.gameLog : [];
          c.gameLog.unshift({ year: state.year, week: weekNum, grade: lGrade, stats: st, note: `${growthNote || 'Strong performance'}${spBonus > 0 ? `, +${fmtExact(spBonus)}` : ""}${streakTag}` });
          if (c.gameLog.length > 24) c.gameLog.length = 24;
          recordClientWeeklyLog(c, { week: weekNum, opponent: opp, stats: st, grade: lGrade, trend: calcTrend(lGrade), status: c.hotStreak >= 2 ? "Hot Streak" : "Consistent" });
          weekEntries.push({ id: c.id, name: c.name, pos: c.pos, grade: lGrade, stats: st, note: `${growthNote || 'Strong performance'}${spBonus > 0 ? `, +${fmtExact(spBonus)}` : ""}${streakTag}` });
          lines.push(`[${lGrade}] ${c.name} (${c.pos}) vs ${opp} — ${st} (${developed ? '+1 OVR from development' : 'strong performance'}${spBonus > 0 ? `, +${fmtExact(spBonus)}` : ""}${streakTag})`);
        } else if (solid) {
          c.trust = Math.min(100, c.trust + 2);
          c.hotStreak = 0;
          c.coldStreak = 0;
          const lGrade = Math.random() < 0.5 ? "B+" : "B";
          const st = buildWeeklyStat(c.pos, "B");
          c.gameLog = Array.isArray(c.gameLog) ? c.gameLog : [];
          c.gameLog.unshift({ year: state.year, week: weekNum, grade: lGrade, stats: st, note: `+2% Trust${growthNote}` });
          if (c.gameLog.length > 24) c.gameLog.length = 24;
          recordClientWeeklyLog(c, { week: weekNum, opponent: opp, stats: st, grade: lGrade, trend: calcTrend(lGrade), status: "Consistent" });
          weekEntries.push({ id: c.id, name: c.name, pos: c.pos, grade: lGrade, stats: st, note: `+2% Trust${growthNote}` });
          lines.push(`[${lGrade}] ${c.name} (${c.pos}) vs ${opp} — ${st} (+2% Trust${growthNote})`);
        } else {
          c.hotStreak = 0;
          c.coldStreak = (c.coldStreak || 0) + 1;
          const lGrade = Math.random() < 0.5 ? "D" : "C-";
          const st = buildWeeklyStat(c.pos, "C");
          const hasPending = state.inbox.some(m => m.dilemma && !m.resolvedChoice);
          let weekStatus = c.coldStreak >= 2 ? "Slump" : "Consistent";
          if (!hasPending) {
            const isInjury = idx % 2 === 0;
            if (isInjury) weekStatus = "Injured";
            const msgId = `msg-pulse-${c.id}-${state.year}-${state.monthIdx}-${state.day}`;
            if (isInjury) {
              state.inbox.unshift({
                id: msgId,
                unread: true,
                from: "Medical & Performance Staff",
                date: getDateString(),
                title: `Sunday Injury Check: ${c.name} (${c.pos})`,
                body: `${c.name} left Sunday's game with a minor ankle tweak. Choose between private recovery or clearing for next week.`,
                dilemma: {
                  clientId: c.id,
                  kind: "injury",
                  options: [
                    { label: "Private Rehab (-$3,500, +8% Trust)", trust: 8, rep: 0, capital: -3500, grade: 0, note: `Funded private rehab for ${c.name} (-$3,500, +8% Trust).` },
                    { label: "Play Through (+3 Rep, -10% Trust)", trust: -10, rep: 3, capital: 0, grade: 0, note: `Cleared ${c.name} to play through soreness (+3 Rep, -10% Trust).` }
                  ]
                }
              });
            } else {
              state.inbox.unshift({
                id: msgId,
                unread: true,
                from: c.name,
                date: getDateString(),
                title: `Sunday Slump: ${c.name} Media Pressure`,
                body: `${c.name} posted ${st} in Week ${weekNum} and is catching local media heat. How should ${state.agencyName} respond?`,
                dilemma: {
                  clientId: c.id,
                  kind: "holdout",
                  options: [
                    { label: "Back Client Publicly (+6% Trust, -3 Rep)", trust: 6, rep: -3, capital: 0, grade: 0, note: `Defended ${c.name} publicly (+6% Trust, -3 Reputation).` },
                    { label: "Keep Focus on Film (+3 Rep, -6% Trust)", trust: -6, rep: 3, capital: 0, grade: 0, note: `Kept ${c.name} focused on film study (+3 Rep, -6% Trust).` }
                  ]
                }
              });
            }
            c.gameLog = Array.isArray(c.gameLog) ? c.gameLog : [];
            c.gameLog.unshift({ year: state.year, week: weekNum, grade: lGrade, stats: st, note: "Alert Triggered" });
            if (c.gameLog.length > 24) c.gameLog.length = 24;
            recordClientWeeklyLog(c, { week: weekNum, opponent: opp, stats: st, grade: lGrade, trend: calcTrend(lGrade), status: weekStatus });
            weekEntries.push({ id: c.id, name: c.name, pos: c.pos, grade: lGrade, stats: st, note: "Alert Triggered" });
            lines.push(`[${lGrade}] ${c.name} (${c.pos}) vs ${opp} — ${st} (Alert)`);
          } else {
            c.trust = Math.max(0, c.trust - 4);
            c.gameLog = Array.isArray(c.gameLog) ? c.gameLog : [];
            c.gameLog.unshift({ year: state.year, week: weekNum, grade: lGrade, stats: st, note: "-4% Trust" });
            if (c.gameLog.length > 24) c.gameLog.length = 24;
            recordClientWeeklyLog(c, { week: weekNum, opponent: opp, stats: st, grade: lGrade, trend: calcTrend(lGrade), status: weekStatus });
            weekEntries.push({ id: c.id, name: c.name, pos: c.pos, grade: lGrade, stats: st, note: "-4% Trust" });
            lines.push(`[${lGrade}] ${c.name} (${c.pos}) vs ${opp} — ${st} (-4% Trust)`);
          }
        }
      });

      checkTrustDepartures();
      if (typeof maybeTriggerWeeklyLegalCrisis === "function") maybeTriggerWeeklyLegalCrisis(weekNum);

      const recap = {
        year: state.year,
        date: getDateString(),
        week: weekNum,
        lines,
        entries: weekEntries,
        installments: totalInstallmentPayout
      };
      state.lastSundayPulse = recap;
      state.sundayHistory = Array.isArray(state.sundayHistory) ? state.sundayHistory : [];
      state.sundayHistory.unshift(recap);
      if (state.sundayHistory.length > 20) state.sundayHistory.length = 20;
      state.news = [
        `Sunday Pulse (Wk ${weekNum}): ${lines[0]}`,
        ...(state.news || [])
      ].slice(0, 14);
      return recap;
    }

    function getMilestoneEventForDate(m, d) {
      if (m === 1 && d === 15) return "COMBINE";
      if (m === 2 && d === 10) return "FREE_AGENCY";
      if (m === 3 && d === 24) return "DRAFT";
      if (m === 4 && d === 5) return "TRANSFER_PORTAL";
      if (m === 5 && d === 10) return "SPONSORSHIP";
      if (m === 6 && d === 20) return "TRAINING_CAMP";
      if (m === 7 && d === 28) return "CUTDOWN";
      if (m === 10 && d === 3) return "TRADE_DEADLINE";
      if (m === 11 && d === 28) return "DOMINION_CROWN";
      return null;
    }

    function replenishMarketIfLow() {
      const unsigned = state.prospects.filter(p => !p.signed);
      if (unsigned.length >= 4) return;
      const fullBatch = generateYearlyProspects(state.year + Math.floor(Math.random() * 50) + state.monthIdx);
      const picks = [
        fullBatch.find(p => p.pipelineType === "Draft Class") || fullBatch[2],
        fullBatch.find(p => p.pipelineType === "Transfer Portal") || fullBatch[4],
        fullBatch.find(p => p.pipelineType === "Pro FA") || fullBatch[5]
      ].filter(Boolean);
      picks.forEach((p, i) => {
        p.id = `p-mid-y${state.year}-m${state.monthIdx}-${Date.now().toString(36).slice(-4)}-${i}`;
        p.rivalDaysLeft = 32 + i * 6;
      });
      state.prospects.push(...picks);
      state.news = [
        `Market Replenished: ${picks.length} new prospects (Draft, Portal & Pro FA) entered the recruiting board.`,
        ...(state.news || [])
      ].slice(0, 14);
    }

    // Advance to the nearest meaningful football checkpoint; no arbitrary rival timers.
    function getDecisionAdvanceDays() {
      return state.pendingEvent ? 0 : Math.max(1, getNextMilestone().days);
    }

    function advanceToNextDecision() {
      if (state.pendingEvent) { openEventModal(); return; }
      advanceDays(getDecisionAdvanceDays(), true);
    }

    function advanceDays(numDays, toEvent = false) {
      if (state.pendingEvent) {
        openEventModal();
        return;
      }
      const prevMonth = state.monthIdx;
      const startYear = state.year;
      const firstDay = getDateString();
      const startCapital = state.capital;
      const poachedNames = []; // Kept for compatibility with the existing advance summary.
      let pulseTriggered = null;
      const weeklyResults = [];
      let triggeredEvent = null;

      for (let i = 0; i < numDays; i++) {
        let today = null;
        let todayDividends = 0;
        state.day++;
        if (state.day > DAYS_IN_MONTH[state.monthIdx]) {
          state.day = 1;
          state.monthIdx++;
          if (state.monthIdx >= 12) {
            state.monthIdx = 0;
            state.year++;
            applyAnnualReputationReview();
            handleNewYearRollover();
          }
          handleMonthlyBilling();
        }
        if (state.monthIdx >= 8 && state.monthIdx <= 11) {
          state.sundayPulseDays = (state.sundayPulseDays || 0) + 1;
          if (state.sundayPulseDays >= 7) {
            state.sundayPulseDays = 0;
            const res = runSundayGameWeekPulse();
            if (res) { pulseTriggered = res; weeklyResults.push(res); today = res; }
            const stakes = state.ownedStakes || [];
            const divSum = stakes.reduce((s, st) => s + (st.weeklyDiv || 0), 0);
            if (divSum > 0) {
              todayDividends = divSum;
              state.capital += divSum;
              state.transactions.unshift({
                date: getDateString(),
                label: `Franchise equity dividends (${stakes.length} club${stakes.length > 1 ? "s" : ""})`,
                amount: divSum
              });
            }
            tickRivalAgencies();
          }
        } else {
          state.sundayPulseDays = 0;
        }
        // No automatic removal of prospects when time advances.
        // Signed clients remain protected from random rival poaching.
        replenishMarketIfLow();
        checkCalendarTriggers();

        const eventType = getMilestoneEventForDate(state.monthIdx, state.day);
        if (eventType) {
          const eventKey = `${eventType}-${state.year}`;
          state.completedEvents = state.completedEvents || {};
          if (!state.completedEvents[eventKey]) {
            triggeredEvent = startInteractiveEvent(eventType, eventKey);
            if (triggeredEvent) {
              if (today) triggeredEvent.weeklyRecap = today;
              break;
            }
          }
        }
        if (toEvent && (today || todayDividends)) {
          triggeredEvent = state.pendingEvent = {
            type:"GAME_WEEK", eventKey:`GAME_WEEK-${state.year}-${state.monthIdx}-${state.day}`,
            title:`Game Week ${today?.week || Math.ceil(state.day / 7)}`, recap:today,
            dividends:todayDividends,
            messageIds:state.inbox.filter(m => m.dilemma && !m.resolvedChoice).slice(0,2).map(m => m.id)
          };
          break;
        }
        if (toEvent && state.year !== startYear) {
          triggeredEvent = state.pendingEvent = {
            type:"YEAR_START",eventKey:`YEAR_START-${state.year}`,title:`Year ${state.year} · New Season`,
            startCapital, firstDay
          };
          break;
        }
        // If a predicted league event has no action, proceed to the next real checkpoint.
        if (toEvent && i + 1 === numDays && !triggeredEvent) numDays += getNextMilestone().days;
      }
      const pulseSummary = weeklyResults.length
        ? ` ${weeklyResults.length} game week${weeklyResults.length === 1 ? "" : "s"} simulated. Latest: ${weeklyResults[weeklyResults.length - 1].lines.slice(0, 2).join(" ")}`
        : "";
      const marketSummary = poachedNames.length ? ` ${poachedNames.length} unsigned prospect${poachedNames.length === 1 ? "" : "s"} signed elsewhere.` : "";
      showNotice(`Now ${getDateString()}.${pulseSummary}${marketSummary}${triggeredEvent ? " Event ready." : ""}`);
      saveState();
      renderAll();
      if (triggeredEvent) {
        openEventModal();
      }
    }

    function checkTrustDepartures() {
      // Low trust triggers an interactive retention showdown instead of silent removal.
      const atRisk = state.prospects.filter(p => p.signed && Number(p.trust) < 35);
      const triggered = [];
      atRisk.forEach(c => {
        const alreadyOpen = state.inbox.some(m => m.dilemma && !m.resolvedChoice && m.dilemma.kind === "retention" && m.dilemma.clientId === c.id);
        if (alreadyOpen) return;
        const rivals = state.rivalAgencies || [];
        const rival = rivals.length ? rivals[Math.floor(Math.random() * rivals.length)].name : "a rival agency";
        const perkCost = c.grade >= 88 ? 8000 : 5000;
        state.inbox.unshift({
          id: `msg-retention-${c.id}-${state.year}-${state.monthIdx}`,
          unread: true,
          from: c.name,
          date: getDateString(),
          title: `RETENTION ALERT: ${c.name} Considering ${rival}`,
          body: `${c.name} (${c.pos}) is frustrated with the relationship (Trust ${Math.round(Number(c.trust))}%) and has been taking calls from ${rival}. Step in now or risk losing them.`,
          dilemma: {
            isCrisis: true,
            clientId: c.id,
            kind: "retention",
            options: [
              { label: `Fund VIP Concierge & Marketing Push (-${fmtExact(perkCost)})`, trust: 18, rep: 1, capital: -perkCost, grade: 0, note: `Funded a ${fmtExact(perkCost)} retention package for ${c.name}. Relationship stabilized (+18% Trust).` },
              { label: "Hold Emergency Sit-Down & Concede Terms ($0)", trust: 8, rep: -2, capital: 0, grade: 0, note: `Held an emergency sit-down with ${c.name} to repair trust (+8% Trust, -2 Rep).` },
              { label: `Part Ways & Release ${c.name} ($0)`, releaseClient: true, trust: -50, rep: -4, capital: 0, grade: 0, note: `Parted ways with ${c.name}, who left for ${rival} (-4 Rep).` }
            ]
          }
        });
        triggered.push(c.name);
      });
      return triggered;
    }

    function handleMonthlyBilling() {
      const signed = state.prospects.filter(p => p.signed);
      signed.forEach(c => {
        if (state.autoCheckIn && state.staff.length > 0) {
          // Auto check-in prevents monthly trust decay; building elite trust still requires active management.
          c.trust = Math.min(100, c.trust);
        } else {
          c.trust = Math.max(0, c.trust - 2);
        }
      });

      checkTrustDepartures();

      const overhead = getMonthlyOverhead();
      state.capital -= overhead;
      state.transactions.unshift({
        date: `Y${state.year} · ${MONTHS[state.monthIdx]} 1`,
        label: "Office lease & staff payroll",
        amount: -overhead
      });
      if (state.capital < 0) {
        state.reputation = Math.max(1, state.reputation - 3);
        state.inbox.unshift({
          id: `msg-overdraft-${state.year}-${state.monthIdx}`,
          unread: true,
          from: "Agency Accounting",
          date: `Y${state.year} · ${MONTHS[state.monthIdx]} 1`,
          title: "Overdraft Alert: Negative Operating Capital",
          body: `Monthly burn (-${fmtExact(overhead)}) pushed ${state.agencyName} into negative capital (${fmtExact(state.capital)}). Land an endorsement or NIL deal immediately to stop reputation erosion (-3 Rep).`
        });
      }
    }

    function checkCalendarTriggers() {
      if (state.monthIdx === 1 && state.day === 15) {
        const signedCount = state.prospects.filter(p => p.signed).length;
        const bonus = signedCount >= 3 ? 2500 : 0;
        if (bonus > 0) {
          state.capital += bonus;
          adjustAgencyReputation(2);
          state.transactions.unshift({ date: `Y${state.year} · Feb 15`, label: "DPF Honors milestone grant", amount: bonus });
        }
        state.inbox.unshift({
          id: "msg-feb-" + state.year,
          unread: true,
          from: "DPF Honors Committee",
          date: getDateString(),
          title: "League Honors & 30-Day Agency Audit",
          body: bonus > 0
            ? `Your agency represents ${signedCount} active client(s). You received a $2,500 agency milestone grant and +2 reputation ahead of March Free Agency.`
            : `Your agency represents ${signedCount} active client(s). The milestone grant is awarded to agencies with at least three clients.`
        });
      }

      if (state.monthIdx === 2 && state.day === 10) {
        state.inbox.unshift({
          id: "msg-fa-" + state.year,
          unread: true,
          from: "DPF Transactions Wire",
          date: getDateString(),
          title: "Dominion Free Agency Window Live",
          body: "All 32 DPF franchises have opened cap space for veteran signings. Open Clients → Negotiations to execute free-agent contracts."
        });
      }

      if (state.day === 5 || state.day === 20) {
        maybeTriggerClientDilemma();
      }
      if (state.day === 12 || state.day === 26) {
        maybeTriggerEmergencyCrisis();
      }
    }


    function maybeSpawnRivalPoachOffer(c) {
      // Disabled: rivals may recruit unsigned prospects, not take represented clients.
      return;
    }


    /* ==========================================================================
       EMERGENCY CRISIS SYSTEM (FINANCIAL, SUSPENSION, LEGAL, MEDIA BACKLASH)
       ========================================================================== */
    function maybeTriggerEmergencyCrisis() {
      const signed = state.prospects.filter(p => p.signed);
      if (!signed.length) return;

      // Purely random roll per check (no single-crisis cap or cooldown lock)
      const hasRisky = signed.some(c => c.trait === "High-Maintenance" || (c.coldStreak || 0) >= 2);
      const triggerChance = hasRisky ? 0.42 : 0.26;
      if (Math.random() > triggerChance) return;

      const c = signed[Math.floor(Math.random() * signed.length)];
      const crisisTypes = ["financial", "suspension", "legal", "media"];
      const kind = crisisTypes[Math.floor(Math.random() * crisisTypes.length)];
      const randTag = Math.random().toString(36).slice(2, 6);
      const msgId = `msg-crisis-${kind}-${c.id}-${state.year}-${state.monthIdx}-${state.day}-${randTag}`;

      if (kind === "financial") {
        const advance = c.grade >= 88 ? 12000 : 7500;
        state.inbox.unshift({
          id: msgId,
          unread: true,
          from: c.name,
          date: getDateString(),
          title: `EMERGENCY: ${c.name} Needs Cash Advance`,
          body: `${c.name} (${c.pos}) was hit with an unexpected family emergency and tax bill. They need ${fmtExact(advance)} immediately before it spills into the locker room.`,
          dilemma: {
            isCrisis: true,
            clientId: c.id,
            kind: "financial",
            options: [
              { label: `Wire Cash Advance (-${fmtExact(advance)}) · Protect client focus`, trust: 18, rep: 2, capital: -advance, grade: 0, note: `Wired ${fmtExact(advance)} emergency advance to ${c.name} (+18% Trust, +2 Rep).` },
              { label: "Arrange Bridge Loan ($0) · Keep agency cash intact", trust: -8, rep: -3, capital: 0, grade: 0, note: `Set up a bridge loan for ${c.name} ($0 cash, -8% Trust, -3 Rep).` },
              { label: "Decline Request ($0) · Draw a hard boundary", trust: -22, rep: 0, capital: 0, grade: 0, note: `Declined ${c.name}'s cash request ($0 cash, -22% Trust).` }
            ]
          }
        });
      } else if (kind === "suspension") {
        state.inbox.unshift({
          id: msgId,
          unread: true,
          from: "DPF League Discipline Office",
          date: getDateString(),
          title: `EMERGENCY: ${c.name} Suspended (4 Weeks)`,
          body: `${c.name} (${c.pos}) has been handed a 4-week conduct/PED suspension. Game-week installments are paused and sponsors are watching closely.`,
          dilemma: {
            isCrisis: true,
            clientId: c.id,
            kind: "suspension",
            options: [
              { label: "Hire Appeals Attorney (-$10,000) · Fight the league ruling", trust: 10, rep: -2, capital: -10000, grade: 0, note: `Hired appeals counsel for ${c.name} (-$10,000, +10% Trust, -2 Rep).` },
              { label: "Apologize & Cooperate ($0) · Protect league standing", trust: -12, rep: 4, capital: 0, grade: 0, note: `Cooperated with league discipline for ${c.name} (-12% Trust, +4 Rep).` },
              { label: "Cut Ties & Drop Client ($0) · Distance the agency", releaseClient: true, trust: -80, rep: 6, capital: 0, grade: 0, note: `Dropped ${c.name} following suspension (+6 Rep, client released).` }
            ]
          }
        });
      } else if (kind === "legal") {
        state.inbox.unshift({
          id: msgId,
          unread: true,
          from: "Crisis Legal Desk",
          date: getDateString(),
          title: `EMERGENCY: Legal Trouble for ${c.name}`,
          body: `${c.name} (${c.pos}) is facing an off-field legal dispute. Active sponsors are threatening to pull their deals immediately unless you act.`,
          dilemma: {
            isCrisis: true,
            clientId: c.id,
            kind: "legal",
            options: [
              { label: "Full Crisis War Room (-$15,000) · Shield client & brands", trust: 10, rep: -5, capital: -15000, grade: 0, note: `Launched legal & PR war room for ${c.name} (-$15,000, +10% Trust, -5 Rep).` },
              { label: "Freeze Brands & Lay Low ($0) · Wait out the storm", trust: -10, rep: -3, capital: 0, grade: 0, note: `Froze ${c.name}'s brand activity during legal review (-10% Trust, -3 Rep).` },
              { label: "Terminate Representation ($0) · Protect agency name", releaseClient: true, trust: -80, rep: 5, capital: 0, grade: 0, note: `Terminated ${c.name} amid legal trouble (+5 Rep, client released).` }
            ]
          }
        });
      } else {
        state.inbox.unshift({
          id: msgId,
          unread: true,
          from: "Media Relations Monitor",
          date: getDateString(),
          title: `EMERGENCY: Media Backlash Against ${c.name}`,
          body: `Fans and national analysts have turned sharply on ${c.name} (${c.pos}). Until addressed, brand interest and GM patience are taking a hit.`,
          dilemma: {
            isCrisis: true,
            clientId: c.id,
            kind: "media",
            options: [
              { label: "Run PR Rehab Tour (-$4,500) · Rebuild public image", trust: 8, rep: 3, capital: -4500, grade: 0, note: `Ran PR rehab tour for ${c.name} (-$4,500, +8% Trust, +3 Rep).` },
              { label: "Lean Into Villain Arc (+$3,000) · Monetize the heat", trust: 4, rep: -6, capital: 3000, grade: 0, note: `Embraced villain brand for ${c.name} (+$3,000 bonus, -6 Rep).` },
              { label: "Media Blackout ($0) · Go quiet until it blows over", trust: -6, rep: 0, capital: 0, grade: 0, note: `Enforced media blackout for ${c.name} (-6% Trust).` }
            ]
          }
        });
      }
      state.news = [
        `BREAKING: ${state.agencyName} facing an emergency crisis involving ${c.pos} ${c.name}!`,
        ...(state.news || [])
      ].slice(0, 14);
    }

    let activeLegalCrisis = null;
    const LEGAL_CRISIS_ARCHETYPES = Object.freeze({
      suspension: {
        kicker: "LEAGUE POLICY VIOLATION",
        headline: (c, wks) => `Pending ${wks}-Game Suspension for ${c.name}`,
        summary: (c, wks) => `The DPF Compliance Office issued a ${wks}-game suspension notice to ${c.name} (${c.pos}) for a league policy violation. Game-week installments pause while suspended, and an appeal must be filed immediately.`,
        appealCost: 12000,
        settleCost: 3000
      },
      legal: {
        kicker: "OFF-FIELD LEGAL INCIDENT",
        headline: (c) => `Misdemeanor Citation & Civil Dispute: ${c.name}`,
        summary: (c) => `${c.name} (${c.pos}) received an off-field misdemeanor citation that has surfaced in local court records. Sponsors and club leadership are awaiting your agency's legal and PR response.`,
        appealCost: 10000,
        settleCost: 2500
      },
      conduct: {
        kicker: "LOCKER ROOM CONDUCT FINE",
        headline: (c) => `Team Conduct Fine & Media Leak: ${c.name}`,
        summary: (c) => `${c.team || "Club management"} issued a conduct fine to ${c.name} (${c.pos}) after a locker-room dispute leaked to beat reporters. Decisive handling can contain the fallout.`,
        appealCost: 6500,
        settleCost: 1500
      }
    });

    function maybeTriggerWeeklyLegalCrisis(weekNum) {
      const signed = (state.prospects || []).filter(p => p.signed && (Number(p.suspendedWeeks) || 0) === 0);
      if (!signed.length) return false;
      const today = getCurrentDayNumber();
      const eligible = signed.filter(c => !c.lastLegalCrisisDay || today - c.lastLegalCrisisDay >= 28);
      if (!eligible.length || Math.random() >= 0.035) return false;
      const client = eligible[Math.floor(Math.random() * eligible.length)];
      const kinds = ["suspension", "legal", "conduct"];
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      return openLegalCrisisModal(client.id, kind);
    }

    function openLegalCrisisModal(clientId, kind = "suspension") {
      const c = (state.prospects || []).find(p => String(p.id) === String(clientId) && p.signed)
        || (state.prospects || []).find(p => p.signed);
      if (!c) { showNotice("Sign a client before triggering a legal crisis."); return false; }
      const archetypeKey = Object.prototype.hasOwnProperty.call(LEGAL_CRISIS_ARCHETYPES, kind) ? kind : "suspension";
      const arch = LEGAL_CRISIS_ARCHETYPES[archetypeKey];
      const pendingWeeks = archetypeKey === "suspension" ? (2 + Math.floor(Math.random() * 3)) : (archetypeKey === "legal" ? 1 : 0);
      const brandScore = Math.min(99, Math.max(20, Math.round((Number(c.grade) || 70) * 0.75 + ((c.sponsors || []).length * 6) + (Number(c.brandDelta) || 0))));
      activeLegalCrisis = {
        clientId: c.id,
        kind: archetypeKey,
        pendingWeeks,
        appealCost: arch.appealCost,
        settleCost: arch.settleCost
      };
      const canAppeal = state.capital >= arch.appealCost;
      const canSettle = state.capital >= arch.settleCost;
      openDrawer(`
        <div style="background:#0A0B0D;border:1px solid #D4AF37;border-radius:12px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <span class="eyebrow" style="color:#D4AF37;">CRISIS DESK &middot; ${escapeHtml(arch.kicker)}</span>
            <span class="pill" style="background:rgba(212,175,55,0.14);border-color:#D4AF37;color:#D4AF37;">ACTION REQUIRED</span>
          </div>
          <h2 style="margin:0 0 6px;font-family:'Oswald',sans-serif;color:#F5F6F8;">${escapeHtml(arch.headline(c, pendingWeeks))}</h2>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0;">
            <div style="background:#14161A;border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:8px;">
              <small style="display:block;color:var(--text-secondary);font-size:10px;">CLIENT</small>
              <strong style="font-size:12.5px;color:#F5F6F8;">${escapeHtml(c.name)} (${escapeHtml(c.pos)})</strong>
            </div>
            <div style="background:#14161A;border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:8px;">
              <small style="display:block;color:var(--text-secondary);font-size:10px;">TRUST</small>
              <strong class="font-mono-num" style="font-size:13px;color:${c.trust < 35 ? "var(--status-bad)" : "#D4AF37"};">${Math.round(Number(c.trust) || 0)}%</strong>
            </div>
            <div style="background:#14161A;border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:8px;">
              <small style="display:block;color:var(--text-secondary);font-size:10px;">BRAND SCORE</small>
              <strong class="font-mono-num" style="font-size:13px;color:#D4AF37;">${brandScore}/99</strong>
            </div>
          </div>
          <p style="font-size:13px;line-height:1.5;color:#C5CBD5;margin:0 0 12px;">${escapeHtml(arch.summary(c, pendingWeeks))}</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="btn-action primary" style="text-align:left;padding:10px 12px;" ${canAppeal ? "" : "disabled"} onclick="resolveLegalCrisisChoice('appeal')">
              <strong style="display:block;">Aggressive Legal Defense / Appeal (-${fmtExact(arch.appealCost)})</strong>
              <small style="display:block;opacity:0.85;margin-top:2px;">65% chance to dismiss or halve suspension &middot; +6% Trust &middot; protects Brand</small>
            </button>
            <button type="button" class="btn-action" style="text-align:left;padding:10px 12px;background:#14161A;border-color:rgba(212,175,55,0.35);" ${canSettle ? "" : "disabled"} onclick="resolveLegalCrisisChoice('settle')">
              <strong style="display:block;color:#F5F6F8;">Cooperatively Settle &amp; Issue Statement (-${fmtExact(arch.settleCost)})</strong>
              <small style="display:block;color:var(--text-secondary);margin-top:2px;">${pendingWeeks > 0 ? `Shortens suspension to ${Math.max(1, pendingWeeks - 1)} wk` : "Minor Brand dip"} &middot; +2 Agency Rep &middot; -3% Trust</small>
            </button>
            <button type="button" class="btn-action" style="text-align:left;padding:10px 12px;background:#14161A;border-color:rgba(248,113,113,0.35);" onclick="resolveLegalCrisisChoice('distance')">
              <strong style="display:block;color:var(--status-bad);">Distance Agency / Let Team Handle It ($0)</strong>
              <small style="display:block;color:var(--text-secondary);margin-top:2px;">Zero cash cost &middot; -14% Trust (retention risk if below 35%)${pendingWeeks > 0 ? ` &middot; full ${pendingWeeks}-wk suspension` : ""}</small>
            </button>
          </div>
        </div>
      `);
      return true;
    }

    function resolveLegalCrisisChoice(choice) {
      if (!activeLegalCrisis) return;
      const { clientId, kind, pendingWeeks, appealCost, settleCost } = activeLegalCrisis;
      const c = (state.prospects || []).find(p => String(p.id) === String(clientId));
      if (!c) { activeLegalCrisis = null; closeDrawer(); return; }
      const arch = LEGAL_CRISIS_ARCHETYPES[kind] || LEGAL_CRISIS_ARCHETYPES.suspension;
      const today = getCurrentDayNumber();
      let cost = 0, trustDelta = 0, repDelta = 0, brandDelta = 0, appliedWeeks = 0, summary = "";

      if (choice === "appeal") {
        if (state.capital < appealCost) { showNotice(`Insufficient capital (${fmtExact(appealCost)} required).`); return; }
        cost = appealCost;
        trustDelta = 6;
        const won = Math.random() < 0.65;
        appliedWeeks = pendingWeeks > 0 ? (won ? 0 : Math.max(1, Math.floor(pendingWeeks / 2))) : 0;
        repDelta = won ? 2 : -1;
        summary = won
          ? `Legal appeal succeeded for ${c.name}: ${pendingWeeks > 0 ? "suspension dismissed" : "citation/fine cleared"} (-${fmtExact(cost)}, +6% Trust).`
          : `Legal appeal partially reduced penalty for ${c.name}${appliedWeeks > 0 ? ` (${appliedWeeks}-wk suspension)` : ""} (-${fmtExact(cost)}, +6% Trust).`;
      } else if (choice === "settle") {
        if (state.capital < settleCost) { showNotice(`Insufficient capital (${fmtExact(settleCost)} required).`); return; }
        cost = settleCost;
        trustDelta = -3;
        repDelta = 2;
        brandDelta = -2;
        appliedWeeks = pendingWeeks > 0 ? Math.max(1, pendingWeeks - 1) : 0;
        summary = `Settled ${arch.kicker.toLowerCase()} for ${c.name} with joint statement (-${fmtExact(cost)}, +2 Rep, -3% Trust${appliedWeeks > 0 ? `, ${appliedWeeks}-wk suspension` : ""}).`;
      } else {
        cost = 0;
        trustDelta = -14;
        repDelta = 1;
        brandDelta = -4;
        appliedWeeks = pendingWeeks;
        const droppedSponsor = Array.isArray(c.sponsors) && c.sponsors.length ? c.sponsors.pop() : null;
        summary = `Distanced agency from ${c.name}'s ${arch.kicker.toLowerCase()} ($0, -14% Trust${appliedWeeks > 0 ? `, ${appliedWeeks}-wk suspension` : ""}${droppedSponsor ? `, ${droppedSponsor} pulled sponsorship` : ""}).`;
      }

      if (cost > 0) {
        state.capital -= cost;
        state.transactions.unshift({ date: getDateString(), label: `Crisis legal/PR: ${c.name}`, amount: -cost });
      }
      c.trust = Math.min(100, Math.max(0, (Number(c.trust) || 0) + trustDelta));
      c.brandDelta = (Number(c.brandDelta) || 0) + brandDelta;
      c.lastLegalCrisisDay = today;
      if (appliedWeeks > 0) c.suspendedWeeks = Math.max(Number(c.suspendedWeeks) || 0, appliedWeeks);
      if (repDelta) adjustAgencyReputation(repDelta);

      state.inbox.unshift({
        id: `msg-legal-res-${c.id}-${state.year}-${state.monthIdx}-${state.day}`,
        unread: true,
        from: "Agency Legal & Compliance",
        date: getDateString(),
        title: `Resolved: ${arch.headline(c, pendingWeeks)}`,
        body: summary
      });
      state.news = [`CRISIS UPDATE: ${summary}`, ...(state.news || [])].slice(0, 14);
      activeLegalCrisis = null;
      checkTrustDepartures();
      closeDrawer();
      saveState();
      renderAll();
      showNotice(summary);
    }

    if (typeof window !== "undefined") {
      window.triggerTestCrisis = (clientId, kind = "suspension") => openLegalCrisisModal(clientId, kind);
    }

    function maybeTriggerClientDilemma() {
      const signed = state.prospects.filter(p => p.signed);
      if (!signed.length) return;
      const hasPending = state.inbox.some(m => m.dilemma && !m.resolvedChoice);
      if (hasPending) return;
      if (Math.random() > 0.45) return;

      const c = signed[(state.monthIdx + state.day + state.year) % signed.length];
      const types = ["holdout", "endorsement", "injury"];
      const kind = types[(state.monthIdx + state.year + (state.day === 20 ? 1 : 0)) % types.length];
      const msgId = `msg-dilemma-${kind}-${state.year}-${state.monthIdx}-${state.day}`;
      if (state.inbox.some(m => m.id === msgId)) return;

      if (kind === "holdout") {
        state.inbox.unshift({
          id: msgId,
          unread: true,
          from: c.name,
          date: getDateString(),
          title: `Holdout Request: ${c.name} Wants Leverage`,
          body: `${c.name} (${c.pos} · ${c.grade} OVR) feels undervalued with ${c.team} and is asking whether to stage a camp holdout for a richer deal.`,
          dilemma: {
            clientId: c.id,
            kind: "holdout",
            options: [
              { label: "Back Holdout (+8% Trust, -3 Rep)", trust: 8, rep: -3, capital: 0, grade: 0, note: `Backed ${c.name}'s holdout (+8% Trust, -3 Reputation).` },
              { label: "Honor Deal (+4 Rep, -5% Trust)", trust: -5, rep: 4, capital: 0, grade: 0, note: `Advised ${c.name} to honor current terms (+4 Reputation, -5% Trust).` }
            ]
          }
        });
      } else if (kind === "endorsement") {
        state.inbox.unshift({
          id: msgId,
          unread: true,
          from: "Brand Relations Desk",
          date: getDateString(),
          title: `Endorsement Conflict: Rival Offer for ${c.name}`,
          body: `A competing regional brand offered ${c.name} a quick $35,000 campaign, but taking it risks friction with established agency sponsors.`,
          dilemma: {
            clientId: c.id,
            kind: "endorsement",
            options: [
              { label: "Take Deal (+$5,250 Fee, -4 Rep)", trust: 4, rep: -4, capital: 5250, grade: 0, note: `Closed rival endorsement for ${c.name} (+$5,250 Fee, +4% Trust, -4 Reputation).` },
              { label: "Protect Loyalty (+6 Rep, +3% Trust)", trust: 3, rep: 6, capital: 0, grade: 0, note: `Protected partner exclusivity for ${c.name} (+6 Reputation, +3% Trust).` }
            ]
          }
        });
      } else {
        state.inbox.unshift({
          id: msgId,
          unread: true,
          from: "Medical & Performance Staff",
          date: getDateString(),
          title: `Injury Recovery: ${c.name} Rehab Choice`,
          body: `${c.name} suffered a minor soft-tissue strain. Team doctors want an immediate return, while independent specialists urge private rehab.`,
          dilemma: {
            clientId: c.id,
            kind: "injury",
            options: [
              { label: "Private Rehab (-$2,000, +1 OVR, +8% Trust)", trust: 8, rep: 0, capital: -2000, grade: 1, note: `Funded private rehab for ${c.name} (-$2,000, +1 OVR, +8% Trust).` },
              { label: "Clear for Camp (+3 Rep, -6% Trust)", trust: -6, rep: 3, capital: 0, grade: 0, note: `Cleared ${c.name} for immediate return (+3 Reputation, -6% Trust).` }
            ]
          }
        });
      }
    }

    /* ==========================================================================
       INTERACTIVE EVENT MODAL FRAMEWORK & EVENT_HANDLERS
       ========================================================================== */
    function getInterestedTeamsForDraftClient(c) {
      const pos = String(c.pos || "").toUpperCase();
      const scored = getDpfTeams().map(t => {
        const tokens = String(t.need || "").toUpperCase().split(/[^A-Z]+/).filter(Boolean);
        const needMatch = tokens.includes(pos);
        const score = (needMatch ? 50 : 0) + t.capSpace * 0.7 + (100 - t.prestige) * 0.15;
        return { team: t, needMatch, score };
      });
      scored.sort((a, b) => b.score - a.score);
      return scored.slice(0, 3).map(s => ({
        code: s.team.code,
        name: s.team.name,
        capSpace: s.team.capSpace,
        need: s.team.need,
        needMatch: s.needMatch
      }));
    }

    // Shared draft evaluation: visible inputs also determine the actual draft target.
    function getDraftEvaluation(c) {
      const overall = Math.max(35, Math.min(99, Number(c.grade) || 65));
      const form = Math.max(-12, Math.min(12, Number(c.careerForm) || 0));
      const prep = Math.min(10, Math.max(0, Number(c.agentCareerPreparation) || 0));
      const scouting = Math.min(8, Math.max(0, Number(c.careerPrepBonus) || 0));
      const plan = c.careerPlan || '';
      // Preparation is earned through a sustained career plan, not a free bonus on selection.
      const planMature = c.careerPlanSetDay != null && getCurrentDayNumber() - Number(c.careerPlanSetDay) >= 30;
      const planShift = planMature && plan === 'draft' ? 2 : 0;
      const draftPrep = Math.min(10, Math.max(0, Number(c.agentDraftPreparation) || 0));
      const pressure = c.agentCareerStory?.setback?.label === 'Applied pressure' ? -3 : 0;
      const combine = c.combineReport?.year === state.year ? Math.max(-7, Math.min(7, Number(c.combineReport.modifier) || 0)) : 0;
      const adjustment = Math.round(form * 0.7 + prep * 0.55 + scouting * 0.6 + draftPrep * 0.8 + planShift + pressure + combine);
      return {overall, form, prep, scouting, draftPrep, plan, combine, adjustment};
    }

    function getProjectedDraftSlot(c, idx) {
      let projRound = 3;
      let basePick = 68 + (idx * 5);
      if (c.grade >= 93) { projRound = 1; basePick = 6 + (idx * 3); }
      else if (c.grade >= 88) { projRound = 1; basePick = 18 + (idx * 4); }
      else if (c.grade >= 83) { projRound = 2; basePick = 42 + (idx * 5); }
      const evaluation = getDraftEvaluation(c);
      const projPick = Math.min(96, Math.max(1, basePick - evaluation.adjustment));
      return { projRound: Math.ceil(projPick / 32), projPick };
    }

    function getRookieContractForPick(pick) {
      const total = Math.max(5800000, Math.round(34000000 - (pick - 1) * 320000));
      const annual = Math.round(total / 4);
      const guaranteed = Math.round(total * (pick <= 32 ? 0.85 : (pick <= 64 ? 0.65 : 0.45)));
      return { total, annual, guaranteed };
    }

    const EVENT_HANDLERS = {
      COMBINE: {
        init(eventKey) {
          const candidates = state.prospects.filter(p => p.stage === "Draft prospect");
          const signed = candidates.filter(p => p.signed).sort((a,b) => b.grade-a.grade);
          const unsigned = candidates.filter(p => !p.signed && !p.scouted).slice(0,3);
          const observed = candidates.filter(p => !p.signed && p.scouted).slice(0, Math.max(0,3-unsigned.length));
          const athletes = [...signed,...unsigned,...observed].map((p,idx) => ({
            id:p.id, signed:p.signed, name:p.name, pos:p.pos, signedIdx:idx,
            projection:p.signed ? getProjectedDraftSlot(p,idx).projPick : null,
            roll:Math.random(), drillRoll:Math.random(), result:null
          }));
          return {type:"COMBINE", eventKey, title:"DPF Scouting Combine", athletes, activeIdx:0};
        },
        render(ev) {
          const a = ev.athletes[ev.activeIdx];
          if (!a) return {
            headerHtml:eventHeading("COMBINE", "Combine Results"),
            bodyHtml:ev.athletes.map(x => `<div class="card"><h3>${escapeHtml(x.name)} · ${escapeHtml(x.pos)}</h3>
              ${renderCombineResult(x)}</div>`).join(""),
            footerHtml:calendarButton("Return to HQ","finish")
          };
          const p = state.prospects.find(x => x.id === a.id);
          const headerHtml = eventHeading("SCOUTING COMBINE", a.result ? "Workout Results" : "On the Field");
          const bodyHtml = `<div class="card">
            <div class="eyebrow">ATHLETE ${ev.activeIdx+1} OF ${ev.athletes.length} · ${a.signed ? "YOUR CLIENT" : "RECRUITING TARGET"}</div>
            <h3 style="font-size:24px;margin:8px 0;">${escapeHtml(a.name)} · ${escapeHtml(a.pos)}</h3>
            ${a.signed ? `<div class="line"><span>Draft projection</span><strong>#${a.projection} overall</strong></div>
            <div class="line"><span>Overall</span><strong>${Number(p?.grade)||0}</strong></div>
            <p>Protect his draft stock or give him a chance to rise. Workouts can move his actual draft projection.</p>` : `<p>${p?.scouted ? "You've already verified this prospect." : "See his workout or pay for a full scouting report before you recruit him."}</p>`}
            ${a.result ? renderCombineResult(a) : !p ? calendarButton("Skip unavailable athlete","skip") : a.signed ?
              calendarButton("Controlled workout · Free","safe",false,"Small movement; protect his draft position.")+
              calendarButton("Full testing · Free","full",false,"Bigger upside, bigger downside.")+
              calendarButton("Specialist prep · "+fmtExact(2500),"prep",state.capital<2500,"Improve his chances, not a guaranteed rise.") :
              calendarButton("Watch public workout · Free","watch")+
              (!p.scouted ? calendarButton("Verify full scouting · "+fmtExact(getScoutCost()),"scout",state.capital<getScoutCost(),"Reveal overall, potential and trait for recruiting.") : "")}
            </div>`;
          return {headerHtml,bodyHtml,footerHtml:a.result ? calendarButton(ev.activeIdx+1===ev.athletes.length?"View Combine Recap":"Next Athlete","next") : ""};
        }
      },
      GAME_WEEK: {
        render(ev) {
          const decisions = (ev.messageIds || []).map(id => state.inbox.find(m => m.id === id)).filter(Boolean);
          return {
            headerHtml:eventHeading("SUNDAY RESULTS",ev.title),
            bodyHtml:renderWeekRecap(ev.recap,ev.dividends) + decisions.map((m,i) =>
              `<div class="card"><div class="eyebrow">CLIENT DECISION</div><h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.body)}</p>
              ${m.resolvedChoice ? `<p>${escapeHtml(m.resolvedChoice)}</p>` : (m.dilemma?.options || []).map((opt,j) => `<button type="button" class="btn-action" style="width:100%;margin-top:6px;" data-week-case="${i}" data-week-option="${j}" ${Number(opt.capital)<0 && state.capital < -Number(opt.capital)?"disabled":""}>${escapeHtml(opt.label)}</button>`).join("")}</div>`
            ).join(""),
            footerHtml:calendarButton(decisions.some(m => !m.resolvedChoice)?"Return to HQ · decide later":"Return to HQ","finish")
          };
        }
      },
      YEAR_START: {
        render(ev) {
          const signed = state.prospects.filter(p => p.signed);
          const available = state.prospects.filter(p => !p.signed);
          const stats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
          const netCap = Number.isFinite(ev.startCapital) ? state.capital - ev.startCapital : 0;
          const ranked = [
            { name: state.agencyName, rep: state.reputation, isUser: true },
            ...(state.rivalAgencies || []).map(r => ({ name: r.name, rep: r.rep || 0, isUser: false }))
          ].sort((a, b) => b.rep - a.rep);
          const agencyRank = Math.max(1, ranked.findIndex(r => r.isUser) + 1);
          const topClient = signed
            .map(c => ({ c, perf: getSeasonPerfSummary(c) }))
            .sort((a, b) => (b.perf.avgPoints ?? -1) - (a.perf.avgPoints ?? -1) || b.c.grade - a.c.grade)[0];
          return {
            headerHtml: eventHeading(`YEAR ${Math.max(1, state.year - 1)} REPORT CARD`, ev.title),
            bodyHtml: `
              <div class="card" style="background:#14161A;border:1px solid #D4AF37;">
                <div class="eyebrow" style="color:#D4AF37;">SEASON-IN-REVIEW SUMMARY</div>
                <div class="line"><span>Agency Capital</span><strong class="font-mono-num">${fmtExact(state.capital)}${netCap !== 0 ? ` (${netCap > 0 ? "+" : ""}${fmtMoney(netCap)})` : ""}</strong></div>
                <div class="line"><span>Agency Ranking</span><strong class="font-mono-num" style="color:#D4AF37;">#${agencyRank} of ${ranked.length} (${state.reputation} Rep)</strong></div>
                <div class="line"><span>Active Roster</span><strong class="font-mono-num">${signed.length}/${state.rosterCap} Clients</strong></div>
                <div class="line"><span>Career Deals / Volume</span><strong class="font-mono-num">${stats.dealsClosed || 0} &middot; ${fmtMoney(stats.contractVolume || 0)}</strong></div>
                <div class="line"><span>DPF Draft Picks / Crowns</span><strong class="font-mono-num">${stats.draftPicks || 0} &middot; ${stats.crownWins || 0}</strong></div>
                ${topClient ? `<div class="line"><span>Top Client</span><strong>${escapeHtml(topClient.c.name)} (${escapeHtml(topClient.c.pos)} &middot; ${escapeHtml(topClient.perf.seasonGrade !== "—" ? topClient.perf.seasonGrade : `${topClient.c.grade} OVR`)})</strong></div>` : ""}
              </div>
              <div class="card" style="background:#0A0B0D;border:1px solid rgba(255,255,255,0.08);">
                <div class="eyebrow">NEW CLASS ON THE BOARD (${available.length} AVAILABLE)</div>
                ${available.slice(0, 3).map(p => `<div class="line"><span><strong>${escapeHtml(p.name)}</strong> &middot; ${escapeHtml(p.pos)}</span><small style="color:#D4AF37;">${escapeHtml(p.pipelineType || p.stage)}</small></div>`).join("")}
              </div>`,
            footerHtml: calendarButton("Explore Recruiting Board", "market") + calendarButton("Return to HQ", "finish")
          };
        }
      },

      DRAFT: {
        init(eventKey) {
          const clients = state.prospects
            .filter(p => p.signed && p.stage === "Draft prospect")
            .sort((a, b) => b.grade - a.grade)
            .map((c, idx) => {
              const slot = getProjectedDraftSlot(c, idx);
              return {
                id: c.id,
                name: c.name,
                pos: c.pos,
                grade: c.grade,
                agentFee: c.agentFee || 2.25,
                projRound: slot.projRound,
                projPick: slot.projPick,
                targetPick: Math.max(1, Math.min(96, slot.projPick + Math.round((Math.random() - 0.5) * 18))),
                evaluation: getDraftEvaluation(c),
                interestedTeams: getInterestedTeamsForDraftClient(c),
                intervened: false,
                drafted: false,
                draftTeam: null,
                draftPick: null,
                draftRound: null,
                contractTotal: 0,
                commission: 0
              };
            });

          return {
            type: "DRAFT",
            eventKey,
            title: `Year ${state.year} DPF Pro Draft`,
            stage: clients.length > 0 ? "BOARD" : "RECAP",
            currentPick: 0,
            maxPicks: 96,
            tickerLog: [],
            interventionClientId: null,
            lastActionNote: "",
            clients
          };
        },
        render(ev) {
          const headerHtml=eventHeading("DPF DRAFT NIGHT",ev.title);
          const board=ev.clients.map(cl=>`<div class="line"><span>${escapeHtml(cl.name)} · ${escapeHtml(cl.pos)}</span><strong>${cl.drafted?"#"+cl.draftPick+" · "+escapeHtml(cl.draftTeam):"Projected #"+cl.projPick}</strong></div>`).join("");
          const nextTeam=getDpfTeams()[ev.currentPick%getDpfTeams().length];
          const recent=ev.tickerLog.slice(0,5).map(item=>`<div class="event-ticker-row ${item.isClient?"highlight":""}"><strong>#${item.pick} · ${escapeHtml(item.team)}</strong><span>${escapeHtml(item.player)}</span></div>`).join("");
          let bodyHtml="",footerHtml="";
          if(ev.stage==="BOARD"){
            bodyHtml=`<div class="card"><h3>Your draft class</h3>${board}</div>`+ev.clients.map(cl=>`<div class="card"><strong>${escapeHtml(cl.name)}</strong><div>Projected round ${cl.projRound} · Pick #${cl.projPick}</div><small>Teams showing interest: ${cl.interestedTeams.map(t=>escapeHtml(t.name)).join(", ")}</small><div>Preparation impact: ${Number(cl.evaluation?.adjustment)||0} picks</div></div>`).join("");
            footerHtml=calendarButton("Start draft","draft-start");
          }else if(ev.stage==="TICKER"){
            bodyHtml=`<div class="card" style="border-color:var(--accent-gold);"><div class="eyebrow">ON THE CLOCK · ROUND ${Math.ceil((ev.currentPick+1)/32)}</div><h2 style="margin:4px 0;">#${ev.currentPick+1} · ${escapeHtml(nextTeam.name)}</h2><small>Team need: ${escapeHtml(nextTeam.need)}</small>${ev.lastActionNote?`<p>${escapeHtml(ev.lastActionNote)}</p>`:""}</div><div class="card"><h3>Your clients</h3>${board}</div><div class="eyebrow">RECENT PICKS</div>${recent}`;
            footerHtml=calendarButton("Advance to your next client","draft-jump")+calendarButton("Next pick","draft-pick");
          }else if(ev.stage==="INTERVENTION"){
            const cl=ev.clients.find(x=>x.id===ev.interventionClientId);
            const odds=Math.min(92,Math.max(40,Math.round(45+state.reputation*.45)));
            bodyHtml=`<div class="card"><div class="eyebrow">WAR ROOM CALL · PICK #${ev.currentPick}</div><h2>${escapeHtml(cl.name)} is still available</h2><p>Projected #${cl.projPick}. Teams are evaluating the remaining prospects. ${escapeHtml(cl.interestedTeams[0]?.name||nextTeam.name)} has shown interest.</p></div>`+
              calendarButton("Call interested GM","draft-lobby",false,`${odds}% chance to improve stock by up to 5 picks; rejection costs 2 reputation.`)+
              calendarButton("Release workout footage","draft-leak",false,"50% chance to improve stock; a failed pitch can cost trust and draft position.")+
              calendarButton("Reassure your client","draft-patient",false,"Preserve current draft stock; +2 trust.");
          }else if(ev.stage==="SELECTION"){
            const cl=ev.clients.find(x=>x.id===ev.revealedClientId);
            const team=getDpfTeams().find(t=>t.name===cl.draftTeam);
            const real=state.prospects.find(p=>p.id===cl.id);
            const outcome=cl.draftPick<cl.projPick?"Ahead of projection":cl.draftPick>cl.projPick?"Later than projected":"Right on projection";
            bodyHtml=`<div class="card" style="text-align:center;border-color:var(--accent-gold);padding:22px 12px;"><div class="eyebrow">THE PICK IS IN</div>${team?.logo?`<img src="${escapeHtml(team.logo)}" alt="" style="width:82px;height:82px;object-fit:contain;margin:12px auto;">`:""}<h2 style="font-size:34px;margin:8px 0;">#${cl.draftPick}</h2><h3>${escapeHtml(cl.draftTeam)} select</h3><h2>${escapeHtml(cl.name)}</h2><p>${escapeHtml(cl.pos)} · Round ${cl.draftRound} · ${outcome}</p><div class="line"><span>Rookie contract</span><strong>${fmtMoney(cl.contractTotal)}</strong></div><div class="line"><span>Upfront agency fee</span><strong>${fmtExact(cl.commission)}</strong></div></div><div class="card"><strong>${escapeHtml(cl.name)}:</strong><p>${cl.draftPick<=cl.projPick?"We did it. I’m ready to get to work.":"That was a long wait. I’m ready to prove them wrong."}</p>${real? `<small>Team role: ${escapeHtml(getProDepthRole(team||nextTeam,real).short)}</small>`:""}</div>`;
            footerHtml=calendarButton(ev.clients.every(x=>x.drafted)?"View draft recap":"Back to the draft","draft-next");
          }else{
            bodyHtml=`<div class="card"><h2>${ev.clients.length} clients selected</h2><div class="line"><span>Upfront commission</span><strong>${fmtExact(ev.clients.reduce((n,c)=>n+(c.commission||0),0))}</strong></div>${board}</div>`;
            footerHtml=calendarButton("Complete draft night","draft-finish");
          }
          return {headerHtml,bodyHtml,footerHtml};
        }
      },

      FREE_AGENCY: {
        init(eventKey) {
          const capRich = [...getDpfTeams()].sort((a, b) => b.capSpace - a.capSpace).slice(0, 4);
          const freeAgents = state.prospects
            .filter(p => p.signed && p.stage === "Pro" && (!p.salary || p.salary === 0 || p.team === "Unrestricted FA"))
            .map(c => {
              const offers = generateFaOffersForClient(c);
              return {
                id: c.id,
                name: c.name,
                pos: c.pos,
                grade: c.grade,
                age: c.age,
                agentFee: c.agentFee || 2.5,
                trustAtStart: c.trust,
                retained: false,
                status: "PENDING", // PENDING | SIGNED | OPEN_MARKET | POACHED
                signedOffer: null,
                selectedOfferIdx: 0,
                securityUsed: false,
                lastNote: "",
                offers
              };
            });

          return {
            type: "FREE_AGENCY",
            eventKey,
            title: `Year ${state.year} Free Agency Opening Bell`,
            stage: freeAgents.length > 0 ? "NEGOTIATE" : "RECAP",
            activeIdx: 0,
            totalCommission: 0,
            capRich,
            clients: freeAgents
          };
        },
        render(ev) {
          const headerHtml=eventHeading("FREE AGENCY",ev.title);
          if(ev.stage!=="NEGOTIATE"){
            const signed=ev.clients.filter(c=>c.status==="SIGNED");
            return {headerHtml,bodyHtml:`<div class="card"><h2>${signed.length} contracts signed</h2><div class="line"><span>Upfront commissions</span><strong>${fmtExact(ev.totalCommission)}</strong></div>${ev.clients.map(c=>`<div class="line"><span>${escapeHtml(c.name)}</span><strong>${c.signedOffer?escapeHtml(c.signedOffer.teamName)+" · "+fmtMoney(c.signedOffer.totalValue):"Still available"}</strong></div>${c.signedOffer&&c.lastNote?`<small>${escapeHtml(c.lastNote)}</small>`:""}`).join("")}</div>`,footerHtml:calendarButton("Return to HQ","fa-finish")};
          }
          const cl=ev.clients[ev.activeIdx], real=state.prospects.find(p=>p.id===cl.id)||cl;
          const active=cl.offers.filter(o=>!o.withdrawn);
          const selected=cl.offers[cl.selectedOfferIdx]&&!cl.offers[cl.selectedOfferIdx].withdrawn?cl.offers[cl.selectedOfferIdx]:null;
          const priority=getClientPriorities(real).topLabel;
          const quote={"Winning":"I want a team that can compete for a championship.","Money":"I want the strongest financial package, especially guaranteed money.","Location / Market":faMarketPreference(real)==="large"?"I want a big media market with more opportunities.":"I want a quieter regional market where I can settle down.","Scheme & Role":"I want a real role and a scheme I can thrive in."}[priority]||"Find the right fit for my career.";
          const remaining=Math.max(0,3-(cl.callsUsed||0));
          const bodyHtml=`<div class="card"><div class="eyebrow">CLIENT ${ev.activeIdx+1} OF ${ev.clients.length} · ${remaining} NEGOTIATION CALLS LEFT</div><h2>${escapeHtml(cl.name)} · ${escapeHtml(cl.pos)}</h2><p>“${escapeHtml(quote)}”</p><small>Trust ${real.trust??cl.trustAtStart}% · ${active.length} live offers</small>${cl.lastNote?`<p style="color:var(--accent-gold);">${escapeHtml(cl.lastNote)}</p>`:""}</div>`+
            cl.offers.map((o,i)=>`<div class="card" style="border-color:${i===cl.selectedOfferIdx&&!o.withdrawn?"var(--accent-gold)":"var(--line-subtle)"};opacity:${o.withdrawn?.55:1};"><div class="row"><strong>${escapeHtml(o.teamName)}</strong></div><h3 style="margin:5px 0;">${o.years} years · ${fmtMoney(o.totalValue)}</h3><div class="line"><span>Per year</span><strong>${fmtMoney(o.aav)}</strong></div><div class="line"><span>Guaranteed</span><strong>${fmtMoney(o.guaranteed)}</strong></div><small>${escapeHtml(o.depthRole)} · ${o.fitScore}% fit · ${escapeHtml(o.teamTier)} · ${escapeHtml(o.marketTier)}</small><div class="line"><span>Client fit</span><strong>${faClientFit(real,o,cl.offers)}/100</strong></div>${o.withdrawn?"<small>Offer withdrawn</small>":calendarButton(i===cl.selectedOfferIdx?"Selected":"Select offer","fa-select-"+i,i===cl.selectedOfferIdx)}</div>`).join("")+
            (selected&&remaining?`<div class="card"><h3>Counter ${escapeHtml(selected.teamName)}</h3>${calendarButton("Ask for +10% annual salary","fa-money",false,`${faCounterRisk(selected,cl,"money")}% chance club withdraws; cap limits apply.`)}${calendarButton("Ask for +12 points guaranteed","fa-security",false,`${faCounterRisk(selected,cl,"security")}% withdrawal risk; annual salary −4% if accepted.`)}</div>`:"");
          return {headerHtml,bodyHtml,footerHtml:(selected?calendarButton("Sign with "+selected.teamName,"fa-sign",false,"Client trust changes based on offer fit. " + fmtExact(Math.round(selected.commission*.4))+" upfront agency fee."):"")+calendarButton("Keep testing the market","fa-skip")};
        }
      },

      CUTDOWN: {
        init(eventKey) {
          const clients = state.prospects
            .filter(isCampClient)
            .map(c => cutdownEvaluateClient(c));
          return {
            type: "CUTDOWN",
            eventKey,
            title: `Year ${state.year} 53-Man Cutdown`,
            stage: clients.length > 0 ? "SCRAMBLE" : "RECAP",
            clients
          };
        },
        render(ev) {
          const headerHtml = `
            <div class="event-modal-badges">
              <span class="pill">CUTDOWN &amp; WAIVER SCRAMBLE</span>
              <span class="font-mono-num" style="font-size:11px;color:#8F99AB;">${escapeHtml(getDateString())}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
              <h2 id="eventModalTitle" style="margin:0;font-family:'Oswald',sans-serif;font-size:22px;color:#F1F3F7;">${escapeHtml(ev.title)}</h2>
              <span class="font-mono-num" style="font-size:12px;color:#D4B876;">${fmtExact(state.capital)} &middot; ${state.reputation} Rep</span>
            </div>
          `;

          if (ev.stage === "SCRAMBLE") {
            const atRiskCount = ev.clients.filter(cl => cl.status !== "LOCKED IN").length;
            const bodyHtml = `
              <div class="card" style="background:#131720;border-color:rgba(201,169,98,0.28);">
                <div class="eyebrow">AUGUST 28 ROSTER DEADLINE</div>
                <p style="margin:6px 0 0;font-size:12.5px;color:#8F99AB;line-height:1.45;">
                  DPF clubs are trimming to 53 players. You have <strong style="color:#F1F3F7;">${atRiskCount}</strong> client${atRiskCount === 1 ? "" : "s"} on the roster bubble. Take 1 pre-deadline action per at-risk client before final cuts.
                </p>
              </div>
              ${ev.clients.map((cl, idx) => {
                const isLocked = cl.status === "LOCKED IN";
                const isHigh = cl.status === "HIGH CUT RISK";
                const badgeStyle = isLocked
                  ? "background:rgba(52,211,153,0.14);color:var(--status-good);"
                  : (isHigh ? "background:rgba(248,113,113,0.14);color:var(--status-bad);" : "background:rgba(251,191,36,0.14);color:var(--status-warn);");
                const realClient = state.prospects.find(p => p.id === cl.id);
                const curTrust = realClient ? realClient.trust : cl.trust;

                return `
                  <div class="card" style="background:#131720;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                      <div>
                        <strong style="font-family:'Oswald',sans-serif;font-size:18px;color:#F1F3F7;">${escapeHtml(cl.name)} (${cl.pos} &middot; ${cl.grade} OVR)</strong>
                        <small style="display:block;color:#8F99AB;">${escapeHtml(cl.team)} &middot; ${cl.depthRole}</small>
                      </div>
                      <span class="pill" style="${badgeStyle}">${cl.outcome === "TRADED" ? "TRADED" : cl.status}</span>
                    </div>

                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;border-top:1px solid rgba(255,255,255,0.07);padding-top:6px;font-size:11.5px;">
                      <div><span style="display:block;color:#8F99AB;font-size:10px;">NON-GTD</span><strong class="font-mono-num">${fmtMoney(cl.nonGuaranteed)}</strong></div>
                      <div><span style="display:block;color:#8F99AB;font-size:10px;">TRUST</span><strong class="font-mono-num" style="color:${curTrust < 35 ? "var(--status-bad)" : "#D4B876"};">${curTrust}%</strong></div>
                      <div><span style="display:block;color:#8F99AB;font-size:10px;">CUT RISK</span><strong class="font-mono-num" style="color:${cl.cutRisk >= 50 ? "var(--status-bad)" : "#D4B876"};">${cl.outcome === "TRADED" ? "0%" : `${cl.cutRisk}%`}</strong></div>
                    </div>

                    ${cl.note ? `<small style="font-size:11.5px;color:#D4B876;">${escapeHtml(cl.note)}</small>` : ""}

                    ${!isLocked && !cl.actionTaken && cl.outcome !== "TRADED" ? `
                      <div style="display:flex;flex-direction:column;gap:5px;border-top:1px solid rgba(255,255,255,0.07);padding-top:7px;">
                        <button type="button" class="btn-action sm" style="width:100%;text-align:left;" onclick="cutdownAction(${idx}, 'pitch')">
                          Slash Salary / Restructure (-45% Cut Risk &middot; -30% Trust &middot; Cap Savings)
                        </button>
                        <button type="button" class="btn-action sm" style="width:100%;text-align:left;" onclick="cutdownAction(${idx}, 'trade')">
                          Leak Trade Demand to Media (Shop Club &middot; -25% Trust if Stuck &middot; -4 Rep)
                        </button>
                        <button type="button" class="btn-action sm" style="width:100%;text-align:left;" onclick="cutdownAction(${idx}, 'waiver')">
                          Accept Practice Squad Demotion (Saves Job &middot; -40% Trust &middot; Pay Cut)
                        </button>
                      </div>
                    ` : ""}
                  </div>
                `;
              }).join("")}
            `;
            const footerHtml = `
              <button type="button" class="btn-action primary" style="width:100%;" onclick="cutdownSimulateFinal()">
                Simulate Final Cuts
              </button>
            `;
            return { headerHtml, bodyHtml, footerHtml };
          }

          // RECAP stage
          const madeRoster = ev.clients.filter(cl => cl.outcome === "ROSTER");
          const traded = ev.clients.filter(cl => cl.outcome === "TRADED");
          const psClaimed = ev.clients.filter(cl => cl.outcome === "PRACTICE_SQUAD");
          const waived = ev.clients.filter(cl => cl.outcome === "WAIVED");

          const bodyHtml = ev.clients.length === 0 ? `
            <div class="card" style="background:#131720;border-color:rgba(201,169,98,0.28);">
              <div class="eyebrow">AUGUST 28 ROSTER CUTDOWN</div>
              <p style="margin:6px 0 0;font-size:12.5px;color:#8F99AB;line-height:1.45;">
                All 32 DPF clubs finalized their 53-man rosters. You have no Pro clients on active DPF rosters right now.
              </p>
            </div>
          ` : `
            <div class="card" style="background:#131720;border-color:rgba(201,169,98,0.35);">
              <div class="eyebrow">CUTDOWN DAY RECAP</div>
              <h3 style="margin:4px 0 4px;font-size:20px;">
                ${madeRoster.length + traded.length} on 53-Man &middot; ${psClaimed.length} Practice Squad &middot; ${waived.length} Waived
              </h3>
              <p style="margin:0;font-size:12px;color:#8F99AB;">
                ${waived.length > 0 ? `${waived.length} client(s) hit waivers and will need September tryouts in Clients → Negotiations.` : "Every client landed safely for Week 1 kickoff."}
              </p>
            </div>
            ${ev.clients.map(cl => {
              const labelMap = {
                ROSTER: "Made 53-Man Roster",
                TRADED: `Traded to ${cl.newTeam || cl.team}`,
                PRACTICE_SQUAD: "Claimed / Practice Squad",
                WAIVED: "Waived (Free Agent)"
              };
              const isBad = cl.outcome === "WAIVED";
              const isGood = cl.outcome === "ROSTER" || cl.outcome === "TRADED";
              return `
                <div class="card" style="background:#131720;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <span class="pill" style="${isBad ? "background:rgba(248,113,113,0.14);color:var(--status-bad);" : (isGood ? "background:rgba(52,211,153,0.14);color:var(--status-good);" : "")}">
                        ${escapeHtml(labelMap[cl.outcome] || "Resolved")}
                      </span>
                      <h3 style="margin:4px 0 2px;font-size:17px;">${escapeHtml(cl.name)} (${cl.pos})</h3>
                      <small style="color:#8F99AB;">${escapeHtml(cl.note || cl.team)}</small>
                    </div>
                    <div style="text-align:right;">
                      <strong class="font-mono-num" style="color:${cl.trustDelta >= 0 ? "var(--status-good)" : "var(--status-bad)"};">
                        ${cl.trustDelta >= 0 ? "+" : ""}${cl.trustDelta}% Trust
                      </strong>
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          `;

          const footerHtml = `
            <button type="button" class="btn-action primary" style="width:100%;" onclick="cutdownFinalizeRecap()">
              Continue to Season Prep
            </button>
          `;
          return { headerHtml, bodyHtml, footerHtml };
        }
      },

      TRADE_DEADLINE: {
        init(eventKey) {
          const proClients = state.prospects.filter(isCampClient);
          const scored = proClients.map(c => {
            const curTeam = getDpfTeams().find(t => t.name === c.team);
            const prestige = curTeam ? curTeam.prestige : 82;
            return { client: c, prestige };
          }).sort((a, b) => a.prestige - b.prestige);

          const inquiries = [];
          const contenders = getDpfTeams().filter(t => t.prestige >= 87);

          scored.slice(0, 3).forEach(entry => {
            const c = entry.client;
            const salM = (c.salary || 0) / 1000000;
            const buyers = contenders.filter(t => {
              if (t.name === c.team) return false;
              const tokens = String(t.need || "").toUpperCase().split(/[^A-Z]+/).filter(Boolean);
              return (tokens.includes(String(c.pos || "").toUpperCase()) || t.prestige >= 90) && t.capSpace >= salM * 0.7;
            }).sort((a, b) => b.prestige - a.prestige);

            if (buyers.length > 0 && (entry.prestige < 91 || inquiries.length === 0)) {
              const buyer = buyers[0];
              const extAav = Math.round(((c.salary || 5000000) * 1.12) / 50000) * 50000;
              const extComm = Math.round(extAav * (getProContractFeePct(c) / 100));
              inquiries.push({
                clientId: c.id,
                name: c.name,
                pos: c.pos,
                grade: c.grade,
                currentTeam: c.team,
                currentPrestige: entry.prestige,
                buyerCode: buyer.code,
                buyerName: buyer.name,
                buyerPrestige: buyer.prestige,
                buyerCap: buyer.capSpace,
                extAav,
                extComm,
                resolved: false,
                outcome: "",
                note: ""
              });
            }
          });

          return {
            type: "TRADE_DEADLINE",
            eventKey,
            title: `Year ${state.year} DPF Trade Deadline`,
            inquiries
          };
        },
        render(ev) {
          const headerHtml = `
            <div class="event-modal-badges">
              <span class="pill">TRADE DEADLINE</span>
              <span class="font-mono-num" style="font-size:11px;color:#8F99AB;">${escapeHtml(getDateString())}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
              <h2 id="eventModalTitle" style="margin:0;font-family:'Oswald',sans-serif;font-size:22px;color:#F1F3F7;">${escapeHtml(ev.title)}</h2>
              <span class="font-mono-num" style="font-size:12px;color:#D4B876;">${fmtExact(state.capital)} &middot; ${state.reputation} Rep</span>
            </div>
          `;

          const allDone = ev.inquiries.every(inq => inq.resolved);
          const bodyHtml = ev.inquiries.length === 0 ? `
            <div class="card" style="background:#131720;border-color:rgba(201,169,98,0.28);">
              <div class="eyebrow">NOVEMBER 3 DEADLINE WIRE</div>
              <p style="margin:6px 0 0;font-size:12.5px;color:#8F99AB;line-height:1.45;">
                No contending franchises submitted inbound trade inquiries for your Pro roster ahead of this year's deadline.
              </p>
            </div>
          ` : `
            <div class="card" style="background:#131720;border-color:rgba(201,169,98,0.28);">
              <div class="eyebrow">CONTENDER TRADE INQUIRIES</div>
              <p style="margin:6px 0 0;font-size:12.5px;color:#8F99AB;line-height:1.45;">
                Playoff contenders are calling about <strong style="color:#F1F3F7;">${ev.inquiries.length}</strong> of your Pro clients. Choose how to play each inquiry before the 4 PM deadline.
              </p>
            </div>
            ${ev.inquiries.map((inq, idx) => `
              <div class="card" style="background:#131720;display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <div>
                    <strong style="font-family:'Oswald',sans-serif;font-size:18px;color:#F1F3F7;">${escapeHtml(inq.name)} (${inq.pos} &middot; ${inq.grade} OVR)</strong>
                    <small style="display:block;color:#8F99AB;">Current: ${escapeHtml(inq.currentTeam)} &rarr; Buyer: <strong style="color:#D4B876;">${escapeHtml(inq.buyerName)}</strong></small>
                  </div>
                  <span class="pill">${inq.resolved ? "RESOLVED" : `${inq.buyerPrestige} PRES`}</span>
                </div>

                ${inq.resolved ? `
                  <div style="padding-top:6px;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:#D4B876;">
                    ${escapeHtml(inq.note)}
                  </div>
                ` : `
                  <div style="display:flex;flex-direction:column;gap:6px;border-top:1px solid rgba(255,255,255,0.08);padding-top:8px;">
                    <button type="button" class="btn-action primary sm" style="width:100%;text-align:left;" onclick="tradeDeadlineAction(${idx}, 'extend')">
                      1. Push for Trade + Extension (+${fmtExact(inq.extComm)} fee, +10% Trust &middot; 35% pull-out risk)
                    </button>
                    <button type="button" class="btn-action sm" style="width:100%;text-align:left;" onclick="tradeDeadlineAction(${idx}, 'greenlight')">
                      2. Greenlight Move to Contender (+5% Trust &middot; +3 Rep &middot; Playoff exposure)
                    </button>
                    <button type="button" class="btn-action sm" style="width:100%;text-align:left;" onclick="tradeDeadlineAction(${idx}, 'leverage')">
                      3. Leverage Current GM (Loyalty bonus or -8% Trust backfire)
                    </button>
                  </div>
                `}
              </div>
            `).join("")}
          `;

          const footerHtml = `
            <button type="button" class="btn-action primary" style="width:100%;" ${!allDone ? "disabled" : ""} onclick="tradeDeadlineFinalize()">
              ${allDone ? "Continue Season" : "Resolve All Inquiries to Continue"}
            </button>
          `;

          return { headerHtml, bodyHtml, footerHtml };
        }
      },

      DOMINION_CROWN: {
        init(eventKey) {
          return dominionCrownBuildPayload(eventKey);
        },
        render(ev) {
          const headerHtml = `
            <div class="event-modal-badges">
              <span class="pill">DOMINION CROWN &amp; AWARDS</span>
              <span class="font-mono-num" style="font-size:11px;color:#8F99AB;">${escapeHtml(getDateString())}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
              <h2 id="eventModalTitle" style="margin:0;font-family:'Oswald',sans-serif;font-size:22px;color:#F1F3F7;">${escapeHtml(ev.title)}</h2>
              <span class="font-mono-num" style="font-size:12px;color:#D4B876;">${fmtExact(state.capital)} &middot; ${state.reputation} Rep</span>
            </div>
          `;

          const bodyHtml = `
            <div class="card" style="background:#1A1F2B;border-color:rgba(201,169,98,0.45);">
              <div class="eyebrow">YEAR ${state.year} CHAMPION</div>
              <h3 style="margin:4px 0 4px;font-size:22px;color:#D4B876;">${escapeHtml(ev.championName)}</h3>
              <p style="margin:0;font-size:12.5px;color:#F1F3F7;line-height:1.45;">
                ${ev.champClients.length
                  ? `Your client${ev.champClients.length > 1 ? "s" : ""} <strong style="color:#D4B876;">${ev.champClients.map(c => escapeHtml(c.name)).join(", ")}</strong> won the Dominion Crown!`
                  : (ev.playoffClients.length
                    ? `${ev.playoffClients.length} of your clients competed in the DPF Playoffs.`
                    : "The Dominion Crown concluded for the season.")}
              </p>
            </div>

            <div class="card" style="background:#131720;">
              <div class="eyebrow" style="margin-bottom:6px;">ALL-DPF HONORS &amp; BONUSES</div>
              ${ev.honorees.length ? ev.honorees.map(h => `
                <div class="line">
                  <span>${escapeHtml(h.name)} (${h.pos} &middot; ${h.grade} OVR)</span>
                  <strong class="font-mono-num" style="color:var(--status-good);">+${fmtExact(h.bonus)}</strong>
                </div>
              `).join("") : `<p style="margin:0;font-size:12px;color:#8F99AB;">No clients qualified for All-DPF postseason bonuses this year.</p>`}
              <div class="line" style="border-top:1px solid rgba(255,255,255,0.08);margin-top:4px;">
                <span>Total Performance Bonuses</span>
                <strong class="font-mono-num" style="color:var(--status-good);">+${fmtExact(ev.totalBonus)}</strong>
              </div>
              <div class="line">
                <span>Permanent Agency Reputation Gain</span>
                <strong class="font-mono-num" style="color:#D4B876;">+${ev.repGain} Rep</strong>
              </div>
            </div>

            ${(() => {
              const yShort = `Y${state.year} `;
              const yLong = `Year ${state.year} `;
              const yearTxs = (state.transactions || []).filter(tx => {
                const d = String(tx.date || "");
                return (d.startsWith(yShort) || d.startsWith(yLong)) && tx.label !== "Founder seed capital";
              });
              const grossRev = yearTxs.filter(tx => tx.amount > 0).reduce((s, tx) => s + tx.amount, 0) + (ev.totalBonus || 0);
              const totalBurn = yearTxs.filter(tx => tx.amount < 0).reduce((s, tx) => s + tx.amount, 0);
              const netProfit = grossRev + totalBurn;
              const hq = getHqConfig();
              const nextHq = hq.nextUpgradeCost ? getHqConfig(state.facilityTier + 1) : null;
              return `
                <div class="card" style="background:#131720;">
                  <div class="eyebrow" style="margin-bottom:6px;">YEAR ${state.year} PROFIT &amp; TIER SUMMARY</div>
                  <div class="line"><span>Gross Agency Revenue</span><strong class="font-mono-num" style="color:var(--status-good);">+${fmtExact(grossRev)}</strong></div>
                  <div class="line"><span>Operating &amp; Recruiting Burn</span><strong class="font-mono-num" style="color:var(--status-bad);">${fmtExact(totalBurn)}</strong></div>
                  <div class="line" style="border-top:1px solid rgba(255,255,255,0.08);margin-top:4px;">
                    <span>Net Year-${state.year} Profit</span>
                    <strong class="font-mono-num" style="color:${netProfit >= 0 ? "var(--status-good)" : "var(--status-bad)"};">${netProfit >= 0 ? "+" : ""}${fmtExact(netProfit)}</strong>
                  </div>
                  <div class="line">
                    <span>HQ Progression (${hq.name})</span>
                    <strong class="font-mono-num" style="color:#D4B876;">${nextHq ? `${fmtExact(state.capital + (ev.totalBonus || 0))} / ${fmtExact(hq.nextUpgradeCost)} for ${nextHq.name}` : "Max Tier Reached"}</strong>
                  </div>
                </div>
              `;
            })()}

            <div class="card" style="background:#131720;">
              <div class="eyebrow" style="margin-bottom:6px;">OFFSEASON OUTLOOK</div>
              <p style="margin:0;font-size:12px;color:#8F99AB;line-height:1.45;">
                Starting the new offseason will advance the league to <strong style="color:#F1F3F7;">Year ${state.year + 1} · Jan 1</strong>, apply OVR progression &amp; aging curves, expire completed contracts into Free Agency, and generate a fresh High School, College, Draft, and Pro prospect class.
              </p>
            </div>
          `;

          const footerHtml = `
            <button type="button" class="btn-action primary" style="width:100%;" onclick="dominionCrownFinalize()">
              Start New Offseason
            </button>
          `;

          return { headerHtml, bodyHtml, footerHtml };
        }
      },
      TRANSFER_PORTAL: {
        init(eventKey) {
          const cases=state.prospects.filter(isPortalClient).map(c=>({id:c.id,name:c.name,offers:portalOffers(c),resolved:false,note:""})).filter(c=>c.offers.length);
          return {type:"TRANSFER_PORTAL",eventKey,title:"College Transfer Portal",cases};
        },
        render(ev){return renderPortalEvent(ev);}
      },
      SPONSORSHIP: {
        init(eventKey) {
          const cases=state.prospects.filter(c=>c.signed).map(c=>({id:c.id,name:c.name,offers:eligibleSponsors(c).map(sp=>sp.id),resolved:false,note:""})).filter(c=>c.offers.length);
          return {type:"SPONSORSHIP",eventKey,title:"Brand Partnership Summit",cases};
        },
        render(ev){return renderSponsorEvent(ev);}
      },
      TRAINING_CAMP: {
        init(eventKey) {
          const cases=state.prospects.filter(isCampClient).map(c=>({id:c.id,name:c.name,pos:c.pos,team:c.team,grade:c.grade,roll:Math.random(),resolved:false,note:""}));
          return {type:"TRAINING_CAMP",eventKey,title:`Year ${state.year} DPF Training Camp`,cases,repGain:0,cashBonus:0};
        },
        render(ev){return renderCampEvent(ev);}
      }
    };

    function isCampClient(c){
      return c.signed && c.stage==="Pro" && !!c.team && !/free agent|unrestricted fa/i.test(c.team) && Number(c.salary)>0;
    }
    function isPortalClient(c){
      return c.signed && c.pipelineType==="Transfer Portal" && c.stage==="College" && c.nilSignedYear!==state.year && !(c.pitchCooldownUntil>getCurrentDayNumber()) && COLLEGES.some(col=>col.name!==c.team);
    }
    function portalOffers(c){
      const choices=COLLEGES.filter(col=>col.name!==c.team),best=fn=>[...choices].sort((a,b)=>fn(b)-fn(a))[0];
      const selected=[best(col=>col.nilPool),best(col=>col.prestige),best(col=>portalRole(c,col).score*100-col.prestige+col.dev*.2)];
      for(const col of [...choices].sort((a,b)=>b.dev+b.prestige-a.dev-a.prestige))if(new Set(selected).size<3&&!selected.includes(col))selected.push(col);
      return [...new Set(selected)].filter(Boolean).map(col=>col.id);
    }
    function portalRole(c,col){
      const competition=80+(col.prestige-87)*.85;
      const edge=c.grade-competition;
      return edge>=2?{label:"Projected starter",score:3,modifier:2}:edge>=-3?{label:"Starting job competition",score:2,modifier:0}:{label:"Developmental rotation",score:1,modifier:-2};
    }
    function portalTerms(c,col){
      const nil=Math.round(col.nilPool*18000*(c.grade/85)/5000)*5000;
      const priority=c.portalPriority;
      const fit=priority==="NIL / Rev-Share"?col.nilPool>=15.5:priority==="Contender Exposure"?col.prestige>=92:portalRole(c,col).score===3;
      return {nil,fee:Math.round(nil*getMarketingFeePct(c)/100),fit};
    }
    function currentEventCase(ev){return ev.cases.find(x=>!x.resolved);}
    function renderEventRecap(ev,kicker){
      return {headerHtml:eventHeading(kicker,ev.title),bodyHtml:`<div class="card"><h3>Results</h3>${ev.cases.map(c=>`<div style="padding:9px 0;border-top:1px solid var(--line-subtle);"><strong>${escapeHtml(c.name)}</strong><div>${escapeHtml(c.note)}</div></div>`).join("")}</div>`,footerHtml:calendarButton("Return to HQ","finish")};
    }
    function eventLastResult(ev){
      const last=ev.cases.filter(x=>x.resolved).at(-1);
      return last?`<div class="card" style="border-color:var(--accent-gold);"><strong>${escapeHtml(last.name)}</strong><p>${escapeHtml(last.note)}</p></div>`:"";
    }
    function eventCaseHeading(ev,item,c,quote){
      return `<div class="card"><div class="eyebrow">CLIENT ${ev.cases.indexOf(item)+1} OF ${ev.cases.length}</div><h2 style="margin:5px 0;">${escapeHtml(item.name)} · ${escapeHtml(c?.pos||item.pos||"")}</h2><small>${escapeHtml(c?.team||item.team||"")} · ${Number(c?.grade||item.grade)||0} OVR</small>${quote?`<p>“${escapeHtml(quote)}”</p>`:""}</div>`;
    }
    function renderPortalEvent(ev){
      const item=currentEventCase(ev);
      if(!item)return renderEventRecap(ev,"TRANSFER PORTAL");
      const c=state.prospects.find(p=>p.id===item.id);
      const quote={"Starting Snaps":"I need a place where I can get on the field and develop.","NIL / Rev-Share":"I need the best NIL package I can get.","Contender Exposure":"I want to play meaningful games on a national stage."}[c?.portalPriority]||"Find a better football opportunity.";
      const eligible=!!c&&isPortalClient(c);
      const bodyHtml=eventLastResult(ev)+eventCaseHeading(ev,item,c,quote)+(eligible?item.offers.map(id=>{
        const col=COLLEGES.find(x=>x.id===id);if(!col)return "";
        const t=portalTerms(c,col),role=portalRole(c,col);
        return `<div class="card"><div style="display:flex;align-items:center;gap:10px;">${collegeLogo(col,44)}<div><strong>${escapeHtml(col.name)}</strong><small style="display:block;">${escapeHtml(col.conf)}</small></div></div><h3>${fmtExact(t.nil)} NIL</h3><div class="line"><span>Role</span><strong>${escapeHtml(role.label)} (${role.modifier>0?"+":""}${role.modifier} game score)</strong></div><div class="line"><span>Program strength / development</span><strong>${col.prestige} / ${col.dev}</strong></div><div class="line"><span>Agency fee</span><strong>${fmtExact(t.fee)}</strong></div>${calendarButton("Commit to "+col.name,"portal-"+id,false,t.fit?"Matches client priority":"Does not meet stated priority; trust may fall.")}</div>`;
      }).join(""):"<p>Client is no longer eligible for a transfer.</p>");
      return {headerHtml:eventHeading("TRANSFER PORTAL",ev.title),bodyHtml,footerHtml:calendarButton("Remain at current school","skip",false,"Current NIL: "+fmtMoney(Number(c?.salary)||0)+". No new commission.")};
    }
    function resolvePortalEvent(action){
      const ev=state.pendingEvent,item=ev&&currentEventCase(ev);
      if(ev?.type!=="TRANSFER_PORTAL"||!item)return;
      const c=state.prospects.find(p=>p.id===item.id);
      if(action==="skip"){item.note="Stayed at current school.";item.resolved=true;}
      else{
        const id=action.slice(7),col=COLLEGES.find(x=>x.id===id);
        if(!action.startsWith("portal-")||!col||!item.offers.includes(id)||!c||col.name===c.team||!isPortalClient(c))return;
        const t=portalTerms(c,col);
        c.team=col.name;c.stage="College";c.salary=t.nil;c.guaranteed=t.nil;c.contractYears=1;c.nilSignedYear=state.year;c.pitchCooldownUntil=0;c.agentFee=getMarketingFeePct(c);
        c.trust=Math.max(0,Math.min(100,c.trust+(t.fit?8:-4)));
        c.portalDevelopmentYear=state.year;c.portalDevelopmentBonus=col.dev>=92?3:col.dev>=88?2:1;c.portalRoleModifier=portalRole(c,col).modifier;
        state.capital+=t.fee;adjustAgencyReputation(4);state.careerStats.dealsClosed++;state.careerStats.contractVolume+=t.nil;
        state.transactions.unshift({date:getDateString(),label:`Transfer portal NIL: ${c.name} to ${col.name}`,amount:t.fee});
        c.careerPlanHistory=(c.careerPlanHistory||[]).slice(-5);c.careerPlanHistory.push(`Year ${state.year}: Transferred to ${col.name}; ${fmtMoney(t.nil)} NIL.`);
        state.news=[`${c.name} commits to ${col.name} on a ${fmtMoney(t.nil)} NIL package.`,...(state.news||[])].slice(0,14);
        item.note=`${col.name} · ${fmtMoney(t.nil)} NIL · +${fmtExact(t.fee)} fee · ${t.fit?"+8":"-4"} trust. Development bonus +${c.portalDevelopmentBonus} XP per game this season.`;item.resolved=true;
      }
      saveState();openEventModal();
    }

    function sponsorEligible(c,sp){
      const active=Array.isArray(c.sponsors)?c.sponsors:[];
      return c.signed&&c.grade>=sp.minGrade&&!active.includes(sp.name)&&!active.some(n=>SPONSORS.find(x=>x.name===n)?.exclusivity===sp.exclusivity)&&!((c.sponsorCooldowns||{})[sp.id]>getCurrentDayNumber());
    }
    function eligibleSponsors(c){return SPONSORS.filter(sp=>sponsorEligible(c,sp));}
    function sponsorTerms(c,sp,kind){
      const full=kind==="full",payout=Math.round(sp.payout*(full?1:.75));
      return {payout,fee:Math.round(payout*getMarketingFeePct(c)/100),weeks:full?3:0};
    }
    function sponsorPitchOdds(c,sp){return Math.min(95,Math.max(25,55+(c.grade-sp.minGrade)*3+Math.round(state.reputation*.25)+(state.origin==="marketing"?12:0)+(state.staff.includes("marketing")?10:0)));}
    function renderSponsorEvent(ev){
      const item=currentEventCase(ev);
      if(!item)return renderEventRecap(ev,"BRAND PARTNERSHIPS");
      const c=state.prospects.find(p=>p.id===item.id);
      const focus=c?getClientPriorities(c).topLabel:"";
      const bodyHtml=eventLastResult(ev)+eventCaseHeading(ev,item,c,focus==="Money"?"I’m open to a bigger commitment if the money is right.":"I want a good sponsorship without distracting from football.")+
      item.offers.map(id=>{
        const sp=SPONSORS.find(x=>x.id===id);if(!sp||!c||!sponsorEligible(c,sp))return "";
        const full=sponsorTerms(c,sp,"full"),light=sponsorTerms(c,sp,"light");
        return `<div class="card"><strong>${escapeHtml(sp.name)}</strong><small style="display:block;">${escapeHtml(sp.exclusivity)} · exclusive</small><p>${escapeHtml(sp.desc)}</p>${calendarButton("Full campaign · "+fmtMoney(full.payout),"brand-full-"+id,false,fmtExact(full.fee)+" agency fee · first 3 game weeks: −3 performance score")}${calendarButton("Light campaign · "+fmtMoney(light.payout),"brand-light-"+id,false,fmtExact(light.fee)+" agency fee · no game-week penalty")}</div>`;
      }).join("");
      return {headerHtml:eventHeading("BRAND PARTNERSHIPS",ev.title),bodyHtml,footerHtml:calendarButton("Decline campaigns","skip")};
    }
    function resolveSponsorEvent(action){
      const ev=state.pendingEvent,item=ev&&currentEventCase(ev);
      if(ev?.type!=="SPONSORSHIP"||!item)return;
      const c=state.prospects.find(p=>p.id===item.id);
      if(action==="skip"){item.note="No new brand deal.";item.resolved=true;}
      else{
        const match=/^brand-(full|light)-(.+)$/.exec(action);
        if(!match||!c||!item.offers.includes(match[2]))return;
        const sp=SPONSORS.find(x=>x.id===match[2]);if(!sp||!sponsorEligible(c,sp))return;
        const t=sponsorTerms(c,sp,match[1]),money=getClientPriorities(c).topLabel==="Money";
        c.sponsors=Array.isArray(c.sponsors)?c.sponsors:[];c.sponsors.push(sp.name);
        c.sponsorCampaignYear=state.year;c.sponsorCampaignWeeks=t.weeks;
        const trust=money?(t.weeks?8:3):(t.weeks?1:6);
        c.trust=Math.min(100,c.trust+trust);
        state.capital+=t.fee;adjustAgencyReputation(3);
        state.careerStats.dealsClosed++;state.careerStats.contractVolume+=t.payout;
        state.transactions.unshift({date:getDateString(),label:`${c.name} × ${sp.name} brand fee`,amount:t.fee});
        item.note=`${sp.name} · ${fmtMoney(t.payout)} deal · +${fmtExact(t.fee)} fee · +${trust} trust${t.weeks?" · 3 game weeks of campaign obligations":""}.`;item.resolved=true;
      }
      saveState();openEventModal();
    }

    function campOdds(c){
      const team=getDpfTeams().find(t=>t.name===c.team);
      return Math.max(30,Math.min(88,55+(c.grade-80)*2+(team&&getProDepthRole(team,c).edge>=7?10:0)));
    }
    function renderCampEvent(ev){
      const item=currentEventCase(ev);
      if(!item)return renderEventRecap(ev,"TRAINING CAMP");
      const c=state.prospects.find(p=>p.id===item.id);
      if(!c||!isCampClient(c))return {headerHtml:eventHeading("TRAINING CAMP",ev.title),bodyHtml:eventCaseHeading(ev,item,c,"No active roster spot."),footerHtml:calendarButton("Skip","skip")};
      const team=getDpfTeams().find(t=>t.name===c.team),role=team?getProDepthRole(team,c).short:"Camp battle";
      const odds=campOdds(c),risk=cutdownEvaluateClient(c).cutRisk;
      return {headerHtml:eventHeading("TRAINING CAMP",ev.title),bodyHtml:eventLastResult(ev)+eventCaseHeading(ev,item,c,"I’m trying to secure my role before cutdown.")+`<div class="card"><div class="line"><span>Current role</span><strong>${escapeHtml(role)}</strong></div><div class="line"><span>Estimated cut risk</span><strong>${risk}%</strong></div>${calendarButton("Compete for first-team reps","camp-reps",false,`${odds}% chance of strong camp: cut risk −18 points, form +4. Failure: cut risk +12, form −3.`)}${calendarButton("Fund private coaching · $2,500","camp-film",state.capital<2500,"Cut risk −10 points, form +2, +30 development XP.")}${calendarButton("Prioritize recovery & film","camp-recovery",false,"Cut risk −5 points, form +1, +4 trust. Free.")}</div>`,footerHtml:""};
    }
    function trainingCampResolve(idx,choice){
      const ev=state.pendingEvent;
      if(ev?.type!=="TRAINING_CAMP")return;
      const item=currentEventCase(ev),c=item&&state.prospects.find(p=>p.id===item.id);
      if(!item||ev.cases[idx]!==item||item.resolved)return;
      if(!c||!isCampClient(c)){if(choice!=="skip")return;item.note="No active roster spot.";item.resolved=true;saveState();openEventModal();return;}
      if(choice==="media")choice="recovery";
      if(!["reps","film","recovery"].includes(choice)||choice==="film"&&state.capital<2500)return;
      let risk,form,xp=0,trust=0;
      if(choice==="reps"){
        const good=(Number.isFinite(item.roll)?item.roll:Math.random())*100<campOdds(c);
        risk=good?-18:12;form=good?4:-3;trust=good?5:-3;
      }else if(choice==="film"){
        risk=-10;form=2;xp=30;trust=2;state.capital-=2500;
        state.transactions.unshift({date:getDateString(),label:`Private camp coaching: ${c.name}`,amount:-2500});
      }else{risk=-5;form=1;trust=4;}
      c.campReport={year:state.year,risk,form,choice};c.careerForm=Math.max(-12,Math.min(12,(Number(c.careerForm)||0)+form));c.careerDevelopmentXP=(Number(c.careerDevelopmentXP)||0)+xp;c.trust=Math.max(0,Math.min(100,c.trust+trust));
      const nextRisk=cutdownEvaluateClient(c).cutRisk;
      item.note=`${choice==="reps"?(risk<0?"Won first-team reps":"Lost the camp battle"):choice==="film"?"Private coaching completed":"Recovered and studied film"} · Cut risk now ${nextRisk}% · Form ${form>0?"+":""}${form} · Trust ${trust>0?"+":""}${trust}${xp?" · +"+xp+" development XP":""}.`;
      item.resolved=true;saveState();openEventModal();
    }
    function trainingCampFinalize(){
      const ev=state.pendingEvent;
      if(ev?.type!=="TRAINING_CAMP"||ev.cases.some(c=>!c.resolved))return;
      completeGenericEvent();
    }

    function eventHeading(kicker,title) {
      return `<div class="eyebrow">${escapeHtml(kicker)} · ${escapeHtml(getDateString())}</div><h2 id="eventModalTitle" style="font-size:24px;margin:5px 0;">${escapeHtml(title)}</h2><small>Agency capital: ${fmtExact(state.capital)}</small>`;
    }

    function calendarButton(label,action,disabled=false,detail="") {
      return `<button type="button" class="btn-action ${action==="next"||action==="finish"?"primary":""}" style="width:100%;margin-top:7px;text-align:left;white-space:normal;" data-calendar-action="${escapeHtml(action)}" ${disabled?"disabled":""}>${escapeHtml(label)}${detail?`<small style="display:block;font-weight:400;opacity:.85;margin-top:3px;">${escapeHtml(detail)}</small>`:""}</button>`;
    }

    function renderWeekRecap(recap,dividends) {
      if (!recap && !dividends) return "";
      return `<div class="card"><div class="eyebrow">GAME WEEK PAYOFF</div>
        <div class="line"><span>Contract installments</span><strong>${fmtExact(Number(recap?.installments)||0)}</strong></div>
        ${dividends?`<div class="line"><span>Franchise dividends</span><strong>${fmtExact(dividends)}</strong></div>`:""}
        ${(recap?.entries||[]).map(e=>`<div style="padding:10px 0;border-top:1px solid var(--line-subtle);"><strong>${escapeHtml(e.name)} · ${escapeHtml(e.pos)}</strong><strong style="float:right;color:#D4B876;">${escapeHtml(e.grade)}</strong><div>${escapeHtml(e.stats)}</div><small>${escapeHtml(e.note)}</small></div>`).join("")}</div>`;
    }

    function renderCombineResult(a) {
      const r = a.result;
      if (!r) return "";
      if (r.skipped) return "<p>Workout skipped.</p>";
      return `<div class="line"><span>40-yard dash</span><strong>${Number(r.dash).toFixed(2)}s</strong></div>
        <div class="line"><span>Position drills</span><strong>${escapeHtml(r.drills)}</strong></div>
        ${a.signed ? `<div class="line"><span>Draft projection</span><strong style="color:#D4B876;">#${r.before} → #${r.after}</strong></div>
        <p>${r.after<r.before?"Stock rising":r.after>r.before?"Stock falling":"Stock holding"} · ${escapeHtml(r.plan)}</p>` : `<p>${r.scouted?"Scouting verified on the recruiting board.":"Public workout observed."}</p>`}
        ${r.cost?`<small>Cost: ${fmtExact(r.cost)}</small>`:""}`;
    }

    function resolveCombineWorkout(action) {
      const ev = state.pendingEvent;
      if (ev?.type !== "COMBINE") return false;
      const a = ev.athletes[ev.activeIdx];
      if (!a || a.result) return false;
      const p = state.prospects.find(x=>x.id===a.id);
      if (!p) {if(action!=="skip") return false; a.result={skipped:true};saveState();return true;}
      if (a.signed !== p.signed) return false;
      const allowed = a.signed?["safe","full","prep"]:["watch","scout"];
      if (!allowed.includes(action) || (action==="scout" && p.scouted)) return false;
      const cost = action==="prep"?2500:action==="scout"?getScoutCost():0;
      if (state.capital < cost) return false;
      const roll = Math.max(0,Math.min(1,Number(a.roll)||0));
      const drillRoll = Math.max(0,Math.min(1,Number(a.drillRoll)||0));
      const form = Math.max(-12,Math.min(12,Number(p.careerForm)||0));
      const ability = Math.max(35,Math.min(99,Number(p.grade)||65));
      const quality = roll + (ability-80)*0.007 + form*0.01 + (p.trait==="Combine Freak"?0.12:0);
      const modifier = !a.signed?0:action==="safe"?Math.max(-2,Math.min(2,Math.round((quality-0.5)*4))):Math.max(-7,Math.min(7,Math.round((quality-0.5+(action==="prep"?0.16:0))*14)));
      const base = {QB:4.76,RB:4.47,WR:4.43,TE:4.67,OL:5.22,OT:5.17,OG:5.22,C:5.20,DL:4.94,DE:4.76,DT:5.04,LB:4.70,CB:4.42,S:4.51,FS:4.51,SS:4.55,K:4.95,P:4.98}[p.pos] || 4.85;
      const dash = Math.round((base+(0.5-quality)*0.27+(drillRoll-0.5)*0.06)*100)/100;
      const drills = quality>=0.78?"Excellent":quality>=0.42?"Solid":"Inconsistent";
      const before = a.signed?getProjectedDraftSlot(p,a.signedIdx).projPick:null;
      if (a.signed) p.combineReport = {year:state.year,modifier,dash,drills,plan:action};
      if (action==="scout") {
        p.scouted=true;
        p.combineStatus="Combine Verified";
        if (!p.trait) p.trait=PROSPECT_TRAITS[p.grade%PROSPECT_TRAITS.length];
      }
      if (a.signed && !["Pro Day Verified","Minor Tweaked Pull"].includes(p.combineStatus)) p.combineStatus="Combine Verified";
      const after = a.signed?getProjectedDraftSlot(p,a.signedIdx).projPick:null;
      if (a.signed) p.projRound = "Rd "+Math.ceil(after/32);
      if (cost) {
        state.capital -= cost;
        state.transactions.unshift({date:getDateString(),label:`Combine ${action==="prep"?"specialist prep":"scouting"}: ${p.name}`,amount:-cost});
      }
      a.result={dash,drills,modifier,before,after,cost,scouted:p.scouted,plan:{safe:"Controlled workout",full:"Full testing",prep:"Specialist prep",watch:"Public workout",scout:"Verified scouting"}[action]};
      saveState();
      return true;
    }

    function handleCalendarEventClick(event) {
      const ev=state.pendingEvent;
      if (!ev) return;
      const button=event.target.closest("button[data-calendar-action],button[data-week-case]");
      if (!button || button.disabled) return;
      if (button.hasAttribute("data-week-case") && ev.type==="GAME_WEEK") {
        const decisions=(ev.messageIds||[]).map(id=>state.inbox.find(m=>m.id===id)).filter(Boolean);
        const msg=decisions[Number(button.dataset.weekCase)];
        if (msg && resolveInboxDilemma(msg.id,Number(button.dataset.weekOption))) openEventModal();
        return;
      }
      const action=button.dataset.calendarAction;
      if (ev.type==="COMBINE") {
        if (action==="next" && ev.athletes[ev.activeIdx]?.result) {ev.activeIdx++;saveState();openEventModal();}
        else if (action==="finish" && ev.activeIdx>=ev.athletes.length) completeGenericEvent();
        else if (resolveCombineWorkout(action)) openEventModal();
      } else if(ev.type==="DRAFT"){
        if(action==="draft-start")draftStartTicker();
        else if(action==="draft-pick")draftAdvancePick(1);
        else if(action==="draft-jump")draftJumpToNextClient();
        else if(["draft-lobby","draft-leak","draft-patient"].includes(action))draftIntervene(action.slice(6));
        else if(action==="draft-next"&&ev.stage==="SELECTION"){ev.stage=ev.clients.every(c=>c.drafted)?"RECAP":"TICKER";saveState();openEventModal();}
        else if(action==="draft-finish")draftFinalizeRecap();
      } else if(ev.type==="FREE_AGENCY"){
        if(/^fa-select-\d+$/.test(action))faSelectOffer(Number(action.slice(10)));
        else if(action==="fa-money")faCounter("money");
        else if(action==="fa-security")faCounter("security");
        else if(action==="fa-sign")faAcceptOffer(ev.clients[ev.activeIdx]?.selectedOfferIdx);
        else if(action==="fa-skip")faSkipClient();
        else if(action==="fa-finish")faFinalizeRecap();
      } else if(ev.type==="TRANSFER_PORTAL"||ev.type==="SPONSORSHIP"||ev.type==="TRAINING_CAMP"){
        const item=currentEventCase(ev);
        if(action==="finish"&&!item)completeGenericEvent();
        else if(ev.type==="TRANSFER_PORTAL")resolvePortalEvent(action);
        else if(ev.type==="SPONSORSHIP")resolveSponsorEvent(action);
        else if(item&&(action.startsWith("camp-")||action==="skip"))trainingCampResolve(ev.cases.indexOf(item),action==="skip"?"skip":action.slice(5));
      } else if (["GAME_WEEK","YEAR_START"].includes(ev.type)) {
        if (action==="finish" || (ev.type==="YEAR_START" && action==="market")) {
          completeGenericEvent();
          if (action==="market") switchTab("Market");
        }
      }
    }

    function startInteractiveEvent(eventType, eventKey) {
      const handler = EVENT_HANDLERS[eventType];
      if (!handler) return null;
      const payload = handler.init(eventKey);
      const list = payload?.clients || payload?.cases || payload?.inquiries || payload?.athletes;
      if (!payload || (Array.isArray(list) && !list.length)) {
        state.completedEvents[eventKey] = true;
        return null;
      }
      state.pendingEvent = payload;
      return payload;
    }


    // Milestones celebrate existing outcomes; no additional cash, rating or reputation rewards.
    const milestoneQueue = [];
    function queueCareerMilestone(kind, title, detail, opts = {}) {
      const id = String(opts.id || `${kind}:${title}:${state.year}`);
      state.milestoneArchive = Array.isArray(state.milestoneArchive) ? state.milestoneArchive : [];
      if (state.milestoneArchive.some(m => m.id === id)) return;
      const m = {id, kind:String(kind), title:String(title), detail:String(detail),
        year:Number(opts.year || state.year), date:getDateString(),
        symbol:String(opts.symbol || '★'), athlete:String(opts.athlete || '')};
      state.milestoneArchive.unshift(m);
      state.milestoneArchive = state.milestoneArchive.slice(0,120);
      saveState();
      milestoneQueue.push(m);
      if (!document.getElementById('careerMilestoneMask')?.classList.contains('open')) showNextCareerMilestone();
    }
    function closeCareerMilestones() {
      milestoneQueue.length = 0;
      const mask = document.getElementById('careerMilestoneMask');
      if (mask) {mask.classList.remove('open'); mask.innerHTML='';}
    }
    function milestoneViewLegacy() {
      closeCareerMilestones();
      openAwardsDrawer();
    }
    function showNextCareerMilestone() {
      let mask = document.getElementById('careerMilestoneMask');
      if (!mask) {
        mask = document.createElement('div'); mask.id='careerMilestoneMask';
        mask.className='milestone-mask';mask.setAttribute('role','dialog');
        mask.setAttribute('aria-modal','true');document.body.appendChild(mask);
      }
      const m = milestoneQueue.shift();
      if (!m) {closeCareerMilestones();return;}
      mask.innerHTML = `<div class="milestone-panel"><div class="milestone-kicker">${escapeHtml(m.kind)}</div>
        <div class="milestone-crest" aria-hidden="true">${escapeHtml(m.symbol)}</div>
        <div class="milestone-title">${escapeHtml(m.title)}</div>
        <div class="milestone-detail">${escapeHtml(m.detail)}</div>
        <div class="milestone-meta">Year ${m.year} · Added to agency legacy</div>
        <div class="milestone-actions"><button class="btn-action" type="button" onclick="milestoneViewLegacy()">View Legacy</button>
        <button class="btn-action primary" type="button" onclick="showNextCareerMilestone()">Continue</button></div></div>`;
      mask.classList.add('open');mask.querySelector('button:last-child')?.focus();
    }

    function openEventModal() {
      if (!state.pendingEvent) return;
      const handler = EVENT_HANDLERS[state.pendingEvent.type];
      if (!handler) return;
      const view = handler.render(state.pendingEvent);
      document.getElementById("eventModalHeader").innerHTML = view.headerHtml;
      const body = document.getElementById("eventModalBody");
      const footer = document.getElementById("eventModalFooter");
      body.innerHTML = (state.pendingEvent.weeklyRecap ? renderWeekRecap(state.pendingEvent.weeklyRecap, 0) : "") + view.bodyHtml;
      footer.innerHTML = view.footerHtml;
      body.scrollTop=0;
      body.onclick = handleCalendarEventClick;
      footer.onclick = handleCalendarEventClick;
      document.getElementById("eventModal").classList.add("open");
    }

    function closeEventModal() {
      document.getElementById("eventModal").classList.remove("open");
    }

    function completeGenericEvent() {
      const ev = state.pendingEvent;
      if (!ev) { closeEventModal(); return; }
      state.completedEvents = state.completedEvents || {};
      state.completedEvents[ev.eventKey] = true;
      state.pendingEvent = null;
      closeEventModal();
      saveState();
      renderAll();
      showNotice(`${ev.title} complete.`);
    }

    function draftStartTicker() {
      if (!state.pendingEvent || state.pendingEvent.type !== "DRAFT" || state.pendingEvent.stage !== "BOARD") return;
      state.pendingEvent.stage = "TICKER";
      saveState();
      openEventModal();
    }

    function assignDraftedClient(cl, team, pick) {
      const round = Math.ceil(pick / 32);
      const contract = getRookieContractForPick(pick);
      const feePct = getProContractFeePct(cl);
      const totalCommission = Math.round(contract.annual * (feePct / 100));
      const commission = Math.round(totalCommission * 0.40);
      cl.agentFee = feePct;
      cl.drafted = true;
      cl.draftTeam = team.name;
      cl.draftPick = pick;
      cl.draftRound = round;
      cl.contractTotal = contract.total;
      cl.totalCommission = totalCommission;
      cl.commission = commission;
      state.pendingEvent.tickerLog.unshift({
        pick,
        team: team.name,
        player: `${cl.name} (${cl.pos})`,
        isClient: true
      });
      state.pendingEvent.lastActionNote = `PICK IS IN: ${team.name} selected ${cl.name} at #${pick} overall!`;
    }

    function draftNonClientLabel(pick, team) {
      const posList = String(team?.need || "").split(/[^A-Z]+/).filter(Boolean);
      const pos = posList[0] || POSITIONS_POOL[pick % POSITIONS_POOL.length];
      const first = PROSPECT_FIRST_NAMES[(pick * 7 + state.year * 3) % PROSPECT_FIRST_NAMES.length];
      const last = PROSPECT_LAST_NAMES[(pick * 11 + state.year * 5) % PROSPECT_LAST_NAMES.length];
      const col = COLLEGES[(pick * 5 + state.year) % COLLEGES.length];
      return `${pos} ${first} ${last} (${col ? col.name : "DPF Combine"})`;
    }

    function draftAdvancePick(count = 1) {
      const ev=state.pendingEvent;
      if(ev?.type!=="DRAFT"||ev.stage!=="TICKER") return;
      for(let i=0;i<count;i++){
        const remaining=ev.clients.filter(cl=>!cl.drafted).sort((a,b)=>a.targetPick-b.targetPick);
        if(!remaining.length||ev.currentPick>=ev.maxPicks){ev.stage="RECAP";break;}
        const pick=++ev.currentPick;
        const team=getDpfTeams()[(pick-1)%getDpfTeams().length];
        const reserve=ev.maxPicks-pick+1<=remaining.length;
        const bubble=remaining.find(cl=>!cl.intervened && pick>=Math.max(1,Math.min(cl.projPick,cl.targetPick)-2));
        if(bubble&&!reserve){
          ev.tickerLog.unshift({pick,team:team.name,player:draftNonClientLabel(pick,team),isClient:false});
          ev.interventionClientId=bubble.id;ev.stage="INTERVENTION";break;
        }
        const ready=remaining.find(cl=>pick>=cl.targetPick && (String(team.need).split(/[^A-Z]+/).includes(cl.pos)||pick>=cl.targetPick+3)) || (reserve?remaining[0]:null);
        if(ready){
          assignDraftedClient(ready,team,pick);
          ev.revealedClientId=ready.id;ev.stage="SELECTION";break;
        }
        ev.tickerLog.unshift({pick,team:team.name,player:draftNonClientLabel(pick,team),isClient:false});
      }
      saveState();openEventModal();
    }

    function draftJumpToNextClient() { draftAdvancePick(96); }

    function draftIntervene(choice) {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "DRAFT" || ev.stage !== "INTERVENTION" || !["lobby","leak","patient"].includes(choice)) return;
      const cl = ev.clients.find(x => x.id === ev.interventionClientId);
      if (!cl) { ev.stage = "TICKER"; openEventModal(); return; }
      cl.intervened = true;
      const realClient = state.prospects.find(p => p.id === cl.id);

      if (choice === "lobby") {
        const lobbyOdds = Math.min(92, Math.max(40, Math.round(45 + state.reputation * 0.45)));
        if (Math.random() * 100 <= lobbyOdds) {
          const team = cl.interestedTeams.find(t => t.needMatch) || cl.interestedTeams[0] || getDpfTeams()[0];
          cl.targetPick = Math.max(ev.currentPick + 1, cl.targetPick - 5);
          ev.lastActionNote = `Positive meeting with ${team.name}. ${cl.name}'s target improved to ~#${cl.targetPick}; no selection is guaranteed.`;
        } else {
          state.reputation = Math.max(1, state.reputation - 2);
          cl.targetPick = Math.min(94, Math.max(ev.currentPick + 2, cl.targetPick + 3));
          ev.lastActionNote = `GM declined to trade up (-2 Rep). ${cl.name} targets ~#${cl.targetPick}.`;
        }
      } else if (choice === "leak") {
        if (Math.random() < 0.5) {
          const bump = 10 + Math.floor(Math.random() * 6);
          cl.targetPick = Math.max(ev.currentPick + 1, cl.targetPick - bump);
          if (ev.currentPick >= cl.targetPick - 1) {
            const team = cl.interestedTeams[0] || getDpfTeams()[0];
            cl.targetPick = Math.max(ev.currentPick + 1, cl.targetPick);
            ev.lastActionNote = `Pro Day exposure improved ${cl.name}'s evaluation; the club still controls its pick.`;
          } else {
            ev.lastActionNote = `Pro Day leak boosted ${cl.name}'s stock by ${bump} spots (target ~#${cl.targetPick}).`;
          }
        } else {
          if (realClient) realClient.trust = Math.max(20, realClient.trust - 6);
          cl.targetPick = Math.min(94, cl.targetPick + 8);
          ev.lastActionNote = `Metric leak backfired (-6% Trust). ${cl.name} slid to ~#${cl.targetPick}.`;
        }
      } else {
        if (realClient) realClient.trust = Math.min(100, realClient.trust + 2);
        ev.lastActionNote = `Stayed patient (+2% Trust). Watching the board for ${cl.name}.`;
      }

      ev.interventionClientId = null;
      ev.stage = ev.clients.every(x => x.drafted) ? "RECAP" : "TICKER";
      saveState();
      openEventModal();
    }

    function draftFinalizeRecap() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "DRAFT" || ev.stage !== "RECAP") return;

      ev.clients.filter(cl=>cl.drafted && cl.draftPick).forEach(cl => {
        const c = state.prospects.find(p => p.id === cl.id);
        if (!c) return;
        const contract = getRookieContractForPick(cl.draftPick);
        c.stage = "Pro";
        // Rookie chapter persists in the existing client record and save.
        c.rookieDraftYear = state.year;
        c.rookieDraftPick = cl.draftPick;
        c.rookieDraftRound = cl.draftRound;
        c.rookieTeam = cl.draftTeam;
        c.rookieGamesPlayed = 0;
        c.rookieStrongGames = 0;
        c.rookieStruggles = 0;
        c.rookieStatus = "Awaiting training camp";
        c.rookieSeasonGrade = "Not evaluated";
        const draftEval = cl.evaluation || getDraftEvaluation(c);
        c.rookieStory = [`Drafted #${cl.draftPick} by ${cl.draftTeam} in Year ${state.year}.`,
          `Draft evaluation: preparation ${Number(draftEval.draftPrep)||0}/10; combined adjustment ${Number(draftEval.adjustment)||0} picks. Draft placement also depends on team decisions.`];
        c.careerPlanHistory = (c.careerPlanHistory || []).slice(-6);
        c.careerPlanHistory.push(`Year ${state.year}: Drafted #${cl.draftPick} (draft preparation ${Number(draftEval.draftPrep)||0}/10).`);
        c.team = cl.draftTeam;
        c.salary = contract.annual;
        c.guaranteed = contract.guaranteed;
        c.contractYears = 4;
        const split = splitProContractCommission(c, cl.totalCommission || cl.commission);
        state.capital += split.upfront;
        adjustAgencyReputation((cl.draftPick <= 32 ? 5 : 2));
        state.careerStats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
        state.careerStats.draftPicks += 1;
        state.careerStats.dealsClosed += 1;
        state.careerStats.contractVolume += cl.contractTotal || contract.total || 0;
        state.transactions.unshift({
          date: `Y${state.year} · Apr 24`,
          label: `${c.name} Draft Rd ${cl.draftRound} (#${cl.draftPick}) 40% upfront`,
          amount: split.upfront
        });
        state.inbox.unshift({
          id: `msg-draft-${c.id}-${state.year}`,
          unread: true,
          from: "DPF Draft War Room",
          date: getDateString(),
          title: `${c.name} Drafted #${cl.draftPick} Overall by ${cl.draftTeam}!`,
          body: `Round ${cl.draftRound} rookie contract signed worth ${fmtMoney(cl.contractTotal)}. Your 40% upfront fee (${fmtExact(split.upfront)}) was deposited, with ${fmtExact(split.deferred)} queued across 17 regular-season weeks.`
        });
        state.news = [
          `DPF Draft Night: ${cl.draftTeam} selected ${c.pos} ${c.name} at #${cl.draftPick} overall.`,
          ...(state.news || [])
        ].slice(0, 14);
      });

      state.completedEvents = state.completedEvents || {};
      state.completedEvents[ev.eventKey] = true;
      state.pendingEvent = null;
      closeEventModal();
      saveState();
      renderAll();
      showNotice(ev.clients.length ? `Draft Night complete! ${ev.clients.length} rookie contract(s) executed.` : `Year ${state.year} DPF Draft concluded.`);
      // Show earned selections only, after the draft is committed to the save.
      ev.clients.filter(cl => cl.draftPick && cl.draftTeam).sort((a,b)=>a.draftPick-b.draftPick).slice(0,4).forEach(cl => {
        if (Number(cl.draftPick) <= 32) queueCareerMilestone('DPF Draft Night', `Pick #${cl.draftPick}: ${cl.name}`, `${cl.draftTeam} selects your ${cl.pos}. Round ${cl.draftRound} · ${fmtMoney(cl.contractTotal)} rookie contract.`, {id:`draft:${state.year}:${cl.id}`,symbol:'#'+cl.draftPick,athlete:cl.name});
      });
    }

    function generateFaOffersForClient(c) {
      const pos = String(c.pos || "").toUpperCase();
      const ageFactor = c.age >= 32 ? 0.82 : (c.age >= 30 ? 0.90 : 1.05);
      const baseAav = Math.max(4500000, Math.round((c.grade - 72) * 1450000 * ageFactor));
      const ranked = getDpfTeams().map((t, idx) => {
        const tokens = String(t.need || "").toUpperCase().split(/[^A-Z]+/).filter(Boolean);
        const needMatch = tokens.includes(pos);
        const score = (needMatch ? 50 : 0) + t.capSpace * 0.8 + ((idx * 7) % 11);
        return { team: t, needMatch, score };
      }).sort((a, b) => b.score - a.score);

      const count = c.grade >= 85 ? 3 : 2;
      const chosen=[ranked[0]];
      const others=ranked.filter(e=>!chosen.includes(e));
      const roleContender=[...others].sort((a,b)=>(b.team.prestige*2+(b.needMatch?20:0))-(a.team.prestige*2+(a.needMatch?20:0)))[0];
      if(roleContender)chosen.push(roleContender);
      if(count===3){
        const marketChoice=others.filter(e=>!chosen.includes(e)).sort((a,b)=>faMarketFit(c,{marketTier:TEAM_MARKETS[teamBalanceKey(b.team)]||"Regional"})-faMarketFit(c,{marketTier:TEAM_MARKETS[teamBalanceKey(a.team)]||"Regional"})||b.score-a.score)[0];
        if(marketChoice)chosen.push(marketChoice);
      }
      return chosen.map((entry, idx) => {
        const t = entry.team;
        const years = c.age >= 31 ? 2 : (idx === 0 ? 4 : 3);
        const maxAav = Math.round(t.capSpace * 1000000 * 0.72);
        const variance = idx === 0 ? 1.04 : (idx === 1 ? 0.96 : 0.90);
        const aav = Math.min(maxAav, Math.max(3500000, Math.round(baseAav * variance / 100000) * 100000));
        const totalValue = aav * years;
        const gtdPct = entry.needMatch ? 62 : 52;
        const guaranteed = Math.round(totalValue * (gtdPct / 100));
        const capRatio = (aav / 1000000) / Math.max(1, t.capSpace);
        const capFitLabel = entry.needMatch
          ? (capRatio <= 0.45 ? "Ideal Fit" : "Need Match")
          : (capRatio > 0.60 ? "Tight Cap" : "Cap Comfort");
        const commission = Math.round(aav * (getProContractFeePct(c) / 100));

        const scheme = getTeamSchemeProfile(t, true, c.pos);
        const depth = getProDepthRole(t, c);
        const marketTier = TEAM_MARKETS[teamBalanceKey(t)] || (t.prestige >= 90 ? "Prime-Time" : "Regional");
        const contenderLabel = t.prestige >= 91 ? "Title Contender" : (t.prestige >= 85 ? "Playoff Hunt" : "Rebuild");

        return {
          teamCode: t.code,
          teamName: t.name,
          capSpace: t.capSpace,
          needMatch: entry.needMatch,
          years,
          aav,
          totalValue,
          guaranteed,
          gtdPct,
          capFitLabel,
          commission,
          pushedCount: 0,
          withdrawn: false,
          schemeName: scheme.schemeName,
          fitScore: scheme.fitScore,
          fitLabel: scheme.fitLabel,
          depthRole: depth.short,
          marketTier,
          contenderLabel,
          teamPower: getTeamStrengthInfo(t, true).rating,
          teamRecord: getTeamStrengthInfo(t, true).record,
          teamTier: getTeamStrengthInfo(t, true).tier
        };
      });
    }

    function faMarketPreference(c){
      const key=String(c.id||c.name||"client");
      return [...key].reduce((n,ch)=>n+ch.charCodeAt(0),0)%2===0?"large":"regional";
    }
    function faMarketFit(c,o){
      const large=/tier-1|prime|major|entertainment/i.test(o.marketTier||"");
      return (faMarketPreference(c)==="large")===large?95:50;
    }
    function faClientFit(c,o,offers) {
      const p=getClientPriorities(c);
      const money=100*(.6*o.guaranteed/Math.max(1,...offers.map(x=>x.guaranteed))+.4*o.aav/Math.max(1,...offers.map(x=>x.aav)));
      const win=Math.min(100,Math.max(0,(Number(o.teamPower)||80)*2-90));
      const role=Math.min(100,(Number(o.fitScore)||75)*.65+(/starter/i.test(o.depthRole||"")?35:18));
      const market=faMarketFit(c,o);
      return Math.round((money*p.money+win*p.winning+role*p.role+market*p.location)/Math.max(1,p.money+p.winning+p.role+p.location));
    }

    function faCounterRisk(o,cl,kind){
      return Math.min(85,18+(cl.callsUsed||0)*16+(o.pushedCount||0)*12+(o.aav>=o.capSpace*720000*.90&&kind==="money"?22:0));
    }

    function faCounter(kind){
      const ev=state.pendingEvent;
      if(ev?.type!=="FREE_AGENCY"||ev.stage!=="NEGOTIATE"||!["money","security"].includes(kind))return;
      const cl=ev.clients[ev.activeIdx],o=cl.offers[cl.selectedOfferIdx];
      if(!o||o.withdrawn||(cl.callsUsed||0)>=3)return;
      const risk=faCounterRisk(o,cl,kind);
      cl.callsUsed=(cl.callsUsed||0)+1;
      o.pushedCount=(o.pushedCount||0)+1;
      if(Math.random()*100<risk){
        o.withdrawn=true;cl.selectedOfferIdx=cl.offers.findIndex(x=>!x.withdrawn);
        cl.lastNote=o.teamName+": We’re pulling our offer.";
      }else{
        const oldAav=o.aav,oldGtd=o.gtdPct;
        if(kind==="money")o.aav=Math.min(Math.round(o.capSpace*720000),Math.round(o.aav*1.10/50000)*50000);
        else {o.aav=Math.round(o.aav*.96/50000)*50000;o.gtdPct=Math.min(95,o.gtdPct+12);}
        o.totalValue=o.aav*o.years;o.guaranteed=Math.round(o.totalValue*o.gtdPct/100);
        o.commission=Math.round(o.aav*getProContractFeePct(state.prospects.find(p=>p.id===cl.id))/100);
        cl.lastNote=o.teamName+(o.aav===oldAav&&o.gtdPct===oldGtd?": We’re at our limit. Original terms stand.":": Revised offer — "+fmtMoney(o.totalValue)+", "+fmtMoney(o.guaranteed)+" guaranteed.");
      }
      saveState();openEventModal();
    }

    function faSelectOffer(idx) {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "FREE_AGENCY" || ev.stage !== "NEGOTIATE") return;
      const cl = ev.clients[ev.activeIdx];
      if (!cl || !cl.offers[idx] || cl.offers[idx].withdrawn) return;
      cl.selectedOfferIdx = idx;
      saveState();
      openEventModal();
    }

    function faPitTeams() { faCounter("money"); }
    function faPushSecurity() { faCounter("security"); }

    function faRetainClient() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "FREE_AGENCY" || ev.stage !== "NEGOTIATE") return;
      if (state.capital < 1500) return;
      const cl = ev.clients[ev.activeIdx];
      if(cl.retained)return;
      const realClient = state.prospects.find(p => p.id === cl.id);
      state.capital -= 1500;
      state.transactions.unshift({
        date: getDateString(),
        label: `FA retention dinner: ${cl.name}`,
        amount: -1500
      });
      if (realClient) realClient.trust = Math.min(100, realClient.trust + 15);
      cl.retained = true;
      cl.lastNote = `Hosted $1,500 retention dinner for ${cl.name} (+15% Trust).`;
      saveState();
      openEventModal();
    }

    function faAdvanceOrRecap(ev) {
      if (ev.activeIdx + 1 < ev.clients.length) {
        ev.activeIdx += 1;
      } else {
        // Clients testing the open player-contract market remain represented by this agency.
        ev.stage = "RECAP";
      }
      saveState();
      openEventModal();
    }

    function faAcceptOffer(offerIdx) {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "FREE_AGENCY" || ev.stage !== "NEGOTIATE") return;
      const cl = ev.clients[ev.activeIdx];
      const o = cl.offers[offerIdx];
      if (!o || o.withdrawn || cl.status !== "PENDING") return;

      const realClient = state.prospects.find(p => p.id === cl.id);
      if (!realClient || !realClient.signed) return;
      if (realClient) {
        realClient.team = o.teamName;
        realClient.salary = o.aav;
        realClient.guaranteed = o.guaranteed;
        realClient.contractYears = o.years;
        const fit=faClientFit(realClient,o,cl.offers);
        const trustChange=fit>=85?10:fit>=75?4:fit>=65?-2:-8;
        realClient.trust=Math.max(0,Math.min(100,realClient.trust+trustChange));
        cl.lastNote="Client fit "+fit+"/100 · Trust "+(trustChange>=0?"+":"")+trustChange;
      }

      const split = splitProContractCommission(realClient, o.commission);
      state.capital += split.upfront;
      adjustAgencyReputation(6);
      state.careerStats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
      state.careerStats.dealsClosed += 1;
      state.careerStats.contractVolume += o.totalValue || 0;
      state.transactions.unshift({
        date: getDateString(),
        label: `FA Opening Bell (40% upfront): ${cl.name} w/ ${o.teamName}`,
        amount: split.upfront
      });

      cl.status = "SIGNED";
      cl.signedOffer = Object.assign({}, o, { upfrontCommission: split.upfront, deferredCommission: split.deferred });
      ev.totalCommission += split.upfront;
      faAdvanceOrRecap(ev);
    }

    function faSkipClient() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "FREE_AGENCY" || ev.stage !== "NEGOTIATE") return;
      const cl = ev.clients[ev.activeIdx];
      cl.status = "OPEN_MARKET";
      faAdvanceOrRecap(ev);
    }

    function faFinalizeRecap() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "FREE_AGENCY" || ev.stage !== "RECAP") return;

      const signed = ev.clients.filter(cl => cl.status === "SIGNED");
      const open = ev.clients.filter(cl => cl.status === "OPEN_MARKET");
      const poached = ev.clients.filter(cl => cl.status === "POACHED");

      if (ev.clients.length > 0) {
        const summaryParts = [];
        if (signed.length) summaryParts.push(`Signed ${signed.map(s => `${s.name} (${s.signedOffer.teamName}, ${fmtMoney(s.signedOffer.totalValue)})`).join(", ")}`);
        if (open.length) summaryParts.push(`Testing market: ${open.map(o => o.name).join(", ")}`);
        if (poached.length) summaryParts.push(`Lost to rivals: ${poached.map(p => p.name).join(", ")}`);

        state.inbox.unshift({
          id: `msg-fa-recap-${state.year}`,
          unread: true,
          from: "DPF Free Agency Wire",
          date: getDateString(),
          title: `Mar 10 Opening Bell Recap (${signed.length} Signed · +${fmtExact(ev.totalCommission)})`,
          body: summaryParts.join(" · ")
        });
        if (signed.length) {
          state.news = [
            `Free Agency Opening Bell: ${signed[0].name} signs ${fmtMoney(signed[0].signedOffer.totalValue)} deal with ${signed[0].signedOffer.teamName}.`,
            ...(state.news || [])
          ].slice(0, 14);
        }
      }

      state.completedEvents = state.completedEvents || {};
      state.completedEvents[ev.eventKey] = true;
      state.pendingEvent = null;
      closeEventModal();
      saveState();
      renderAll();
      showNotice(signed.length ? `Free Agency Opening Bell complete! +${fmtExact(ev.totalCommission)} in commissions.` : "Free Agency window is now open.");
    }

    function cutdownEvaluateClient(c) {
      const totalVal = (c.salary || 0) * Math.max(1, c.contractYears || 1);
      const gtd = c.guaranteed || 0;
      const nonGuaranteed = Math.max(0, totalVal - gtd);
      const gtdShare = totalVal > 0 ? gtd / totalVal : 0;

      let status = "ON THE BUBBLE";
      let depthRole = "Rotational";
      let cutRisk = 38;

      if (c.grade >= 88 || (c.grade >= 83 && gtdShare >= 0.75)) {
        status = "LOCKED IN";
        depthRole = "Starter";
        cutRisk = 0;
      } else if (c.grade < 80 || (c.grade < 85 && gtdShare < 0.50)) {
        status = "HIGH CUT RISK";
        depthRole = "Depth / Camp Bubble";
        cutRisk = 65;
      } else if (c.age <= 23) {
        depthRole = "Rookie / Depth";
        cutRisk = 42;
      }

      if(c.campReport?.year===state.year&&cutRisk>0){
        cutRisk=Math.max(0,Math.min(95,cutRisk+(Number(c.campReport.risk)||0)));
        status=cutRisk>=55?"HIGH CUT RISK":cutRisk===0?"LOCKED IN":"ON THE BUBBLE";
      }
      return {
        id: c.id,
        name: c.name,
        pos: c.pos,
        grade: c.grade,
        age: c.age,
        team: c.team,
        salary: c.salary || 0,
        guaranteed: gtd,
        nonGuaranteed,
        trust: c.trust,
        status,
        depthRole,
        cutRisk,
        actionTaken: null,
        hasFallback: false,
        outcome: null,
        newTeam: null,
        trustDelta: 0,
        note: ""
      };
    }

    function cutdownAction(idx, type) {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "CUTDOWN" || ev.stage !== "SCRAMBLE") return;
      const cl = ev.clients[idx];
      if (!cl || cl.status === "LOCKED IN" || cl.actionTaken || cl.outcome === "TRADED") return;

      const realClient = state.prospects.find(p => p.id === cl.id);
      cl.actionTaken = type;

      if (type === "pitch") {
        const reduction = 45;
        cl.cutRisk = Math.max(5, cl.cutRisk - reduction);
        if (realClient) {
          realClient.salary = Math.round((realClient.salary || 2000000) * 0.65);
          realClient.trust = Math.max(0, realClient.trust - 30);
        }
        cl.trustDelta -= 30;
        cl.note = `Slashed ${cl.name}'s salary by 35% to save roster spot (-${reduction}% cut risk, -30% Trust).`;
      } else if (type === "trade") {
        state.reputation = Math.max(1, state.reputation - 4);
        const salM = cl.salary / 1000000;
        const candidates = getDpfTeams().filter(t => {
          if (t.name === cl.team) return false;
          const tokens = String(t.need || "").toUpperCase().split(/[^A-Z]+/).filter(Boolean);
          return tokens.includes(String(cl.pos || "").toUpperCase()) && t.capSpace >= salM;
        });
        const odds = Math.min(72, 42 + Math.round(state.reputation * 0.25));
        if (candidates.length > 0 && Math.random() * 100 <= odds) {
          const partner = candidates[0];
          cl.outcome = "TRADED";
          cl.newTeam = partner.name;
          cl.cutRisk = 0;
          if (realClient) {
            realClient.team = partner.name;
            realClient.trust = Math.max(0, realClient.trust - 12);
          }
          cl.trustDelta -= 12;
          cl.note = `Leaked trade demand forced a move to ${partner.name} (-12% Trust, -4 Rep).`;
        } else {
          if (realClient) realClient.trust = Math.max(0, realClient.trust - 25);
          cl.trustDelta -= 25;
          cl.cutRisk = Math.min(95, cl.cutRisk + 20);
          cl.note = `Media leak backfired — no trade takers (-25% Trust, +20% cut risk, -4 Rep).`;
        }
      } else if (type === "waiver") {
        cl.hasFallback = true;
        if (realClient) realClient.trust = Math.max(0, realClient.trust - 40);
        cl.trustDelta -= 40;
        cl.note = `Accepted practice squad demotion fallback (protects job at steep -40% Trust hit).`;
      }

      saveState();
      openEventModal();
    }

    function cutdownSimulateFinal() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "CUTDOWN" || ev.stage !== "SCRAMBLE") return;

      ev.clients.forEach(cl => {
        if (cl.outcome === "TRADED") return;
        const realClient = state.prospects.find(p => p.id === cl.id);

        if (cl.status === "LOCKED IN" || Math.random() * 100 >= cl.cutRisk) {
          cl.outcome = "ROSTER";
          const bonus = cl.status === "LOCKED IN" ? 2 : 4;
          cl.trustDelta += bonus;
          if (realClient) realClient.trust = Math.min(100, realClient.trust + bonus);
          cl.note = `Secured 53-man Week 1 spot with ${cl.team}.`;
        } else if (cl.hasFallback) {
          cl.outcome = "PRACTICE_SQUAD";
          cl.trustDelta -= 2;
          if (realClient) {
            realClient.salary = 950000;
            realClient.guaranteed = 450000;
            realClient.contractYears = 1;
            realClient.trust = Math.max(0, realClient.trust - 2);
          }
          cl.note = `Waived by ${cl.team}, immediately claimed onto practice squad ($950K/yr).`;
        } else {
          cl.outcome = "WAIVED";
          cl.trustDelta -= 15;
          if (realClient) {
            realClient.team = "Unrestricted FA";
            realClient.salary = 0;
            realClient.guaranteed = 0;
            realClient.contractYears = 0;
            realClient.trust = Math.max(0, realClient.trust - 15);
          }
          cl.note = `Waived by ${cl.team} — needs September tryout in Clients → Negotiations.`;
        }
      });

      ev.stage = "RECAP";
      saveState();
      openEventModal();
    }

    function cutdownFinalizeRecap() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "CUTDOWN") { closeEventModal(); return; }

      if (ev.clients.length > 0) {
        const survivors = ev.clients.filter(c => c.outcome === "ROSTER" || c.outcome === "TRADED").length;
        const ps = ev.clients.filter(c => c.outcome === "PRACTICE_SQUAD").length;
        const waived = ev.clients.filter(c => c.outcome === "WAIVED").length;
        const summary = ev.clients.map(c => `${c.name}: ${c.note}`).join(" · ");

        state.inbox.unshift({
          id: `msg-cutdown-${state.year}`,
          unread: true,
          from: "DPF Transactions Wire",
          date: getDateString(),
          title: `Aug 28 Cutdown Recap (${survivors} 53-Man · ${ps} PS · ${waived} Waived)`,
          body: summary
        });
        state.news = [
          `DPF Cutdown Day: ${survivors} ${state.agencyName} client(s) made 53-man rosters ahead of Week 1.`,
          ...(state.news || [])
        ].slice(0, 14);
      }

      checkTrustDepartures();
      state.completedEvents = state.completedEvents || {};
      state.completedEvents[ev.eventKey] = true;
      state.pendingEvent = null;
      closeEventModal();
      saveState();
      renderAll();
      showNotice(`Year ${state.year} 53-Man Cutdown complete!`);
    }

    function tradeDeadlineAction(idx, choice) {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "TRADE_DEADLINE") return;
      const inq = ev.inquiries[idx];
      if (!inq || inq.resolved) return;

      const c = state.prospects.find(p => p.id === inq.clientId);
      inq.resolved = true;

      if (choice === "extend") {
        if (Math.random() > 0.35) {
          if (c) {
            c.team = inq.buyerName;
            c.salary = inq.extAav;
            c.contractYears = Math.min(5, (c.contractYears || 1) + 1);
            c.guaranteed = Math.round(c.salary * c.contractYears * 0.7);
            c.trust = Math.min(100, c.trust + 10);
            c.playoffContender = true;
          }
          const split = splitProContractCommission(c, inq.extComm);
          state.capital += split.upfront;
          adjustAgencyReputation(4);
          state.transactions.unshift({
            date: getDateString(),
            label: `Trade & Extend (40% upfront): ${inq.name} to ${inq.buyerName}`,
            amount: split.upfront
          });
          inq.outcome = "TRADED_EXTENDED";
          inq.note = `Traded to ${inq.buyerName} with +1 yr extension (+${fmtExact(split.upfront)} upfront, +${fmtExact(split.deferred)} over 17 wks, +10% Trust).`;
        } else {
          if (c) c.trust = Math.max(0, c.trust - 2);
          inq.outcome = "PULLED_OUT";
          inq.note = `${inq.buyerName} balked at extension demands and pulled out (-2% Trust).`;
        }
      } else if (choice === "greenlight") {
        if (c) {
          c.team = inq.buyerName;
          c.trust = Math.min(100, c.trust + 5);
          c.playoffContender = true;
        }
        adjustAgencyReputation(3);
        inq.outcome = "TRADED";
        inq.note = `Greenlit clean trade to contender ${inq.buyerName} (+5% Trust, +3 Rep).`;
      } else {
        const levOdds = Math.min(82, 55 + Math.round(state.reputation * 0.2));
        if (Math.random() * 100 <= levOdds) {
          const loyaltyFee = 4500;
          if (c) c.trust = Math.min(100, c.trust + 8);
          state.capital += loyaltyFee;
          state.transactions.unshift({
            date: getDateString(),
            label: `Deadline loyalty bump: ${inq.name}`,
            amount: loyaltyFee
          });
          inq.outcome = "LOYALTY_BUMP";
          inq.note = `Leveraged ${inq.currentTeam} into a +$4,500 loyalty bonus (+8% Trust).`;
        } else {
          if (c) c.trust = Math.max(0, c.trust - 8);
          inq.outcome = "LEVERAGE_BACKFIRE";
          inq.note = `${inq.currentTeam} called your bluff; ${inq.name} frustrated (-8% Trust).`;
        }
      }

      checkTrustDepartures();
      saveState();
      openEventModal();
    }

    function tradeDeadlineFinalize() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "TRADE_DEADLINE") { closeEventModal(); return; }

      if (ev.inquiries.length > 0) {
        const summary = ev.inquiries.map(i => `${i.name}: ${i.note}`).join(" · ");
        state.inbox.unshift({
          id: `msg-td-${state.year}`,
          unread: true,
          from: "DPF Transactions Wire",
          date: getDateString(),
          title: `Nov 3 Trade Deadline Recap (${ev.inquiries.length} Inquir${ev.inquiries.length === 1 ? "y" : "ies"})`,
          body: summary
        });
        state.news = [
          `DPF Trade Deadline: ${ev.inquiries[0].name} — ${ev.inquiries[0].note}`,
          ...(state.news || [])
        ].slice(0, 14);
      }

      state.completedEvents = state.completedEvents || {};
      state.completedEvents[ev.eventKey] = true;
      state.pendingEvent = null;
      closeEventModal();
      saveState();
      renderAll();
      showNotice(`Year ${state.year} Trade Deadline complete!`);
    }

    function dominionCrownBuildPayload(eventKey) {
      const contenders = [...getDpfTeams()].sort((a, b) => b.prestige - a.prestige).slice(0, 8);
      const champ = contenders[(state.year * 3) % contenders.length];

      const signed = state.prospects.filter(p => p.signed);
      const playoffClients = signed.filter(c => {
        const t = getDpfTeams().find(x => x.name === c.team);
        return (t && t.prestige >= 88) || c.playoffContender;
      });
      const champClients = signed.filter(c => c.team === champ.name);

      const sorted = [...signed].sort((a, b) => b.grade - a.grade);
      const qualified = sorted.filter(c => c.grade >= 85);
      const awardList = qualified.length > 0 ? qualified : (sorted.length > 0 ? [sorted[0]] : []);

      let totalBonus = champClients.length * 3500;
      const honorees = awardList.map((c, idx) => {
        const bonus = idx === 0 ? 6000 : 4000;
        totalBonus += bonus;
        return { id: c.id, name: c.name, pos: c.pos, grade: c.grade, bonus };
      });

      const repGain = Math.min(7, (signed.length > 0 ? 1 : 0) + honorees.length + champClients.length * 2);

      return {
        type: "DOMINION_CROWN",
        eventKey,
        title: `Year ${state.year} Dominion Crown`,
        championName: champ.name,
        champClients: champClients.map(c => ({ id: c.id, name: c.name })),
        playoffClients: playoffClients.map(c => ({ id: c.id, name: c.name })),
        honorees,
        totalBonus,
        repGain
      };
    }

    function dominionCrownFinalize() {
      const ev = state.pendingEvent;
      if (!ev || ev.type !== "DOMINION_CROWN") { closeEventModal(); return; }

      const finishedYear = state.year;
      if (ev.totalBonus > 0) {
        state.capital += ev.totalBonus;
        state.transactions.unshift({
          date: `Y${finishedYear} · Dec 28`,
          label: `Dominion Crown & All-DPF bonuses`,
          amount: ev.totalBonus
        });
      }

      ev.honorees.forEach(h => {
        const c = state.prospects.find(p => p.id === h.id);
        if (c) {
          c.trust = Math.min(100, c.trust + 5);
          // Awards improve prestige; existing contracts do not automatically inflate.
        }
      });

      adjustAgencyReputation(ev.repGain);
      state.careerStats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
      state.careerStats.crownWins += (ev.champClients ? ev.champClients.length : 0);

      state.seasonAwards = state.seasonAwards || [];
      state.hallOfFame = state.hallOfFame || [];
      // Awards require actual professional game evidence; an OVR alone cannot earn MVP.
      const eligible = state.prospects.filter(p => p.signed && p.stage === 'Pro').map(p => {
        const games = (p.gameLog || []).filter(g => Number(g.year) === finishedYear);
        const standout = games.filter(g => /^A/.test(String(g.grade || ''))).length;
        return {p, games:games.length, standout, score:standout * 3 + games.length * 0.2 + (Number(p.grade) || 0) * 0.05};
      }).filter(x => x.games >= 5 && x.standout >= 2).sort((a,b) => b.score - a.score);
      if (eligible.length) {
        const winner = eligible[0].p;
        state.seasonAwards.unshift({year:finishedYear, award:'All-DPF MVP', player:winner.name, agency:state.agencyName, ovr:winner.grade});
        winner.agentCareerHonors = (Number(winner.agentCareerHonors) || 0) + 1;
      }
      (ev.champClients || []).forEach(cc => {
        const player = state.prospects.find(p => p.id === cc.id);
        if (!player) return;
        player.agentCareerCrowns = (Number(player.agentCareerCrowns) || 0) + 1;
        state.seasonAwards.unshift({year:finishedYear, award:'Dominion Crown Champion', player:player.name, agency:state.agencyName, ovr:player.grade});
      });
      state.championshipHistory = state.championshipHistory || [];
      if (!state.championshipHistory.some(c => c.year === finishedYear)) {
        state.championshipHistory.unshift({year:finishedYear, champion:ev.championName, clients:(ev.champClients || []).length});
      }

      // Decrement contract years before new offseason rollover
      state.prospects.forEach(p => {
        p.playoffContender = false;
        if (p.signed && p.contractYears > 0) {
          p.contractYears -= 1;
          if (p.contractYears <= 0 && p.stage === "Pro") {
            p.team = "Unrestricted FA";
            p.salary = 0;
            p.guaranteed = 0;
          }
        }
      });

      state.inbox.unshift({
        id: `msg-crown-${finishedYear}`,
        unread: true,
        from: "Dominion League Office",
        date: getDateString(),
        title: `Year ${finishedYear} Dominion Crown: ${ev.championName} Win Title`,
        body: `Performance bonuses of +${fmtExact(ev.totalBonus)} and +${ev.repGain} Agency Reputation awarded. ${ev.honorees.length} client(s) earned All-DPF honors. Welcome to Year ${finishedYear + 1} Offseason!`
      });
      state.news = [
        `DOMINION CROWN: ${ev.championName} capture the Year ${finishedYear} championship!`,
        ...(state.news || [])
      ].slice(0, 14);

      state.completedEvents = state.completedEvents || {};
      state.completedEvents[ev.eventKey] = true;
      state.pendingEvent = null;

      // Roll forward cleanly to Year + 1 · Jan 1
      state.monthIdx = 0;
      state.day = 1;
      state.year += 1;
      applyAnnualReputationReview();
      handleNewYearRollover();
      handleMonthlyBilling();

      closeEventModal();
      saveState();
      renderAll();
      showNotice(`Year ${finishedYear} complete! Welcome to Year ${state.year} Offseason (+${fmtExact(ev.totalBonus)} bonuses).`);
      if (ev.champClients && ev.champClients.length) {
        queueCareerMilestone('Dominion Crown · Year ' + finishedYear, 'Champions', `${ev.champClients.map(c=>c.name).join(', ')} won the Dominion Crown with ${ev.championName}. This championship is now part of your agency history.`, {id:`crown:${finishedYear}`,year:finishedYear,symbol:'CROWN'});
      }
      if (ev.honorees && ev.honorees.length) {
        queueCareerMilestone('Season Honors · Year ' + finishedYear, 'All-DPF Recognition', `${ev.honorees.map(h=>h.name).join(', ')} earned postseason honors. Agency bonuses: ${fmtExact(ev.totalBonus)}.`, {id:`honors:${finishedYear}`,year:finishedYear,symbol:'MVP'});
      }
    }

    const PROSPECT_FIRST_NAMES = ["Jalen", "Darius", "Caden", "Tre", "Xavier", "Noah", "Micah", "Bryce", "Kobe", "Tanner", "Zane", "Lamar", "Camden", "Rocco", "Devin", "Gavin"];
    const PROSPECT_LAST_NAMES = ["Carter", "Simmons", "Holloway", "Vaughn", "Prescott", "Sterling", "Kincaid", "Benson", "Fletcher", "Cross", "Whitaker", "Delgado", "Harrington", "Mercer", "Okafor", "Monroe"];
    const PREP_SCHOOLS = ["IMG Academy", "Mater Dei Prep", "St. John Bosco", "Bishop Gorman", "Buford Prep", "Duncanville Prep", "De La Salle"];
    const POSITIONS_POOL = ["QB", "WR", "RB", "EDGE", "DB", "OT", "LB", "TE"];

    function buildStatLine(pos, grade) {
      const boost = Math.max(0, grade - 80);
      if (pos === "QB") return `${3100 + boost * 95} YDS · ${26 + boost} TD · ${6 - Math.min(4, Math.floor(boost / 4))} INT`;
      if (pos === "WR" || pos === "TE") return `${64 + boost * 2} REC · ${940 + boost * 35} YDS · ${8 + Math.floor(boost / 2)} TD`;
      if (pos === "RB") return `${1080 + boost * 42} RUSH YDS · ${11 + Math.floor(boost / 2)} TD`;
      if (pos === "EDGE" || pos === "LB") return `${9 + Math.floor(boost / 2)}.5 SACKS · ${14 + boost} TFL`;
      if (pos === "DB") return `${3 + Math.floor(boost / 4)} INTs · ${10 + Math.floor(boost / 2)} PD · 4.${42 - Math.min(9, Math.floor(boost / 2))} 40-yd`;
      return `${Math.max(0, 3 - Math.floor(boost / 5))} Sacks Allowed · ${85 + Math.floor(boost / 2)}.4 Pass Block`;
    }

    function generateYearlyProspects(year) {
      const existingNames = new Set(state.prospects.map(p => p.name));
      const created = [];
      const pickUniqueName = (seed) => {
        for (let attempt = 0; attempt < 25; attempt++) {
          const fn = PROSPECT_FIRST_NAMES[(seed + attempt * 3 + year) % PROSPECT_FIRST_NAMES.length];
          const ln = PROSPECT_LAST_NAMES[(seed * 5 + attempt * 7 + year * 2) % PROSPECT_LAST_NAMES.length];
          const full = `${fn} ${ln}`;
          if (!existingNames.has(full)) {
            existingNames.add(full);
            return full;
          }
        }
        return `Prospect Y${year}-${seed}`;
      };

      const templates = [
        { stage: "High school", age: 17, minGrade: 81, maxGrade: 88, askFee: 3.0, comp: "Open recruitment", scouted: true },
        { stage: "High school", age: 18, minGrade: 83, maxGrade: 90, askFee: 2.75, comp: "Moderate competition", scouted: false },
        { stage: "Draft prospect", age: 21, minGrade: 86, maxGrade: 94, askFee: 2.5, comp: "Strong competition", scouted: true },
        { stage: "Draft prospect", age: 22, minGrade: 84, maxGrade: 92, askFee: 2.25, comp: "Rival agency interest", scouted: false },
        { stage: "College", age: 20, minGrade: 82, maxGrade: 89, askFee: 2.75, comp: "Light competition", scouted: false },
        { stage: "Pro", age: 27, minGrade: 82, maxGrade: 90, askFee: 2.5, comp: "Veteran free agent", scouted: false }
      ];

      templates.forEach((tpl, idx) => {
        const pos = POSITIONS_POOL[(year * 3 + idx * 5) % POSITIONS_POOL.length];
        const grade = tpl.minGrade + ((year * 7 + idx * 3) % (tpl.maxGrade - tpl.minGrade + 1));
        const potential = Math.min(99, grade + 4 + ((year + idx) % 6));
        const name = pickUniqueName(idx + year * 11);
        const team = tpl.stage === "High school"
          ? PREP_SCHOOLS[(year + idx) % PREP_SCHOOLS.length]
          : (tpl.stage === "College"
            ? COLLEGES[(year + idx) % COLLEGES.length].name
            : (tpl.stage === "Pro" ? "Unrestricted FA" : "Draft Eligible"));

        created.push(ensureProspectPipelineFields({
          id: `p-y${year}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          name,
          pos,
          stage: tpl.stage,
          age: tpl.age,
          grade,
          potential,
          scouted: tpl.scouted,
          competition: tpl.comp,
          priority: tpl.stage === "High school"
            ? `Blue-chip ${pos} recruit evaluating Year ${year} NIL collectives`
            : (tpl.stage === "Draft prospect"
              ? `Year ${year} DPF Draft standout targeting Round 1 selection`
              : `All-conference ${pos} maximizing Year ${year} NIL & brand equity`),
          askFee: tpl.askFee,
          signed: false,
          trust: 62,
          morale: 86,
          trait: PROSPECT_TRAITS[(year + idx) % PROSPECT_TRAITS.length],
          rivalDaysLeft: 28 + ((year * 3 + idx * 7) % 25),
          pitchCooldownUntil: 0,
          teamCooldowns: {},
          team,
          salary: 0,
          guaranteed: 0,
          signingBonus: 0,
          incentives: 0,
          contractYears: 0,
          sponsors: [],
          stats: buildStatLine(pos, grade)
        }, idx + year));
      });

      return created;
    }

    // Career variety: classify each completed season from recorded games, not random story rolls.
    function classifyProfessionalSeason(games, previousGames) {
      if (!games.length) return null;
      const score = g => {
        const letter = String(g.grade || '').charAt(0).toUpperCase();
        return ({A: 4, B: 3, C: 2, D: 1, F: 0})[letter] ?? 2;
      };
      const avg = arr => arr.reduce((sum, g) => sum + score(g), 0) / Math.max(1, arr.length);
      const current = avg(games);
      const previous = previousGames.length ? avg(previousGames) : null;
      const ordered = games.slice().sort((a,b) => Number(a.week || 0) - Number(b.week || 0));
      const half = Math.floor(ordered.length / 2);
      const early = half ? avg(ordered.slice(0, half)) : current;
      const late = half ? avg(ordered.slice(half)) : current;
      let arc, detail;
      if (previous !== null && current - previous >= 0.75) {
        arc = 'Breakout season'; detail = 'Significant improvement over last season';
      } else if (previous !== null && previous - current >= 0.75) {
        arc = 'Regression'; detail = 'Production fell compared with last season';
      } else if (late - early >= 0.9) {
        arc = 'Strong finish'; detail = 'Improved markedly in the second half';
      } else if (early - late >= 0.9) {
        arc = 'Late-season slump'; detail = 'Production declined down the stretch';
      } else if (current >= 3.45) {
        arc = 'Standout campaign'; detail = 'Consistently high-level performances';
      } else if (current <= 1.65) {
        arc = 'Difficult campaign'; detail = 'Struggled to produce consistently';
      } else {
        arc = 'Steady campaign'; detail = 'Mixed results across the season';
      }
      return {arc, detail, average: Number(current.toFixed(2)), previousAverage: previous === null ? null : Number(previous.toFixed(2))};
    }

    // Professional careers: season outcomes are earned from recorded weekly performances.
    function updateProfessionalCareersForNewYear() {
      const updates = [];
      state.prospects.filter(p => p.signed && p.stage === 'Pro').forEach(p => {
        const completedYear = state.year - 1;
        if (p.proCareerLastYear === completedYear) return;
        const games = (p.gameLog || []).filter(g => Number(g.year) === completedYear);
        if (!games.length) return;
        const strong = games.filter(g => /^A/.test(String(g.grade || ''))).length;
        const difficult = games.filter(g => /^C|^D|^F/.test(String(g.grade || ''))).length;
        const quality = (strong * 2 + (games.length - strong - difficult)) / Math.max(1, games.length);
        const ovr = Number(p.grade) || 65;
        const priorGames = (p.gameLog || []).filter(g => Number(g.year) === completedYear - 1);
        const seasonArc = classifyProfessionalSeason(games, priorGames);
        p.proSeasonArc = seasonArc ? seasonArc.arc : null;
        p.proSeasonArcYear = completedYear;
        p.proSeasonArcDetail = seasonArc ? seasonArc.detail : '';
        const previous = p.proCareerRole || 'Competing for snaps';
        let role = ovr >= 88 && quality >= 1.15 ? 'Star' :
          ovr >= 77 && quality >= 0.95 ? 'Starter' :
          ovr >= 70 && quality >= 0.65 ? 'Rotation' : 'Reserve';
        if (p.age >= 33 && quality < 0.85) role = 'Veteran reserve';
        p.proCareerRole = role;
        p.proCareerPeakOvr = Math.max(Number(p.proCareerPeakOvr)||0, ovr);
        p.proCareerSeasons = (Number(p.proCareerSeasons) || 0) + 1;
        p.proCareerLastYear = completedYear;
        p.proCareerHistory = Array.isArray(p.proCareerHistory) ? p.proCareerHistory : [];
        const summary = `Year ${completedYear}: ${role} · ${games.length} games · ${strong} standout · ${difficult} difficult`;
        p.proCareerHistory.unshift(summary);
        if (seasonArc) p.proCareerHistory.unshift(`Year ${completedYear}: ${seasonArc.arc} — ${seasonArc.detail} (performance ${seasonArc.average}/4)`);
        p.proCareerHistory = p.proCareerHistory.slice(0, 16);
        // Contract money is negotiated elsewhere; never award a raise merely for a good game.
        // Aging and potential remain governed by the existing progression system.
        if (previous !== role) updates.push(`${p.name}: ${previous} → ${role}`);
        if (p.age >= 35 && role === 'Veteran reserve' && (Number(p.proCareerSeasons) || 0) >= 8) {
          p.proCareerRetirementWatch = true;
          p.proCareerHistory.unshift(`Year ${state.year}: Considering retirement after ${p.proCareerSeasons} professional seasons.`);
        }
      });
      if (updates.length) state.news = [...updates.slice(0, 4), ...(state.news || [])].slice(0, 14);
    }

    function handleNewYearRollover() {
      updateProfessionalCareersForNewYear();
      const hasDevCoach = state.staff.includes("dev");
      let gradeUps = 0;

      state.prospects.forEach((p, idx) => {
        p.age += 1;

        // Stage promotions
        if (p.stage === "High school" && p.age >= 19) {
          p.stage = "College";
          p.pipelineType = "College";
          if (p.team.includes("Prep") || p.team.includes("Academy") || p.team.includes("Bosco") || p.team.includes("Gorman") || p.team.includes("Salle")) {
            p.team = COLLEGES[(idx + state.year) % COLLEGES.length].name;
          }
        } else if (p.stage === "College" && p.age >= 22) {
          p.stage = "Draft prospect";
          p.pipelineType = "Draft Class";
          p.projRound = p.grade >= 88 ? "Rd 1" : (p.grade >= 83 ? "Rd 2" : "Rd 3");
          p.combineStatus = "Combine Invite";
          p.team = "Draft Eligible";
        } else if (p.stage === "Draft prospect" && p.age >= 24) {
          // Athletes cannot remain draft eligible indefinitely after missing the draft.
          // No contract, salary, draft selection or team assignment is fabricated.
          p.stage = "Pro";
          p.pipelineType = "Pro FA";
          p.team = "Free Agent";
          p.proCareerRole = "Unsigned free agent";
          p.proCareerHistory = Array.isArray(p.proCareerHistory) ? p.proCareerHistory : [];
          p.proCareerHistory.unshift(`Year ${state.year}: Entered professional free agency without a draft selection.`);
          if (p.signed) {
            state.inbox.unshift({id:`undrafted-${p.id}-${state.year}`, unread:true,
              from:"DPF League Office", date:getDateString(),
              title:`${p.name} enters pro free agency`,
              body:`${p.name} aged out of draft eligibility. No contract has been awarded. Find a professional opportunity.`});
          }
        }

        // Annual grade progression / aging curve
        if (p.age <= 25 && p.grade < p.potential) {
          const devBoost = (p.signed && hasDevCoach) ? 2 : 1;
          const delta = Math.min(p.potential - p.grade, devBoost + ((idx + state.year) % 2));
          if (delta > 0) {
            p.grade += delta;
            gradeUps++;
          }
        } else if (p.age >= 30) {
          p.grade = Math.max(70, p.grade - (p.age >= 33 ? 2 : 1));
        }

        // Apply earned QB preparation once per career year, with diminishing returns.
        // No effect if the athlete has already reached potential or is past development age.
        if (p.signed && p.pos === "QB" && p.agentCareerStory && p.age <= 25
            && p.grade < p.potential && p.agentCareerLastAppliedYear !== state.year) {
          const preparation = Math.min(10, Math.max(0, Number(p.agentCareerPreparation) || 0));
          const bonus = Math.min(p.potential - p.grade, Math.min(2, Math.floor(preparation / 4)));
          if (bonus > 0) { p.grade += bonus; gradeUps++; }
          p.agentCareerLastAppliedYear = state.year;
        }

        // Career plans have an earned, once-per-season outcome, not just a negotiation modifier.
        // A plan must have been active for at least 30 days; switching repeatedly gives no bonus.
        if (p.signed && p.careerPlan && p.careerPlanSetDay != null
            && p.careerPlanLastRewardYear !== state.year
            && getCurrentDayNumber() - Number(p.careerPlanSetDay) >= 30) {
          const before = p.grade;
          let result = "";
          if (p.careerPlan === "development" && p.age <= 26 && p.grade < p.potential) {
            p.grade += Math.min(2, p.potential - p.grade);
            result = `Development plan: ${before} → ${p.grade} OVR`;
          } else if (p.careerPlan === "draft" && p.stage === "Draft prospect") {
            p.agentDraftPreparation = Math.min(10, (Number(p.agentDraftPreparation) || 0) + 2);
            result = `Draft plan: preparation +2 (now ${p.agentDraftPreparation}/10)`;
          } else if (p.careerPlan === "earnings") {
            p.trust = Math.min(100, (Number(p.trust) || 0) + 3);
            result = "Earnings plan: +3 trust from financial review";
          }
          if (result) {
            p.careerPlanLastRewardYear = state.year;
            p.careerPlanHistory = (p.careerPlanHistory || []).slice(-5);
            p.careerPlanHistory.push(`Year ${state.year}: ${result}`);
            if (p.grade > before) gradeUps++;
            state.news = [`${p.name}: ${result}.`, ...(state.news || [])].slice(0,14);
          }
        }

        // Annual signed client trust adjustment
        if (p.signed) {
          const trustDelta = p.salary > 0 ? (p.sponsors && p.sponsors.length > 0 ? 5 : 3) : -4;
          p.trust = Math.min(100, Math.max(20, p.trust + trustDelta));
        }
      });

      // Retire long-serving older clients at the annual rollover. Keep their history,
      // remove them from active rosters, and reserve Immortals for earned legacies.
      state.retiredClients = state.retiredClients || [];
      state.hallOfFame = state.hallOfFame || [];
      state.prospects.filter(p => p.signed && p.stage === 'Pro').forEach(p => {
        const seasons = Number(p.proCareerSeasons) || 0;
        const age = Number(p.age) || 0;
        if (!(age >= 38 && seasons >= 8) && !(age >= 36 && seasons >= 12 && p.proCareerRetirementWatch)) return;
        if (state.retiredClients.some(r => r.id === p.id)) return;
        const crowns = Number(p.agentCareerCrowns) || 0;
        const honors = Number(p.agentCareerHonors) || 0;
        const history = Array.isArray(p.proCareerHistory) ? p.proCareerHistory.slice() : [];
        state.retiredClients.unshift({id:p.id, name:p.name, pos:p.pos, year:state.year, seasons, crowns, honors, peakOvr:Math.max(Number(p.grade)||0, Number(p.proCareerPeakOvr)||0), history});
        p.stage = 'Retired'; p.signed = false; p.team = 'Retired'; p.proCareerRole = 'Retired';
        const peak = Math.max(Number(p.grade)||0, Number(p.proCareerPeakOvr)||0);
        const qualifies = seasons >= 8 && (honors >= 2 || (crowns >= 2 && honors >= 1) || (peak >= 94 && honors >= 1));
        if (qualifies && !state.hallOfFame.some(h => h.id === p.id)) {
          state.hallOfFame.unshift({id:p.id, name:p.name, pos:p.pos, peakOvr:peak, note:`${seasons} seasons · ${honors} MVP honors · ${crowns} crowns`, yearLabel:`Inducted Year ${state.year}`});
        }
        state.news = [`${p.name} retires after ${seasons} professional seasons${qualifies ? ' and enters The Immortals' : ''}.`, ...(state.news || [])].slice(0,14);
        queueCareerMilestone(qualifies ? 'The Immortals' : 'Career Retirement', p.name, `${seasons} pro seasons · ${honors} honors · ${crowns} Dominion Crowns · Peak ${peak} OVR.${qualifies ? ' Inducted into The Immortals.' : ' Career archived.'}`, {id:`retirement:${p.id}`,symbol:qualifies?'HOF':'LEGACY',athlete:p.name});
      });

      // Prune retired unsigned veterans so the Market stays fresh
      state.prospects = state.prospects.filter(p => p.signed || p.age < 36);

      // Replenish Market with new High School, College, and Draft prospects
      const newClass = generateYearlyProspects(state.year);
      state.prospects.push(...newClass);

      const hsStar = newClass.find(p => p.stage === "High school");
      const draftStar = newClass.find(p => p.stage === "Draft prospect");
      const yearHeadlines = [
        `Year ${state.year} Kickoff: ${draftStar ? `${draftStar.pos} ${draftStar.name} (${draftStar.grade} OVR)` : "New draft class"} headlines DPF Draft board.`,
        `National Recruiting: ${hsStar ? `${hsStar.name} (${hsStar.team})` : "5-star prep talent"} enters the Market for Year ${state.year}.`,
        `Offseason Evaluation: ${gradeUps} rising athletes posted verified overall grade gains.`
      ];
      state.news = [...yearHeadlines, ...(state.news || [])].slice(0, 14);

      state.inbox.unshift({
        id: `msg-rollover-y${state.year}`,
        unread: true,
        from: "DPF Scouting Bureau",
        date: `Year ${state.year} · Jan 1`,
        title: `Year ${state.year} Class & Annual Player Progression`,
        body: `${newClass.length} new High School, College, and Draft prospects have entered the Market. ${gradeUps} prospects improved their overall grade this offseason.`
      });
    }

    function silhouetteSvg(pos, size = 40, name = "") {
      const initials = name
        ? name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase()
        : pos;
      return `
        <div class="athlete-badge">
          <span class="athlete-initials">${initials}</span>
          <b>${pos}</b>
        </div>
      `;
    }

    const DEFAULT_HOME_BG = './home-bg.jpg';
    const DEFAULT_HQ_BANNER = './hq-banner.jpg';
    const FALLBACK_ART = DEFAULT_HQ_BANNER;
    const ART_BOARDROOM = './d7f5fc35.jpeg';
    const ART_TUNNEL = './ad7c8d5a.jpeg';
    const ART_CONTRACT = './9f58d134.jpeg';

    /* ==========================================================================
       TAB RENDERERS
       ========================================================================== */
    // Phase 1 enjoyment pass: one actionable priority, derived from existing state.
    // No new save fields, timers, currencies, or progression gates.
    function getHqPriority() {
      const clients = state.prospects.filter(p => p.signed);
      const atRisk = clients.filter(p => Number(p.trust) < 35)
        .sort((a, b) => Number(a.trust) - Number(b.trust))[0];
      if (atRisk) return {
        tag: "CLIENT AT RISK", title: atRisk.name,
        detail: `Trust ${Math.round(Number(atRisk.trust))}%. Losing this client could damage your agency.`,
        action: "Review client", click: `openClientDrawer('${atRisk.id}')`
      };
      const needsPlan = clients.find(c => !c.careerPlan);
      if (needsPlan) return {
        tag: "SET CAREER PLAN", title: needsPlan.name,
        detail: `${needsPlan.pos} has no active career plan. Meet with them to unlock annual development and draft prep.`,
        action: "Set plan", click: `openClientConversation('${needsPlan.id}')`
      };
      const openSlots = Math.max(0, Number(state.rosterCap || 0) - clients.length);
      const prospects = state.prospects.filter(p => !p.signed);

      if (openSlots > 0 && prospects.length) {
        const target = [...prospects].sort((a, b) => Number(b.grade || 0) - Number(a.grade || 0))[0];
        return {tag: "NEXT OPPORTUNITY", title: target.name,
          detail: `${target.pos} · ${openSlots} open client slot${openSlots === 1 ? '' : 's'}. Scout the opportunity before committing.`,
          action: "Review prospect", click: `openProspectDrawer('${target.id}')`};
      }
      if (clients.length) return {tag: "BUILD YOUR CLIENTS", title: "Your roster is set",
        detail: "Review your athletes, protect relationships, and prepare for the next career milestone.",
        action: "Review clients", click: "switchTab('Clients')"};
      return {tag: "START YOUR AGENCY", title: "Find your first client",
        detail: "Explore available talent and choose who deserves your first pitch.",
        action: "Explore talent", click: "switchTab('Market')"};
    }

    // Rising Stars: three featured signed clients. Legacy spotlight QB is retained.
    // Automatic selection considers potential and actual football results; never guarantees stardom.
    function risingStarsCandidates() {
      return state.prospects.filter(p => p.signed && p.stage !== "Retired");
    }
    function risingStarsScore(c) {
      const log = Array.isArray(c.gameLog) ? c.gameLog : [];
      const grades = {"A+":8,"A":6,"A-":5,"B+":3,"B":2,"C-":-3,"D":-5};
      const performance = log.slice(0,4).reduce((sum,g) => sum + (grades[g.grade] || 0),0);
      return (Number(c.potential)||Number(c.grade)||0)*0.7 + (Number(c.grade)||0)*0.3 + performance;
    }
    function getRisingStars() {
      const clients = risingStarsCandidates();
      const saved = Array.isArray(state.risingStarIds) ? state.risingStarIds : [];
      const preferred = [...new Set([...saved, state.spotlightQBId].filter(Boolean))];
      const selected = preferred.map(id => clients.find(c => c.id === id)).filter(Boolean).slice(0,3);
      const others = clients.filter(c => !selected.includes(c)).sort((a,b) => risingStarsScore(b)-risingStarsScore(a));
      const result = [...selected, ...others].slice(0,3);
      state.risingStarIds = result.map(c => c.id);
      return result;
    }
    function getSpotlightQB() { return getRisingStars()[0] || null; }
    function selectRisingStar(id) {
      const c = risingStarsCandidates().find(p => String(p.id) === String(id));
      if (!c) return;
      const ids = getRisingStars().map(p => p.id);
      if (!ids.includes(c.id)) ids.splice(Math.max(0,ids.length-1),1,c.id);
      state.risingStarIds = [c.id,...ids.filter(x => x !== c.id)].slice(0,3);
      saveState(); renderAll();
      showNotice(`${c.name} added to Rising Stars.`);
    }
    function openRisingStarPicker() {
      const clients = risingStarsCandidates();
      const selected = getRisingStars().map(p => p.id);
      openDrawer(`<div class="eyebrow">RISING STARS</div><h2>Feature a client</h2><p style="font-size:12px;color:var(--text-secondary)">Follow up to three signed athletes. Featured status does not improve their odds of success.</p>${clients.map(c => `<button class="btn-action" style="width:100%;margin:6px 0;text-align:left" onclick="selectRisingStar('${c.id}');closeDrawer()">${escapeHtml(c.name)} · ${escapeHtml(c.pos)} · Potential ${Math.round(Number(c.potential)||0)} ${selected.includes(c.id)?'· Featured':''}</button>`).join('') || '<p>Sign a client to begin.</p>'}`);
    }

    // Decisions are driven by football evidence and career changes, not arbitrary dates.
    function spotlightTiming(c) {
      const story = c.agentCareerStory || {};
      const log = Array.isArray(c.gameLog) ? c.gameLog : [];
      const played = log.filter(g => g && g.year != null);
      const first = played[0];
      const firstKey = first ? `${first.year}-${first.week}` : null;
      if (!story.prep) return {stage:"prep",wait:0,title:"Prepare for the season"};
      if (!story.strategy) {
        // A real simulated game is required; no 21-day countdown.
        if (played.length && firstKey !== story.prep.gameKey) return {stage:"strategy",wait:0,title:"Review on-field performance"};
        return {stage:"strategy",wait:1,title:"Await first game result"};
      }
      if (!story.setback) {
        const since = played.filter(g => `${g.year}-${g.week}` !== story.strategy.gameKey);
        const changed = since.some(g => g.grade === "D" || g.grade === "C-" || g.grade === "A" || g.grade === "A+");
        const stageChanged = c.stage !== story.strategy.clientStage;
        if (changed || stageChanged || since.length >= 2) return {stage:"setback",wait:0,title:"Career review"};
        return {stage:"setback",wait:1,title:"Await performance trend"};
      }
      return {stage:"recap",wait:0,title:"Career journal"};
    }
    function spotlightStage(c) { return spotlightTiming(c).stage; }
    function spotlightGameKey(c) {
      const g = Array.isArray(c.gameLog) ? c.gameLog[0] : null;
      return g ? `${g.year}-${g.week}` : null;
    }
    function spotlightTrackerHtml(c) {
      const log = Array.isArray(c.gameLog) ? c.gameLog : [];
      const latest = log[0];
      const prev = log[1];
      const draft = c.stage === "Pro" || c.stage === "Drafted" ? null : getProjectedDraftSlot(c, 0);
      const trend = latest && prev ? (latest.grade.startsWith("A") && !prev.grade.startsWith("A") ? "Stock rising" :
        (["D","C-"].includes(latest.grade) ? "Scouts concerned" : "Evaluation ongoing")) : "Awaiting more evidence";
      const results = log.slice(0,3).map(g => `<div class="line"><span>Y${escapeHtml(g.year)} W${escapeHtml(g.week)} · ${escapeHtml(g.grade)}</span><strong style="font-size:11px;text-align:right">${escapeHtml(g.stats || "No stats")}</strong></div>`).join("");
      const season = state.monthIdx >= 8 && state.monthIdx <= 11;
      return `<div style="margin:12px 0;padding:12px;border:1px solid var(--border-color,#555);background:var(--bg-secondary,#171b21)">
        <div class="eyebrow">FOOTBALL CAREER TRACKER · ${season ? "IN SEASON" : "OFFSEASON"}</div>
        <div class="line"><span>Overall / Potential</span><strong>${Math.round(Number(c.grade)||0)} / ${Math.round(Number(c.potential)||0)}</strong></div>
        <div class="line"><span>Draft outlook</span><strong>${draft ? `Projected round ${draft.projRound}` : escapeHtml(c.stage || "Professional")}</strong></div>
        <div class="line"><span>Scout trend</span><strong>${escapeHtml(trend)}</strong></div>
        ${latest ? results : `<p style="font-size:12px;color:var(--text-secondary);margin:8px 0">No games simulated yet. ${season ? "Advance to the next Sunday game pulse." : "The next season begins in September; offseason decisions still affect his preparation."}</p>`}
        <small style="display:block;margin-top:8px;color:var(--text-secondary)">These are actual results from the game's weekly simulation. Draft outlook is an estimate, not a guaranteed selection.</small>
      </div>`;
    }
    // One-time optional prototype onboarding. Does not alter normal recruitment odds.
    function enrollSpotlightQB() {
      if (state.prospects.some(p => p.signed && p.prototypeStarter)) { showNotice("Micah is already on your roster."); return; }
      if (state.prototypeStarterQBClaimed) { showNotice("Prototype starter already claimed for this career."); return; }
      const signedCount = state.prospects.filter(p => p.signed).length;
      if (signedCount >= Number(state.rosterCap || 3)) { showNotice("Free one client slot to add your starter QB."); return; }
      const id = "prototype-qb-" + String(state.year || 1);
      const qb = ensureProspectPipelineFields({
        id, name:"Micah Reed", pos:"QB", stage:"College", pipelineType:"College",
        age:20, grade:73, potential:84, scouted:true, signed:true,
        competition:"Low profile", priority:"Development and a fair chance to prove himself",
        motivation:"Development & Pro Path", askFee:1.5, agentFee:1.5,
        trust:70, morale:72, team:"Independent prospect", salary:0, guaranteed:0,
        contractYears:0, sponsors:[], stats:"Under-recruited · developing passer",
        rivalDaysLeft:40, pitchCooldownUntil:0,
        prototypeStarter:true, agentCareerStartDay:getCurrentDayNumber()
      }, state.prospects.length);
      state.prospects.push(qb);
      state.prototypeStarterQBClaimed = true;
      state.spotlightQBId = qb.id;
      state.news = [`${state.agencyName} signs overlooked QB Micah Reed as its first development project.`, ...(state.news || [])].slice(0,14);
      state.inbox.unshift({id:"prototype-welcome-"+id, unread:true, from:"Micah Reed", date:getDateString(), title:"A chance to prove myself", body:"I know I'm not a top prospect. I need an agent who'll help me earn my opportunity. Let's get to work."});
      saveState(); renderAll();
      showNotice("Micah Reed joined your agency. Follow him in Rising Stars.");
    }
function renderSpotlightHtml() {
      const featured = getRisingStars();
      if (!featured.length) return `<section class="card" style="border-left:3px solid var(--accent-primary);"><div class="eyebrow">RISING STARS · 0/3</div><h3>Follow your future stars</h3><p style="font-size:12px;color:var(--text-secondary);">Feature up to three signed clients. Their actual games, development and draft outlook determine the story.</p><button class="btn-action primary sm" onclick="switchTab('Market')">Browse Prospects</button></section>`;
      const cards = featured.map(c => {
        const timing = spotlightTiming(c), stage = timing.stage;
        const done = ["prep","strategy","setback"].filter(k => (c.agentCareerStory||{})[k]).length;
        const latest = Array.isArray(c.gameLog) ? c.gameLog[0] : null;
        const outlook = c.stage === 'Pro' || c.stage === 'Drafted' ? escapeHtml(c.stage) : `Round ${getProjectedDraftSlot(c,0).projRound} projection`;
        return `<div style="padding:11px 0;border-top:1px solid var(--border-color,#555)"><div class="line"><strong>${escapeHtml(c.name)} · ${escapeHtml(c.pos)}</strong><small>${done}/3 decisions</small></div><div style="font-size:12px;color:var(--text-secondary);margin:5px 0">${Math.round(Number(c.grade)||0)} OVR · ${Math.round(Number(c.potential)||0)} potential · ${outlook}</div><div style="font-size:12px;margin-bottom:8px">${latest ? `Latest: ${escapeHtml(latest.grade)} · ${escapeHtml(latest.stats || 'Game played')}` : 'Awaiting first simulated game'}</div><button class="btn-action ${timing.wait ? '' : 'primary'} sm" onclick="openAthleteHub('${c.id}')">Open Athlete Profile</button></div>`;
      }).join('');
      return `<section class="card" style="border-left:3px solid var(--accent-primary);"><div class="eyebrow">RISING STARS · ${featured.length}/3</div><h3>Careers worth watching</h3><p style="font-size:12px;color:var(--text-secondary);">Potential is not a promise. Each athlete develops through the normal simulation.</p>${cards}<button class="btn-action sm" onclick="openRisingStarPicker()">Choose featured clients</button></section>`;
    }

    function openCareerSpotlight(id) {
      const c = getRisingStars().find(p => String(p.id) === String(id)) || getSpotlightQB();
      if (!c) { showNotice("Sign a client first."); return; }
      const timing = spotlightTiming(c), stage = timing.stage, story = c.agentCareerStory || {};
      if (timing.wait > 0) {
        showNotice(`${c.name}: ${timing.title}. Advance normally to receive new football results.`);
        return;
      }
      const entries = {
        prep: {title:"The overlooked athlete", desc:`${escapeHtml(c.name)} wants an edge before the next evaluation. You can fund focused development, study performance film, or push an aggressive publicity campaign. None guarantees a draft selection.`, options:[
          ["training","Fund focused training","$1,500 · improves preparation; costs capital"],
          ["film","Build a film-first plan","No cost · builds trust; slower exposure"],
          ["hype","Chase the spotlight","Reputation risk · higher visibility"]]},
        strategy: {title:"Whose career is this?",desc:`${escapeHtml(c.name)} has to choose between immediate exposure and patient development. Your earlier approach will influence the outcome.`,options:[
          ["patient","Prioritize development","Trust and long-term preparation"],
          ["exposure","Pursue the biggest stage","Higher risk · potential reputation boost"],
          ["listen","Let the athlete decide","Respect autonomy · less agent control"]]},
        setback: {title:"A difficult conversation",desc:`After his recent football evaluations, ${escapeHtml(c.name)} is rated ${Math.round(Number(c.grade)||0)} overall and his current stage is ${escapeHtml(c.stage || "College")}. He wants to know whether the current plan is working. How do you respond?`,options:[
          ["support","Stand by your client","Spend $750 · strengthen trust"],
          ["truth","Give a candid assessment","No cost · possible trust loss, stronger preparation"],
          ["pressure","Demand immediate results","Risk trust for short-term urgency"]]}
      };
      if (stage === "recap") {
        const lines = ["prep","strategy","setback"].map(k=>`<div class="line"><span>${k.toUpperCase()}</span><strong>${escapeHtml(story[k]?.label || "—")}</strong></div>`).join("");
        openDrawer(`<div class="eyebrow">CAREER JOURNAL</div><h2>${escapeHtml(c.name)}</h2><p style="font-size:12px;color:var(--text-secondary);">These decisions persist in your save. Preparation can now improve annual development and shift draft projections slightly. Draft selection and contract value still depend on the existing draft simulation.</p>${lines}<div class="line"><span>Current trust</span><strong>${c.trust || 0}</strong></div><button class="btn-action" onclick="openAthleteHub('${c.id}')">Client Profile</button>`);
        return;
      }
      const e = entries[stage];
      openDrawer(`<div class="eyebrow">RISING STAR · ${stage.toUpperCase()}</div><h2>${e.title}</h2><p style="font-size:13px;color:var(--text-secondary);line-height:1.5;">${e.desc}</p>${e.options.map(o=>`<button class="btn-action" style="width:100%;margin-top:9px;text-align:left;" onclick="resolveCareerSpotlight('${c.id}','${stage}','${o[0]}')"><strong>${o[1]}</strong><small style="display:block;color:var(--text-secondary);margin-top:4px;">${o[2]}</small></button>`).join("")}<button class="btn-action sm" style="margin-top:12px" onclick="closeDrawer()">Decide Later</button>`);
    }

    function resolveCareerSpotlight(id, stage, choice) {
      const c = getRisingStars().find(p => String(p.id) === String(id));
      if (!c || c.id !== id || spotlightStage(c) !== stage || spotlightTiming(c).wait > 0) return;
      const rules = {
        prep:{training:{cost:1500,trust:5,rep:0,prep:3,label:"Invested in training"},film:{cost:0,trust:7,rep:0,prep:2,label:"Built a film plan"},hype:{cost:0,trust:-3,rep:2,prep:0,label:"Pursued publicity"}},
        strategy:{patient:{cost:0,trust:5,rep:0,prep:2,label:"Chose development"},exposure:{cost:0,trust:-2,rep:2,prep:0,label:"Chased exposure"},listen:{cost:0,trust:7,rep:0,prep:1,label:"Respected athlete's choice"}},
        setback:{support:{cost:750,trust:10,rep:0,prep:1,label:"Supported through setback"},truth:{cost:0,trust:-3,rep:0,prep:3,label:"Gave candid advice"},pressure:{cost:0,trust:-9,rep:1,prep:1,label:"Applied pressure"}}
      };
      const r = rules[stage]?.[choice];
      if (!r) return;
      if (state.capital < r.cost) { showNotice(`Requires ${fmtExact(r.cost)} capital.`); return; }
      state.capital -= r.cost;
      if (r.cost) state.transactions.unshift({date:getDateString(),label:`Career decision: ${c.name}`,amount:-r.cost});
      c.trust = Math.max(0,Math.min(100,(Number(c.trust)||0)+r.trust));
      adjustAgencyReputation(r.rep);
      c.agentCareerPreparation = Math.min(10,(c.agentCareerPreparation || 0)+r.prep);
      // Preparation is applied at annual progression; exposure influences draft projection.
      // Neither guarantees a draft selection or an offer.
      if (c.agentCareerStartDay == null) c.agentCareerStartDay = getCurrentDayNumber();
      c.agentCareerStory = c.agentCareerStory || {};
      c.agentCareerStory[stage] = {label:r.label, date:getDateString(), trustChange:r.trust, preparation:r.prep, gameKey:spotlightGameKey(c), clientStage:c.stage};
      c.relationshipHistory = (c.relationshipHistory || []).slice(-9);
      c.relationshipHistory.push({year:state.year,date:getDateString(),choice:r.label,trustDelta:r.trust});
      saveState(); closeDrawer(); renderAll();
      showNotice(`${c.name}: ${r.label}. ${r.trust >= 0 ? "+" : ""}${r.trust} trust. Career journal updated.`);
    }

    function dismissOnboardingHint() {
      state.onboardingDismissed = true;
      saveState();
      renderHQ();
    }

    function renderSeasonMilestoneStrip() {
      const milestones = [
        { m: 0, d: 15, date: "Jan 15", label: "Pre-Draft Prep" },
        { m: 1, d: 15, date: "Feb 15", label: "Scouting Combine" },
        { m: 2, d: 10, date: "Mar 10", label: "Free Agency" },
        { m: 3, d: 24, date: "Apr 24", label: "DPF Draft" },
        { m: 4, d: 5,  date: "May 5",  label: "Transfer Portal" },
        { m: 5, d: 10, date: "Jun 10", label: "Brand Summit" },
        { m: 6, d: 20, date: "Jul 20", label: "Training Camp" },
        { m: 8, d: 7,  date: "Sep 7",  label: "Week 1 Kickoff" }
      ];
      const curDay = getDayNumber(state.year, state.monthIdx, state.day);
      let activeIdx = milestones.findIndex(ms => getDayNumber(state.year, ms.m, ms.d) >= curDay);
      if (activeIdx === -1) activeIdx = milestones.length - 1;
      return `
        <section class="milestone-strip-wrap" style="margin:10px 0 16px;">
          <div class="milestone-strip-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="milestone-strip-title eyebrow" style="color:#D4AF37;">Season Calendar</span>
            <span style="font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--text-secondary);">${escapeHtml(getDateString())}</span>
          </div>
          <div id="seasonMilestoneStrip" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;-webkit-overflow-scrolling:touch;">
            ${milestones.map((ms, idx) => {
              const msDay = getDayNumber(state.year, ms.m, ms.d);
              const isDone = msDay < curDay;
              const isActive = idx === activeIdx;
              const bg = isActive ? "rgba(212,175,55,0.16)" : (isDone ? "#0A0B0D" : "#14161A");
              const border = isActive ? "#D4AF37" : (isDone ? "rgba(212,175,55,0.28)" : "rgba(255,255,255,0.08)");
              const badge = isDone ? "DONE" : (isActive ? (msDay === curDay ? "TODAY" : `IN ${msDay - curDay}D`) : "UPCOMING");
              return `
                <div ${isActive ? 'onclick="advanceToNextDecision()" role="button" tabindex="0"' : ""} style="flex:0 0 auto;min-width:104px;padding:8px 10px;border-radius:10px;background:${bg};border:1px solid ${border};opacity:${isDone ? "0.72" : "1"};${isActive ? "cursor:pointer;" : ""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <span style="font-family:'IBM Plex Mono',monospace;font-size:9px;letter-spacing:0.06em;color:${isActive ? "#D4AF37" : "#8E95A2"};text-transform:uppercase;">${ms.date}</span>
                    <span style="font-family:'IBM Plex Mono',monospace;font-size:8px;color:${isActive ? "#D4AF37" : (isDone ? "#9CA3AF" : "#6B7280")};">${badge}</span>
                  </div>
                  <div style="font-size:11.5px;font-weight:700;color:${isActive ? "#F5F6F8" : "#C5CBD5"};margin-top:3px;white-space:nowrap;">${ms.label}</div>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }

    let lastRenderedKpi = { capital: null, reputation: null };
    function renderHQ() {
      const signed = state.prospects.filter(p => p.signed);
      const unsignedTargets = state.prospects
        .filter(p => !p.signed)
        .sort((a, b) => Number(b.grade || 0) - Number(a.grade || 0))
        .slice(0, 4);
      const next = getNextMilestone();
      const hq = getHqConfig();
      const bannerSrc = ART_BOARDROOM;
      const topNews = (state.news && state.news[0]) || "DPF scouting departments open regional workouts.";
      const priority = getHqPriority();

      document.getElementById("view-HQ").innerHTML = `
        <section class="exec-hero">
          <img class="exec-hero-bg" src="${bannerSrc}" alt="Executive Agency Suite" onerror="this.onerror=null;this.src='${DEFAULT_HQ_BANNER}';" />
          <div class="exec-hero-inner">
            <div class="eyebrow"><i class="live-dot"></i>YEAR ${state.year} &middot; ${escapeHtml(getSeasonPhase())}</div>
            <h1>${escapeHtml(state.agencyName)}</h1>
            <div class="exec-hero-sub">${escapeHtml(state.hqCity)} &middot; ${escapeHtml(hq.name)} &middot; Tier ${hq.tier}</div>
          </div>
        </section>

        ${renderSeasonMilestoneStrip()}

        ${!state.onboardingDismissed ? `
        <section class="card" style="background:#14161A;border:1px solid #D4AF37;margin-bottom:10px;padding:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="eyebrow" style="color:#D4AF37;">QUICK START GUIDE</span>
            <button type="button" class="btn-action sm" onclick="dismissOnboardingHint()">Dismiss</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;font-size:12px;color:#C5CBD5;line-height:1.4;">
            <div><strong style="color:#D4AF37;">1. Roster &amp; Logs:</strong> Open your 3 starting clients in <strong>Clients</strong> to review weekly performance logs and set career plans.</div>
            <div><strong style="color:#D4AF37;">2. Season Calendar:</strong> Track upcoming milestones above and tap <strong>Advance to Next Event</strong> to play Combine, FA &amp; Draft Night.</div>
            <div><strong style="color:#D4AF37;">3. Agency HQ:</strong> Reinvest commissions in <strong>Agency</strong> to upgrade office tiers and hire specialist staff.</div>
          </div>
        </section>
        ` : ""}

        <div class="exec-wire" onclick="openNewsDrawer()">
          <span class="exec-wire-label">WIRE</span>
          <span class="exec-wire-text">${escapeHtml(topNews)}</span>
        </div>

        <section class="exec-kpis">
          ${(() => {
            const capDelta = lastRenderedKpi.capital !== null ? state.capital - lastRenderedKpi.capital : 0;
            const repDelta = lastRenderedKpi.reputation !== null ? state.reputation - lastRenderedKpi.reputation : 0;
            lastRenderedKpi.capital = state.capital;
            lastRenderedKpi.reputation = state.reputation;
            const capBorder = capDelta > 0 ? "border-color:#D4AF37;box-shadow:0 0 12px rgba(212,175,55,0.28);" : (capDelta < 0 ? "border-color:var(--status-bad);" : "");
            const repBorder = repDelta > 0 ? "border-color:#D4AF37;box-shadow:0 0 12px rgba(212,175,55,0.28);" : (repDelta < 0 ? "border-color:var(--status-bad);" : "");
            return `
          <div class="exec-kpi gold" style="${capBorder}">
            <small>Capital${capDelta !== 0 ? ` (${capDelta > 0 ? "+" : ""}${fmtMoney(capDelta)})` : ""}</small>
            <strong>${fmtExact(state.capital)}</strong>
          </div>
          <div class="exec-kpi">
            <small>Roster</small>
            <strong>${signed.length}/${state.rosterCap}</strong>
          </div>
          <div class="exec-kpi" style="${repBorder}">
            <small>Reputation${repDelta !== 0 ? ` (${repDelta > 0 ? "+" : ""}${repDelta})` : ""}</small>
            <strong>${state.reputation}</strong>
          </div>`;
          })()}
        </section>

        <section class="exec-section">
          <div class="exec-event-row">
            <div style="min-width:0;">
              <div class="eyebrow">${state.pendingEvent ? "EVENT READY" : `NEXT EVENT &middot; IN ${next.days} DAY${next.days === 1 ? "" : "S"}`}</div>
              <div class="exec-event-title">${escapeHtml(next.label)}</div>
              <div class="exec-event-meta">${escapeHtml(next.date)}</div>
            </div>
            <div class="exec-event-btns">
              <button type="button" class="btn-action primary sm" onclick="advanceToNextDecision()">${state.pendingEvent ? "Resume Event" : "Advance to Next Event"}</button>
              <button type="button" class="btn-action sm" onclick="advanceDays(7)" ${state.pendingEvent ? "disabled" : ""}>+7 Days</button>
              ${state.monthIdx >= 8 && state.monthIdx <= 11 ? `<button type="button" class="btn-action sm" onclick="advanceDays(28)" ${state.pendingEvent ? "disabled" : ""}>Sim Month</button>` : ""}
            </div>
          </div>
        </section>

        ${priority ? `
        <section class="exec-section" style="margin-bottom:14px;border-left:3px solid ${priority.tag === "CLIENT AT RISK" ? "var(--status-warn)" : "var(--accent-gold)"};padding-left:12px;">
          <div class="exec-event-row">
            <div style="min-width:0;">
              <div class="eyebrow" style="color:${priority.tag === "CLIENT AT RISK" ? "var(--status-warn)" : "var(--accent-gold)"};">${escapeHtml(priority.tag)}</div>
              <div class="exec-event-title">${escapeHtml(priority.title)}</div>
              <div class="exec-event-meta">${escapeHtml(priority.detail)}</div>
            </div>
            <div class="exec-event-btns">
              <button type="button" class="btn-action sm" onclick="${priority.click}">${escapeHtml(priority.action)}</button>
            </div>
          </div>
        </section>
        ` : ""}

        <div class="exec-section-head" style="margin-bottom:0;">
          <span class="eyebrow">${signed.length ? "YOUR CLIENTS" : "AVAILABLE PROSPECTS"}</span>
          <button type="button" onclick="switchTab('${signed.length ? "Clients" : "Market"}')" style="background:none;border:0;color:#D4B876;font-family:'IBM Plex Mono',monospace;font-size:10px;font-weight:700;letter-spacing:0.08em;cursor:pointer;">VIEW ALL &rsaquo;</button>
        </div>

        <div class="exec-carousel">
          ${(signed.length ? signed.slice(0, 3) : unsignedTargets).map(t => {
            const est = getEstGradeRange(t);
            const rDays = typeof t.rivalDaysLeft === "number" ? t.rivalDaysLeft : 35;
            const pipe = t.pipelineType || ensureProspectPipelineFields(t).pipelineType;
            return `
              <article class="exec-slide" onclick="${t.signed ? `openAthleteHub('${t.id}')` : `openProspectDrawer('${t.id}')`}">
                <div class="exec-slide-top">
                  <div style="min-width:0;">
                    <span class="pill" style="font-size:8.5px;padding:1px 6px;">${escapeHtml(pipe)}</span>
                    <div class="exec-slide-name">${escapeHtml(t.name)}</div>
                    <div class="exec-slide-sub">${escapeHtml(t.pos)} &middot; ${escapeHtml(t.team)}</div>
                  </div>
                  <div class="exec-slide-ovr">
                    <strong style="${!t.scouted && !t.signed ? 'font-size:17px;' : ''}">${t.scouted || t.signed ? t.grade : `${est.min}&ndash;${est.max}`}</strong>
                    <small>${t.scouted || t.signed ? 'VERIFIED' : 'EST OVR'}</small>
                  </div>
                </div>
                <div class="exec-slide-foot">
                  <span>${t.signed ? ((Number(t.suspendedWeeks) || 0) > 0 ? `<strong style="color:var(--status-bad);">SUSPENDED (${Number(t.suspendedWeeks)}W)</strong>` : `TRUST ${t.trust}%`) : (t.scouted ? 'SCOUTED PROSPECT' : 'AVAILABLE PROSPECT')}</span>
                  <span style="color:#E2C98A;font-weight:700;">${t.signed ? 'CAREER PROFILE &rsaquo;' : 'MEET &rsaquo;'}</span>
                </div>
              </article>
            `;
          }).join("")}
        </div>

        ${state.monthIdx >= 8 && state.monthIdx <= 11 && state.lastSundayPulse ? `
          <div class="exec-section" style="border-top:1px solid rgba(255,255,255,0.065);">
            <div class="exec-section-head">
              <span class="eyebrow"><i class="live-dot"></i>SUNDAY PULSE &middot; WK ${state.lastSundayPulse.week}</span>
              <button type="button" onclick="openWeeklyLogDrawer('ALL')" style="background:none;border:0;color:#D4B876;font-family:'IBM Plex Mono',monospace;font-size:10px;font-weight:700;letter-spacing:0.08em;cursor:pointer;">PAST WEEKS &rsaquo;</button>
            </div>
            ${state.lastSundayPulse.lines.map(line => `
              <div style="font-size:12px;color:#B4BECE;line-height:1.45;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${escapeHtml(line)}</div>
            `).join("")}
          </div>
        ` : ""}

        <div class="exec-section" style="border-top:1px solid rgba(255,255,255,0.065);padding-top:10px;">
          <button type="button" class="btn-action sm" style="width:100%;" onclick="openAwardsDrawer()">Awards &amp; Legacy</button>
        </div>
      `;
    }

    function renderClients() {
      const signed = state.prospects.filter(p => p.signed);
      const sub = state.clientSubTab === "Relations" ? "Directory" : state.clientSubTab;
      let bodyHtml = "";

      if (sub === "Directory") {
        if (!signed.length) {
          bodyHtml = `
            <div class="card">
              <div class="eyebrow">ACTIVE ROSTER</div>
              <h2>No signed clients yet</h2>
              <p style="margin:6px 0 12px;font-size:13px;color:var(--text-secondary);line-height:1.45;">
                Recruit High School recruits, college NIL stars, DPF Draft prospects, or veteran free agents in the Market tab.
              </p>
              <button type="button" class="btn-action primary" style="width:100%;" onclick="switchTab('Market')">Browse Prospects</button>
            </div>
          `;
        } else {
          bodyHtml = `<div class="tile-list">` + signed.map(c => {
            const yrsToDraft = (c.stage === "High school" || c.stage === "College") ? Math.max(1, 22 - (c.age || 18)) : 0;
            const draftTag = yrsToDraft > 0 ? ` &middot; Draft in ${yrsToDraft} yr${yrsToDraft === 1 ? "" : "s"}` : "";
            const trustColor = c.trust < 35 ? "var(--status-bad)" : (c.trust >= 75 ? "var(--status-good)" : "var(--accent-gold)");
            const perf = getSeasonPerfSummary(c);
            const suspWeeks = Number(c.suspendedWeeks) || 0;
            return `
            <button type="button" class="roster-tile" onclick="openClientDrawer('${c.id}')">
              ${silhouetteSvg(c.pos, 38, c.name)}
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <strong style="font-family:'Oswald',sans-serif;font-size:18px;letter-spacing:0.02em;">${escapeHtml(c.name)}</strong>
                  ${suspWeeks > 0 ? `<span class="tag-alert">SUSPENDED (${suspWeeks}W)</span>` : ""}
                  ${c.trust < 35 ? `<span class="tag-alert">LOW TRUST</span>` : ""}
                  ${perf.gamesPlayed > 0 && suspWeeks === 0 ? `<span class="pill" style="font-size:9px;padding:1px 6px;border-color:#D4AF37;color:#D4AF37;">${escapeHtml(perf.seasonGrade)} &middot; ${escapeHtml(perf.status)}</span>` : ""}
                </div>
                <span style="font-size:11.5px;color:var(--text-secondary);display:block;margin-top:1px;">${escapeHtml(c.stage)} &middot; ${escapeHtml(c.team)}${draftTag}</span>
                <span class="tile-status" style="color:${trustColor};">Trust ${c.trust}% &middot; ${c.salary > 0 ? fmtMoney(c.salary) + "/yr" : "Seeking contract"}</span>
                <div class="kpi-bar" style="margin-top:5px;"><i style="width:${c.trust}%;background:${trustColor};"></i></div>
              </div>
              <div class="grade-plate">
                <strong>${c.grade}</strong>
                <small>OVR</small>
              </div>
              <span style="color:var(--text-secondary);font-weight:700;">&rsaquo;</span>
            </button>
          `;
          }).join("") + `</div>`;
        }
      } else if (sub === "Negotiations") {
        const negotiable = signed.filter(c => c.stage !== "Draft prospect");
        if (!negotiable.length) {
          bodyHtml = `
            <div class="card">
              <div class="eyebrow">CONTRACT DESK</div>
              <h2>No active negotiation windows</h2>
              <p style="margin:6px 0 0;font-size:13px;color:var(--text-secondary);line-height:1.45;">
                Sign a High School, College, or Pro free agent client—or advance to Apr 24 for automatic DPF Draft Night rookie scale signings.
              </p>
            </div>
          `;
        } else {
          bodyHtml = `<div class="tile-list">` + negotiable.map(c => {
            const nilLocked = c.stage !== "Pro" && c.nilSignedYear === state.year;
            return `
            <div class="card" style="display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <span class="pill">${c.stage}</span>
                  <h3 style="margin:4px 0 0;font-size:18px;">${c.name} (${c.pos})</h3>
                  <small style="color:var(--text-secondary);">${c.team} &middot; Current: ${c.salary > 0 ? fmtMoney(c.salary) + "/yr" : "Unsigned"}</small>
                </div>
                <strong class="font-mono-num" style="font-size:20px;color:var(--accent-gold);">${c.grade}</strong>
              </div>
              <button type="button" class="btn-action primary sm" ${nilLocked ? "disabled" : ""} onclick="openNegotiationDrawer('${c.id}')">
                ${c.stage === "Pro" ? (isProFreeAgencyOpen() ? "Negotiate DPF Contract" : "Pre-FA Soft Talks (Opens Mar 10)") : (nilLocked ? `NIL Signed for Year ${state.year}` : "Negotiate College / NIL Package")}
              </button>
            </div>
          `;
          }).join("") + `</div>`;
        }
      } else {
        bodyHtml = `
          <div class="card">
            <div class="eyebrow">CLIENT WELLNESS &amp; TRUST</div>
            <h2>Relationship Retention</h2>
            <p style="margin:6px 0 10px;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
              Trust changes through career decisions and occasional conversations. Low trust makes cooperation and negotiations harder, but signed clients cannot be randomly taken by rival agencies.
            </p>
            ${signed.length ? signed.map(c => `
              <div style="padding:8px 0;border-top:1px solid var(--line-subtle);">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:600;gap:6px;">
                  <span>${c.name} (${c.pos}) ${c.trust < 35 ? `<span class="pill" style="background:rgba(248,113,113,0.14);color:var(--status-bad);margin-left:4px;">LOW TRUST</span>` : ""}</span>
                  <span class="font-mono-num" style="color:${c.trust < 35 ? "var(--status-bad)" : "var(--accent-gold)"};">${c.trust}% Trust</span>
                </div>
                <div class="meter-track"><div class="meter-fill" style="width:${c.trust}%;background:${c.trust < 35 ? "var(--status-bad)" : "var(--accent-primary)"};"></div></div>
                <div style="margin-top:8px;display:flex;gap:6px;">
                  <button type="button" class="btn-action sm" style="flex:1;" onclick="openClientConversation('${c.id}')">Talk Career Strategy</button>
                </div>
              </div>
            `).join("") : `<p style="font-size:12.5px;color:var(--text-muted);margin:0;">Sign a client to track wellness and trust.</p>`}
          </div>
        `;
      }

      document.getElementById("view-Clients").innerHTML = `
        <section class="exec-hero compact">
          <img class="exec-hero-bg" src="${ART_CONTRACT}" alt="Contract Portfolio" onerror="this.onerror=null;this.src='${DEFAULT_HQ_BANNER}';" />
          <div class="exec-hero-inner">
            <div class="eyebrow">CLIENT ROSTER</div>
            <h1>${signed.length} Active Client${signed.length === 1 ? "" : "s"}</h1>
          </div>
        </section>
        <div class="toolbar">
          <button type="button" class="${sub === "Directory" ? "selected" : ""}" onclick="setClientSubTab('Directory')">Directory</button>
          <button type="button" class="${sub === "Negotiations" ? "selected" : ""}" onclick="setClientSubTab('Negotiations')">Negotiations</button>
          </div>
        <div class="exec-pad">${sub === "Directory" && signed.length ? `<p style="margin:0 0 10px;color:var(--text-secondary);font-size:12px;">Tap an athlete for career, dossier, history, and relationship details.</p>` : ""}${bodyHtml}</div>
      `;
    }

    function getProspectSortScore(p, sortBy) {
      const est = getEstGradeRange(p);
      const effectiveGrade = p.scouted ? p.grade : Math.round((est.min + est.max) / 2);

      if (sortBy === "available") return recruitmentBlock(p) ? -100 + effectiveGrade : effectiveGrade + 100;
      return effectiveGrade;
    }

    function renderMarketProspectListHtml(pipeFilter) {
      const posFilter = state.marketPosFilter || "All";
      const quickFilter = state.marketQuickFilter || "All";
      const sortBy = state.marketSortBy || "grade";
      const today = getCurrentDayNumber();

      const filtered = state.prospects
        .map((raw, idx) => ({ p: ensureProspectPipelineFields(raw, idx), idx }))
        .filter(({ p }) => {
          if (p.signed) return false;
          if (pipeFilter !== "All" && p.pipelineType !== pipeFilter) return false;
          if (posFilter !== "All" && p.pos !== posFilter) return false;
          const rivalDays = typeof p.rivalDaysLeft === "number" ? p.rivalDaysLeft : 35;
          if (quickFilter === "scouted" && !p.scouted) return false;
          const q = String(marketSearchQuery || "").trim().toLowerCase();
          if (q && !`${p.name} ${p.pos} ${p.team}`.toLowerCase().includes(q)) return false;

          return true;
        })
        .sort((a, b) => getProspectSortScore(b.p, sortBy) - getProspectSortScore(a.p, sortBy));

      if (!filtered.length) {
        return `
          <div class="card">
            <p style="margin:0 0 8px;font-size:13px;color:var(--text-secondary);">No unsigned prospects match the current board filters.</p>
            <button type="button" class="btn-action sm" onclick="resetRecruitingBoardFilters()">Reset Board Filters</button>
          </div>
        `;
      }

      return filtered.map(({ p }) => {
        const est = getEstGradeRange(p);
        const cdLeft = p.pitchCooldownUntil && p.pitchCooldownUntil > today ? p.pitchCooldownUntil - today : 0;
        const rivalDays = typeof p.rivalDaysLeft === "number" ? p.rivalDaysLeft : 35;
        const minRep = getProspectMinReputation(p);
        const repLocked = state.reputation < minRep;

        let metaRow = "";
        if (p.pipelineType === "Draft Class") {
          metaRow = `Proj ${p.projRound} &middot; ${p.combineStatus}`;
        } else if (p.pipelineType === "Transfer Portal") {
          metaRow = `${p.eligibility} &middot; Priority: ${p.portalPriority}`;
        } else {
          metaRow = `Class: ${p.classYear} &middot; Upside: ${p.upsideCeiling}`;
        }

        return `
          <button type="button" class="roster-tile" onclick="openProspectDrawer('${p.id}')">
            ${silhouetteSvg(p.pos, 38, p.name)}
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-bottom:3px;">
                <span class="pill" style="font-size:8.5px;padding:1px 6px;">${p.pipelineType}</span>
                <span class="tag-muted">${escapeHtml(p.motivation)}</span>
                ${repLocked ? `<span class="tag-alert">REQ REP ${minRep}</span>` : ""}
              </div>
              <strong style="font-family:'Oswald',sans-serif;font-size:19px;display:block;line-height:1.08;letter-spacing:0.02em;">${escapeHtml(p.name)}</strong>
              <span style="font-size:11.5px;color:var(--text-secondary);display:block;margin-top:2px;">${metaRow}</span>${collegeForName(p.team) ? `<span style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--text-secondary);">${collegeLogo(collegeForName(p.team),20)}${escapeHtml(p.team)}</span>` : ""}
              <span class="tile-status" style="color:${cdLeft > 0 ? "var(--status-bad)" : (rivalDays <= 10 ? "var(--status-bad)" : "var(--accent-gold)")};">
                ${cdLeft > 0 ? `Negotiations closed ${cdLeft}d` : (p.scouted ? `${p.trait || "Verified"} · Available` : "Unscouted · Available")}
              </span>
            </div>
            <div class="grade-plate">
              <strong style="${!p.scouted ? "font-size:15px;" : ""}">${p.scouted ? p.grade : `${est.min}&ndash;${est.max}`}</strong>
              <small>${p.scouted ? "VERIFIED" : "EST OVR"}</small>
            </div>
            <span style="color:var(--text-secondary);font-weight:700;">&rsaquo;</span>
          </button>
        `;
      }).join("");
    }

    let marketSearchQuery = "";
    function setMarketSearchQuery(val) {
      marketSearchQuery = String(val || "");
      const listEl = document.getElementById("market-prospect-list");
      if (listEl) listEl.innerHTML = renderMarketProspectListHtml(state.marketStageFilter || "All");
    }

    function renderRecruitingBoardControlsHtml(pipeFilter) {
      const positions = ["All", "QB", "WR", "RB", "EDGE", "DB", "OT", "LB", "TE"];
      const posFilter = state.marketPosFilter || "All";
      const quickFilter = state.marketQuickFilter || "All";
      const sortBy = state.marketSortBy || "grade";
      const searchBar = `<input type="search" value="${escapeHtml(marketSearchQuery)}" oninput="setMarketSearchQuery(this.value)" placeholder="Search prospect, position, or school..." aria-label="Search prospects" style="width:100%;box-sizing:border-box;margin-bottom:8px;padding:9px 11px;border-radius:8px;background:#0A0B0D;border:1px solid rgba(212,175,55,0.28);color:#F5F6F8;font-size:12.5px;" />`;

      return `
        <div id="market-board-controls" class="board-deck">
          ${searchBar}
          <div class="chip-strip" aria-label="Position filter">
            ${positions.map(pos => `
              <button type="button" class="chip-btn ${posFilter === pos ? "selected" : ""}" onclick="setMarketPosFilter('${pos}')">
                ${pos === "All" ? "All Pos" : pos}
              </button>
            `).join("")}
          </div>
          <div class="board-deck-row">
            <div style="display:flex;gap:5px;">
              <button type="button" class="chip-btn ${quickFilter === "scouted" ? "selected" : ""}" onclick="toggleMarketQuickFilter('scouted')">Scouted</button>

            </div>
            <div style="display:flex;gap:4px;">
              <button type="button" class="chip-btn ${sortBy === "grade" ? "selected" : ""}" onclick="setMarketSortBy('grade')">Grade</button>

              <button type="button" class="chip-btn ${sortBy === "available" ? "selected" : ""}" onclick="setMarketSortBy('available')">Available</button>
            </div>
          </div>
        </div>
        <div id="market-prospect-list" class="tile-list">
          ${renderMarketProspectListHtml(pipeFilter)}
        </div>
      `;
    }

    function refreshMarketBoard() {
      const pipeFilter = ["All", "Draft Class", "Transfer Portal", "College", "Pro FA"].includes(state.marketStageFilter)
        ? state.marketStageFilter
        : "All";
      const tabs = document.getElementById("market-pipeline-tabs");
      if (tabs) {
        tabs.querySelectorAll(".pipe-tab").forEach(btn => {
          btn.classList.toggle("selected", btn.dataset.pipe === pipeFilter);
        });
      }
      const wrap = document.getElementById("market-board-wrap");
      if (wrap) {
        wrap.innerHTML = renderRecruitingBoardControlsHtml(pipeFilter);
      } else {
        renderMarket();
      }
    }

    function setMarketPosFilter(pos) {
      state.marketPosFilter = pos;
      saveState();
      refreshMarketBoard();
    }

    function toggleMarketQuickFilter(flag) {
      state.marketQuickFilter = state.marketQuickFilter === flag ? "All" : flag;
      saveState();
      refreshMarketBoard();
    }

    function setMarketSortBy(sortKey) {
      state.marketSortBy = sortKey;
      saveState();
      refreshMarketBoard();
    }

    function resetRecruitingBoardFilters() {
      state.marketStageFilter = "All";
      state.marketPosFilter = "All";
      state.marketQuickFilter = "All";
      state.marketSortBy = "grade";
      saveState();
      refreshMarketBoard();
    }

    function renderMarket() {
      const sub = state.marketSubTab;
      const pipeFilter = ["All", "Draft Class", "Transfer Portal", "College", "Pro FA"].includes(state.marketStageFilter)
        ? state.marketStageFilter
        : "All";
      let bodyHtml = "";

      if (sub === "Athletes") {
        const pipelines = ["All", "Draft Class", "Transfer Portal", "College", "Pro FA"];
        const unsigned = state.prospects.filter(p => !p.signed);
        const counts = {
          "All": unsigned.length,
          "Draft Class": unsigned.filter(p => (p.pipelineType || ensureProspectPipelineFields(p).pipelineType) === "Draft Class").length,
          "Transfer Portal": unsigned.filter(p => (p.pipelineType || ensureProspectPipelineFields(p).pipelineType) === "Transfer Portal").length,
          "College": unsigned.filter(p => (p.pipelineType || ensureProspectPipelineFields(p).pipelineType) === "College").length,
          "Pro FA": unsigned.filter(p => (p.pipelineType || ensureProspectPipelineFields(p).pipelineType) === "Pro FA").length
        };

        bodyHtml = `
          <div id="market-pipeline-tabs" class="pipe-tabs" role="tablist" aria-label="Recruiting Pipeline">
            ${pipelines.map(pl => `
              <button type="button" class="pipe-tab ${pipeFilter === pl ? "selected" : ""}" data-pipe="${pl}" onclick="setMarketStageFilter('${pl}')">
                <span>${pl === "Transfer Portal" ? "Portal" : (pl === "Draft Class" ? "Draft" : pl)}</span>
                <span class="pipe-count">(${counts[pl]})</span>
              </button>
            `).join("")}
          </div>
          <div id="market-board-wrap" style="display:flex;flex-direction:column;gap:8px;">
            ${renderRecruitingBoardControlsHtml(pipeFilter)}
          </div>
        `;
      } else if (sub === "Sponsors") {
        const signed = state.prospects.filter(p => p.signed);
        bodyHtml = `
          <div class="card" style="padding:10px 12px;">
            <span style="font-size:12px;color:var(--text-secondary);">Match your signed clients with regional and national brands to earn endorsement commissions at each athlete’s agreed rate.</span>
          </div>
          <div class="tile-list">
            ${SPONSORS.map(sp => `
              <div class="card" style="display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                  <div>
                    <span class="pill">${sp.tier} &middot; ${sp.exclusivity}</span>
                    <h3 style="margin:4px 0 2px;font-size:18px;">${sp.name}</h3>
                    <p style="margin:0;font-size:12px;color:var(--text-secondary);">${sp.desc}</p>
                  </div>
                  <div style="text-align:right;">
                    <strong class="font-mono-num" style="color:var(--accent-gold);font-size:16px;">${fmtExact(sp.payout)}</strong>
                    <small style="display:block;font-size:10.5px;color:var(--text-secondary);">Min ${sp.minGrade} OVR</small>
                  </div>
                </div>
                <button type="button" class="btn-action primary sm" ${signed.length === 0 ? "disabled" : ""} onclick="openSponsorPitchDrawer('${sp.id}')">
                  ${signed.length === 0 ? "Sign a client first" : "Pitch Signed Client"}
                </button>
              </div>
            `).join("")}
          </div>
        `;
      } else if (sub === "DPF") {
        bodyHtml = `
          <div class="card" style="padding:10px 12px;">
            <span style="font-size:12px;color:var(--text-secondary);">All 32 franchises in this career, cap space and positional needs.</span>
            <button type="button" class="btn-action sm" style="width:100%;margin-top:8px" onclick="openDpfLoreDrawer()">Meet the DPF</button>
          </div>
          <div class="tile-list">
            ${getDpfTeams().map(t => `
              <div class="card" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;">
                <div class="dpf-market-team">
                  ${t.logo ? `<img class="dpf-club-logo" src="${escapeHtml(t.logo)}" alt="">` : ""}
                  <div>
                    <span class="pill">${escapeHtml(t.conf)} ${escapeHtml(t.div)}</span>
                    <strong style="display:block;font-size:14.5px;margin-top:3px;">${escapeHtml(t.name)} (${escapeHtml(t.code)})</strong>
                    <small style="color:var(--text-secondary);font-size:11.5px;">${t.coach ? "HC " + escapeHtml(t.coach) + " &middot; " : ""}Needs: ${escapeHtml(t.need)}</small>
                  </div>
                </div>
                <div style="text-align:right;">
                  <strong class="font-mono-num" style="color:var(--accent-gold);font-size:14px;">$${t.capSpace.toFixed(1)}M</strong>
                  <small style="display:block;font-size:10.5px;color:var(--text-secondary);">Cap Space</small>
                </div>
              </div>
            `).join("")}
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="card" style="padding:10px 12px;">
            <span style="font-size:12px;color:var(--text-secondary);">16 schools · 4 conferences</span>
          </div>
          <div class="tile-list">
            ${COLLEGES.map(col => `
              <div class="card" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;max-width:75%;">
                  ${collegeLogo(col,46)}
                  <div style="min-width:0;">
                    <span class="pill">${escapeHtml(col.conf)}</span>
                    <strong style="display:block;font-size:14.5px;margin-top:3px;">${escapeHtml(col.name)}</strong>
                    <small style="color:var(--text-secondary);font-size:11.5px;">${escapeHtml(col.mascot)} · ${escapeHtml(col.pitch)}</small>
                  </div>
                </div>
                <div style="text-align:right;">
                  <strong class="font-mono-num" style="color:var(--accent-gold);font-size:14px;">$${col.nilPool.toFixed(1)}M</strong>
                  <small style="display:block;font-size:10.5px;color:var(--text-secondary);">NIL Pool</small>
                </div>
              </div>
            `).join("")}
          </div>
        `;
      }

      document.getElementById("view-Market").innerHTML = `
        <section class="exec-hero compact">
          <img class="exec-hero-bg" src="${ART_TUNNEL}" alt="Stadium Tunnel" onerror="this.onerror=null;this.src='${DEFAULT_HQ_BANNER}';" />
          <div class="exec-hero-inner">
            <div class="eyebrow">SCOUTING &amp; LEAGUE DIRECTORY</div>
            <h1>Talent &amp; League Market</h1>
          </div>
        </section>
        <div class="toolbar">
          <button type="button" class="${sub === "Athletes" ? "selected" : ""}" onclick="setMarketSubTab('Athletes')">Athletes</button>
          <button type="button" class="${sub === "Sponsors" ? "selected" : ""}" onclick="setMarketSubTab('Sponsors')">Sponsors</button>
          <button type="button" class="${sub === "DPF" ? "selected" : ""}" onclick="setMarketSubTab('DPF')">32 DPF</button>
          <button type="button" class="${sub === "NCAA" ? "selected" : ""}" onclick="setMarketSubTab('NCAA')">College</button>
        </div>
        <div class="exec-pad">${bodyHtml}</div>
      `;
    }

    function renderInbox() {
      const unreadCount = state.inbox.filter(m => m.unread).length;
      const inboxPanel = document.getElementById("view-Inbox");
      inboxPanel.innerHTML = `
        <section class="exec-hero compact">
          <img class="exec-hero-bg" src="${ART_BOARDROOM}" alt="Agency Inbox" onerror="this.onerror=null;this.src='${DEFAULT_HQ_BANNER}';" />
          <div class="exec-hero-inner">
            <div class="eyebrow">COMMUNICATIONS</div>
            <h1>Agency Inbox (${unreadCount} Unread)</h1>
          </div>
        </section>
        <div class="exec-pad">
        ${unreadCount > 0 ? `
          <button type="button" class="btn-action sm" onclick="markAllInboxRead()">Mark all messages read</button>
        ` : ""}
        <div class="tile-list" style="gap:10px !important;">
          ${state.inbox.filter(msg => (msg.dilemma && !msg.resolvedChoice) || msg.unread).map(msg => `
            <div class="card" style="border-color: ${msg.unread ? "var(--line-strong)" : "var(--line-subtle)"};" data-inbox-id="${escapeHtml(msg.id)}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:8px;">
                <span class="eyebrow">${escapeHtml(msg.from)}</span>
                <div style="display:flex;align-items:center;gap:6px;">
                  ${msg.dilemma ? `<span class="pill">${msg.resolvedChoice ? "Resolved" : "Action Required"}</span>` : ""}
                  <small class="font-mono-num" style="font-size:11px;color:var(--text-secondary);">${escapeHtml(msg.date)}</small>
                </div>
              </div>
              <h3 style="margin:0 0 5px;font-size:17px;">${escapeHtml(msg.title)}</h3>
              <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${escapeHtml(msg.body)}</p>
              ${msg.dilemma && !msg.resolvedChoice ? `
                <div style="display:grid;grid-template-columns:1fr;gap:6px;margin-top:10px;">
                  ${msg.dilemma.options.map((opt, idx) => `
                    <button type="button" class="btn-action sm ${idx === 0 ? "primary" : ""}" ${opt.capital < 0 && state.capital < Math.abs(opt.capital) ? "disabled" : ""} data-inbox-option="${idx}">
                      ${escapeHtml(opt.label)}
                    </button>
                  `).join("")}
                </div>
              ` : (msg.resolvedChoice ? `
                <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line-subtle);font-size:12px;color:var(--accent-gold);font-weight:600;">
                  Decision: ${escapeHtml(msg.resolvedChoice)}
                </div>
              ` : "")}
            </div>
          `).join("") || `<div class="card" style="font-size:13px;">No unread messages or pending decisions.</div>`}
        </div>
        ${(state.inbox || []).some(msg => !msg.unread && (!msg.dilemma || msg.resolvedChoice)) ? `<button type="button" class="btn-action sm" onclick="openInboxArchive()">Read messages (${state.inbox.filter(msg => !msg.unread && (!msg.dilemma || msg.resolvedChoice)).length})</button>` : ""}
        </div>
      `;
      inboxPanel.removeEventListener("click", handleInboxClick);
      inboxPanel.addEventListener("click", handleInboxClick);
    }

    function handleInboxClick(event) {
      const card = event.target.closest("[data-inbox-id]");
      if (!card || !event.currentTarget.contains(card)) return;
      const option = event.target.closest("button[data-inbox-option]");
      if (option && card.contains(option)) {
        if (option.disabled) return;
        const index = Number(option.dataset.inboxOption);
        if (!Number.isInteger(index) || index < 0) return;
        resolveInboxDilemma(card.dataset.inboxId, index);
        return;
      }
      markMessageRead(card.dataset.inboxId);
    }

    function openInboxArchive() {
      const archived = (state.inbox || []).filter(msg => !msg.unread && (!msg.dilemma || msg.resolvedChoice)).slice(0, 60);
      openDrawer(`<h2>Read Messages</h2><div class="tile-list">${archived.map(msg => `<div class="card"><div class="eyebrow">${escapeHtml(msg.from || "Agency")}</div><strong>${escapeHtml(msg.title || "Update")}</strong><p style="font-size:12px;">${escapeHtml(msg.body || "")}</p></div>`).join("")}</div>`);
    }

    function resolveInboxDilemma(msgId, optionIdx) {
      const msg = state.inbox.find(m => String(m.id) === String(msgId));
      if (!msg || !msg.dilemma || msg.resolvedChoice || !Number.isInteger(optionIdx) || optionIdx < 0 || !Array.isArray(msg.dilemma.options)) return false;
      const opt = msg.dilemma.options[optionIdx];
      if (!opt) return false;
      const client = state.prospects.find(p => p.id === msg.dilemma.clientId);
      if (!client || !client.signed) {
        msg.resolvedChoice = "Decision closed: athlete no longer represented.";
        msg.unread = false;
        saveState(); renderAll(); showNotice(msg.resolvedChoice);
        return true;
      }
      const capital = Number(opt.capital || 0);
      if (!Number.isFinite(capital)) return false;
      if (capital < 0 && state.capital < -capital) {
        showNotice(`Insufficient capital (${fmtExact(-capital)} required).`);
        return false;
      }

      client.trust = Math.min(100, Math.max(20, Number(client.trust || 0) + (Number(opt.trust) || 0)));
      if (opt.grade) {
        client.grade = Math.min(99, Number(client.grade) + Number(opt.grade));
        client.potential = Math.max(client.potential, client.grade);
      }
      if (opt.rep) adjustAgencyReputation(Number(opt.rep));
      if (capital) {
        state.capital += capital;
        state.transactions.unshift({date: getDateString(), label: `${msg.title.split(":")[0]}: ${client.name}`, amount: capital});
      }

      // The two explicit crisis release options must actually remove representation.
      // Index/kind fallback supports existing careers generated before this fix.
      if (opt.releaseClient === true || ((msg.dilemma.kind === "suspension" || msg.dilemma.kind === "legal") && optionIdx === 2)) {
        client.signed = false;
        delete client.recruitCounter;
      } else {
        checkTrustDepartures();
      }
      msg.resolvedChoice = String(opt.note || opt.label || "Decision recorded.");
      msg.unread = false;
      saveState();
      renderAll();
      showNotice(msg.resolvedChoice);
      return true;
    }

    // Agency progression is earned through actual signed clients, contracts and draft success.
    // No new currencies, action timers, or recurring chores are introduced.
    function getAgencyProgress() {
      const stats = state.careerStats || {};
      const signed = (state.prospects || []).filter(p => p.signed).length;
      const deals = Math.max(0, Number(stats.dealsClosed) || 0);
      const picks = Math.max(0, Number(stats.draftPicks) || 0);
      const crowns = Math.max(0, Number(stats.crownWins) || 0);
      const rep = Math.max(0, Number(state.reputation) || 0);
      const volume = Math.max(0, Number(stats.contractVolume) || 0);
      const stakes = (state.ownedStakes || []).length;
      const milestones = [
        {name: "First Client", done: signed >= 1, detail: "Represent your first athlete", benefit: "Client career management unlocked"},
        {name: "Proven Negotiator", done: deals >= 3, detail: `${deals}/3 deals closed`, benefit: "Agency track record established"},
        {name: "Draft-Day Presence", done: picks >= 1, detail: `${picks}/1 DPF draft picks`, benefit: "Draft credentials established"},
        {name: "Trusted Agency", done: rep >= 50, detail: `${rep}/50 reputation`, benefit: "Elite prospects can consider your agency"},
        {name: "Championship Pedigree", done: crowns >= 1, detail: `${crowns}/1 Dominion Crown wins`, benefit: "Championship legacy recorded"},
        {name: "$100M Deal Maker", done: volume >= 100000000, detail: `${fmtMoney(volume)} / $100M volume`, benefit: "National power-broker status"},
        {name: "Franchise Partner", done: stakes >= 1, detail: `${stakes}/1 DPF equity stakes`, benefit: "Weekly franchise dividend stream"},
        {name: "Global Sports Empire", done: (state.facilityTier || 1) >= 4, detail: `HQ Tier ${state.facilityTier || 1}/4`, benefit: "15 roster slots & 30% scout discount"}
      ];
      const completed = milestones.filter(m => m.done).length;
      const next = milestones.find(m => !m.done);
      return {milestones, completed, next};
    }

    function renderAgency() {
      const hq = getHqConfig();
      const nextHq = hq.nextUpgradeCost ? getHqConfig(state.facilityTier + 1) : null;
      const staffPayroll = state.staff.reduce((sum, key) => {
        const role = STAFF_ROLES.find(r => r.key === key);
        return sum + (role ? role.salary : 0);
      }, 0);
      const overhead = getMonthlyOverhead();
      const scoutCost = getScoutCost();
      const queuedInstallments = state.prospects
        .filter(p => p.signed && (p.installmentPool || 0) > 0)
        .reduce((sum, p) => sum + Math.round(p.installmentPool), 0);

      document.getElementById("view-Agency").innerHTML = `
        <section class="exec-hero compact">
          <img class="exec-hero-bg" src="${ART_BOARDROOM}" alt="Executive Boardroom" onerror="this.onerror=null;this.src='${DEFAULT_HQ_BANNER}';" />
          <div class="exec-hero-inner">
            <div class="eyebrow">PRACTICE OPERATIONS</div>
            <h1>${escapeHtml(state.agencyName)} &middot; ${escapeHtml(state.hqCity)}</h1>
          </div>
        </section>

        <div class="card">
          <div class="eyebrow">HEADQUARTERS &amp; TIER PERKS</div>
          <div class="line"><span>Office Tier</span><strong>${hq.name} (Tier ${hq.tier}/3)</strong></div>
          <div class="line"><span>Roster Capacity</span><strong class="font-mono-num">${state.rosterCap} Client Slots</strong></div>
          <div class="line"><span>DPF Contract Fee Cap</span><strong class="font-mono-num" style="color:var(--accent-gold);">${getProContractFeePct()}% (Max ${hq.maxContractFee}%)</strong></div>
          <div class="line"><span>Default NIL &amp; Endorsement Rate</span><strong class="font-mono-num" style="color:var(--accent-gold);">${getMarketingFeePct()}% (12%&ndash;15%)</strong></div>
          <div class="line"><span>Scouting &amp; Combine Prep</span><strong class="font-mono-num">${fmtExact(scoutCost)}${hq.scoutDiscount > 0 ? ` (-${Math.round(hq.scoutDiscount * 100)}% HQ)` : ""}</strong></div>
          <div class="line"><span>Reputation</span><strong class="font-mono-num">${state.reputation}/100</strong></div>
          ${nextHq ? `
            <button type="button" class="btn-action primary" style="width:100%;margin-top:8px;" ${state.capital < hq.nextUpgradeCost ? "disabled" : ""} onclick="upgradeOffice()">
              Upgrade to ${nextHq.name} (${fmtExact(hq.nextUpgradeCost)})
            </button>
            <small style="display:block;margin-top:6px;font-size:11px;color:var(--text-secondary);line-height:1.4;">
              Unlocks ${nextHq.maxClients} roster slots, ${nextHq.maxContractFee}% max DPF fee, ${Math.round(nextHq.scoutDiscount * 100)}% cheaper scouting, and ${fmtExact(nextHq.monthlyOverhead)}/mo lease.
            </small>
          ` : `
            <div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(201,169,98,0.1);border:1px solid rgba(201,169,98,0.28);font-size:11.5px;color:var(--accent-gold);text-align:center;">
              Max HQ Tier Reached &middot; Powerhouse Agency (${hq.maxClients} Slots &middot; ${hq.maxContractFee}% Fee Cap)
            </div>
          `}
        </div>

        <div class="card">
          <div class="eyebrow">MONTHLY BURN &amp; CASHFLOW BREAKDOWN</div>
          <div class="line"><span>Office Lease (${hq.name})</span><strong class="font-mono-num" style="color:var(--status-bad);">-${fmtExact(state.baseOverhead)}/mo</strong></div>
          <div class="line"><span>Staff Payroll (${state.staff.length})</span><strong class="font-mono-num" style="color:${staffPayroll > 0 ? "var(--status-bad)" : "var(--text-secondary)"};">${staffPayroll > 0 ? "-" : ""}${fmtExact(staffPayroll)}/mo</strong></div>
          <div class="line"><span>Total Monthly Burn</span><strong class="font-mono-num" style="color:var(--status-bad);">-${fmtExact(overhead)}/mo</strong></div>
          <div class="line"><span>College Stipends / Retention</span><strong class="font-mono-num">$500&ndash;$1,000 / $1,500</strong></div>
          <div class="line"><span>Queued Season Installments</span><strong class="font-mono-num" style="color:var(--status-good);">+${fmtExact(queuedInstallments)}</strong></div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <div class="eyebrow">AGENCY LEGACY &amp; MILESTONES</div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn-action sm" onclick="openRivalsDrawer()">Rivals</button>
              <button type="button" class="btn-action sm" onclick="openAwardsDrawer()">Awards &amp; HOF</button>
            </div>
          </div>
          <div class="line"><span>Total Contract Volume</span><strong class="font-mono-num" style="color:var(--accent-gold);">${fmtMoney((state.careerStats && state.careerStats.contractVolume) || 0)}</strong></div>
          <div class="line"><span>Deals Executed</span><strong class="font-mono-num">${(state.careerStats && state.careerStats.dealsClosed) || 0}</strong></div>
          <div class="line"><span>DPF Draft Picks</span><strong class="font-mono-num">${(state.careerStats && state.careerStats.draftPicks) || 0}</strong></div>
          <div class="line"><span>Dominion Crown Rings</span><strong class="font-mono-num">${(state.careerStats && state.careerStats.crownWins) || 0}</strong></div>
        </div>

        <div class="card">
          <div class="eyebrow" style="margin-bottom:6px;">FRANCHISE MINORITY STAKES (ENDGAME EQUITY)</div>
          <p style="margin:0 0 8px;font-size:12px;color:var(--text-secondary);">Acquire equity stakes in DPF franchises for weekly in-season dividends and prestige.</p>
          ${(state.ownedStakes || []).length ? (state.ownedStakes || []).map(st => `
            <div class="line">
              <span>${escapeHtml(st.name)} (${st.pct}% Stake)</span>
              <strong class="font-mono-num" style="color:var(--status-good);">+${fmtExact(st.weeklyDiv)}/wk</strong>
            </div>
          `).join("") : ""}
          ${getFranchiseStakeOffers().map(op => {
            const already = (state.ownedStakes || []).some(s => s.code === op.code);
            const tm = getDpfTeams().find(t => t.code === op.code);
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06);">
                <div>
                  <strong style="font-size:13px;">${escapeHtml(tm ? tm.name : op.code)} (${op.pct}% Stake)</strong>
                  <small style="display:block;color:var(--text-secondary);">Cost: ${fmtExact(op.cost)} &middot; +${fmtExact(op.div)}/wk</small>
                </div>
                <button type="button" class="btn-action sm ${already ? "" : "primary"}" ${already || state.capital < op.cost ? "disabled" : ""} onclick="buyFranchiseStake('${op.code}', ${op.pct}, ${op.cost}, ${op.div})">
                  ${already ? "Owned" : "Acquire"}
                </button>
              </div>
            `;
          }).join("")}
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <div>
              <div class="eyebrow">FRONT OFFICE STAFF</div>
              <h3 style="margin:2px 0 0;">Specialists (${state.staff.length}/${STAFF_ROLES.length})</h3>
            </div>
            <button type="button" class="btn-action sm" onclick="toggleAutoCheckIn()">
              Auto Check-In: ${state.autoCheckIn ? "ON" : "OFF"}
            </button>
          </div>
          ${STAFF_ROLES.map(role => {
            const hired = state.staff.includes(role.key);
            return `
              <div style="padding:9px 0;border-top:1px solid var(--line-subtle);display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div style="min-width:0;">
                  <strong style="font-size:13.5px;display:block;">${role.title}</strong>
                  <span style="font-size:11.5px;color:var(--text-secondary);display:block;">${role.desc}</span>
                  <span class="font-mono-num" style="font-size:11px;color:var(--accent-gold);">${fmtExact(role.salary)}/mo</span>
                </div>
                <button type="button" class="btn-action sm ${hired ? "" : "primary"}" onclick="toggleHireStaff('${role.key}')">
                  ${hired ? "Release" : "Hire"}
                </button>
              </div>
            `;
          }).join("")}
        </div>

        <div class="card">
          <div class="eyebrow" style="margin-bottom:4px;">LEDGER &amp; CASH FLOW</div>
          ${state.transactions.slice(0, 10).map(tx => `
            <div class="line">
              <div>
                <strong style="display:block;font-size:12.5px;">${escapeHtml(tx.label)}</strong>
                <span style="font-size:11px;">${escapeHtml(tx.date)}</span>
              </div>
              <strong class="font-mono-num" style="color:${tx.amount >= 0 ? "var(--status-good)" : "var(--status-bad)"};">
                ${tx.amount >= 0 ? "+" : ""}${fmtExact(tx.amount)}
              </strong>
            </div>
          `).join("")}
        </div>
      `;
    }

    /* ==========================================================================
       ACTIONS & INTERACTIVE DRAWERS
       ========================================================================== */
    function openDrawer(html) {
      const sheet = document.getElementById("drawer-content");
      sheet.classList.remove("dpf-guide-open");
      sheet.innerHTML = html;
      sheet.scrollTop = 0;
      document.getElementById("drawer-mask").classList.add("open");
    }

    function closeDrawer() {
      document.getElementById("drawer-mask").classList.remove("open");
      document.getElementById("drawer-content").classList.remove("dpf-guide-open");
    }

    document.getElementById("drawer-mask").addEventListener("click", (e) => {
      if (e.target.id === "drawer-mask") closeDrawer();
    });
    if (typeof document.addEventListener === "function") {
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && document.getElementById("drawer-mask")?.classList.contains("open")) {
          closeDrawer();
        }
      });
    }

    // Recruitment is a representation agreement, not a randomized pitch.
    function recruitmentTerms(p) {
      const pro = p.pipelineType === "Draft Class" || p.pipelineType === "Pro FA" || p.stage === "Draft prospect" || p.stage === "Pro";
      const cap = pro ? getProContractFeePct() : getMarketingFeePct();
      const step = pro ? 0.25 : 0.5;
      const min = pro ? 0.5 : 5;
      const max = Math.floor(cap / step) * step;
      const words = String((p.motivation || "") + " " + (p.priority || "")).toLowerCase();
      const money = /nil|earning|money|market|financial|endorsement/.test(words);
      const prep = /draft|develop|combine|pro path/.test(words);
      const competition = /strong|rival/.test(String(p.competition || "").toLowerCase());
      const askFee = Math.max(min, Math.round((max - (pro ? (competition ? 0.5 : 0.25) : (money ? 2 : 1))) / step) * step);
      const askCash = p.stage === "Pro" ? (competition ? 5000 : 0) : (competition ? 10000 : prep ? 5000 : 2500);
      const priority = p.stage === "Pro" ? "I want the right professional contract, not just any offer." : p.pipelineType === "Draft Class" ? "I need to be ready for the DPF draft." : money && prep ? "I want NIL earnings without sacrificing my draft outlook." : money ? "I want better NIL opportunities." : "I need support to develop and earn my next opportunity.";
      return {pro, cap:max, step, min, askFee, askCash, priority, competition, money, prep};
    }
    function recruitmentBlock(p) {
      if (!p || p.signed) return "Already represented by your agency.";
      if (state.prospects.filter(x => x.signed).length >= state.rosterCap) return "Roster full — upgrade HQ.";
      const rep = getProspectMinReputation(p);
      if (state.reputation < rep) return "Requires " + rep + " agency reputation.";
      const left = Number(p.pitchCooldownUntil || 0) - getCurrentDayNumber();
      if (left > 0) return "Negotiations closed for " + left + " more days.";
      return "";
    }
    // Lower commission and funded services can substitute for one another; preferences
    // set the exchange rate. Reputation reduces the concession required.
    function recruitmentValue(p, t, fee, cash) {
      const feeValue = t.pro ? 4500 : (t.money ? 3500 : 2000);
      const repCredit = Math.min(2000, Math.max(0, (Number(state.reputation) - 14) * 35));
      const facilityCredit = Math.max(0, (Number(state.facilityTier) - 1) * 500);
      return (cash - t.askCash) + ((t.askFee - fee) / t.step) * feeValue + repCredit + facilityCredit;
    }
    function validRecruitmentOffer(t, fee, cash) {
      return Number.isFinite(fee) && fee >= t.min && fee <= t.cap && Math.abs(fee / t.step - Math.round(fee / t.step)) < 1e-8 &&
        [0,2500,5000,10000,15000,20000].includes(cash);
    }
    let recruitDraft = null;
    function openProspectDrawer(id) {
      const raw = state.prospects.find(x => x.id === id);
      if (!raw) return;
      if (raw.signed) { openClientDrawer(id); return; }
      const p = ensureProspectPipelineFields(raw, state.prospects.indexOf(raw));
      const t = recruitmentTerms(p);
      if (!recruitDraft || recruitDraft.id !== id || !validRecruitmentOffer(t,recruitDraft.fee,recruitDraft.cash)) {
        recruitDraft = {id, fee:t.cap, cash:0};
      }
      const est = getEstGradeRange(p);
      const block = recruitmentBlock(p);
      const pending = p.recruitCounter;
      const counter = pending && validRecruitmentOffer(t, pending.fee, pending.cash) ? pending : null;
      const safeId = /^[\w-]+$/.test(String(p.id)) ? String(p.id) : "";
      if (!safeId) { showNotice("Invalid athlete record."); return; }
      const feeName = t.pro ? "DPF contract commission" : "NIL / endorsement commission";
      const cash = recruitDraft.cash;
      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">REPRESENTATION AGREEMENT</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <div class="prospect-row">
          ${silhouetteSvg(p.pos, 44, p.name)}
          <div class="prospect-meta">
            <strong style="font-size:20px;">${escapeHtml(p.name)}</strong>
            <small style="display:flex;align-items:center;gap:5px;">${collegeLogo(collegeForName(p.team),20)}${escapeHtml(p.pos)} · ${escapeHtml(p.stage)} · Age ${Number(p.age)||0} · ${escapeHtml(p.team)}</small>
            <small style="color:var(--accent-gold);">${escapeHtml(p.competition || "Available")}</small>
          </div>
          <div class="prospect-grade"><strong class="font-mono-num">${p.scouted ? p.grade : est.min+"–"+est.max}</strong><small>${p.scouted ? "OVR" : "EST OVR"}</small></div>
        </div>
        <div class="card" style="border-left:3px solid var(--accent-gold);padding:12px;">
          <div class="eyebrow">ATHLETE'S TERMS</div>
          <p style="font-size:14px;line-height:1.5;margin:7px 0 0;">“${t.priority} I'm looking for ${t.askFee}% commission${t.askCash ? " and "+fmtExact(t.askCash)+" in agency-funded training and preparation" : " with no upfront investment required"}.”</p>
        </div>
        ${block ? `<div class="card" style="color:var(--status-warn);">${escapeHtml(block)}</div>` : `
          ${counter ? `<div class="card" style="background:#14161A;border:1px solid #D4AF37;"><div class="eyebrow" style="color:#D4AF37;">${counter.rivalName ? `RIVAL BIDDING WAR &middot; ${escapeHtml(counter.rivalName)}` : "COUNTEROFFER &middot; FINAL ROUND"}</div><p style="margin:6px 0;">${counter.rivalName ? `“${escapeHtml(counter.rivalName)} just pitched me ${counter.fee}% commission and ${fmtExact(counter.cash)} in preparation. Match their terms and I'll sign with ${escapeHtml(state.agencyName)}.”` : `“I can meet you at ${counter.fee}% commission and ${fmtExact(counter.cash)} in preparation. That's my counter.”`}</p><button class="btn-action primary" style="width:100%;" ${state.capital < counter.cash ? "disabled" : ""} onclick="acceptRecruitmentCounter('${safeId}')">${counter.rivalName ? `Match ${escapeHtml(counter.rivalName)} · ${fmtExact(counter.cash)}` : `Accept counter · ${fmtExact(counter.cash)}`}</button></div>` : ""}
          <div class="card" style="padding:12px;">
            <div class="eyebrow">${counter ? "YOUR FINAL OFFER" : "YOUR OFFER"}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin:10px 0 4px;"><strong style="font-size:13px;">${feeName}</strong><strong class="font-mono-num" style="font-size:22px;color:var(--accent-gold);">${recruitDraft.fee}%</strong></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <button type="button" class="btn-action" ${recruitDraft.fee <= t.min ? "disabled" : ""} onclick="stepRecruitmentFee('${safeId}',-1)">− ${t.step}%</button>
              <button type="button" class="btn-action" ${recruitDraft.fee >= t.cap ? "disabled" : ""} onclick="stepRecruitmentFee('${safeId}',1)">+ ${t.step}%</button>
            </div>
            <strong style="display:block;font-size:13px;margin:14px 0 7px;">Agency-funded preparation</strong><small style="display:block;color:var(--text-secondary);margin-bottom:7px;">Paid only on signing. $10,000+ funds intensive training (+1 OVR if below potential).</small>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              ${[0,2500,5000,10000,15000,20000].map(v=>`<button class="btn-action sm ${cash===v?"primary":""}" ${v>state.capital?"disabled":""} onclick="setRecruitmentCash('${safeId}',${v})">${v===0?"None":fmtExact(v)}</button>`).join("")}
            </div>
            <div class="line" style="margin-top:10px;"><span>Cash on signing</span><strong>${fmtExact(cash)}</strong></div>
            <div class="line"><span>Agency balance after signing</span><strong>${fmtExact(state.capital-cash)}</strong></div>
            <button class="btn-action primary" style="width:100%;margin-top:10px;" ${cash>state.capital?"disabled":""} onclick="submitRecruitmentOffer('${safeId}')">${counter?"Submit final offer":"Present offer"}</button>
            <button class="btn-action" style="width:100%;margin-top:6px;" onclick="walkRecruitment('${safeId}')">Walk away</button>
          </div>`}
        <details style="background:var(--bg-surface);border:1px solid var(--line-subtle);border-radius:8px;padding:10px 12px;">
          <summary style="font-weight:700;color:var(--accent-gold);cursor:pointer;">Scouting report · ${p.scouted ? "Verified" : "Preliminary"}</summary>
          ${renderScoutingOutlook(p)}
          ${p.scouted ? `<div class="line"><span>Production</span><strong>${escapeHtml(p.stats || "Unavailable")}</strong></div><div class="line"><span>Trait</span><strong>${escapeHtml(p.trait || "Unknown")}</strong></div>` : `<button class="btn-action" style="width:100%;margin-top:8px;" ${state.capital<getScoutCost()?"disabled":""} onclick="scoutProspect('${safeId}')">Verify scouting · ${fmtExact(getScoutCost())}</button>`}
        </details>
      `);
    }
    function stepRecruitmentFee(id, direction) {
      if (!recruitDraft || recruitDraft.id !== id || ![-1,1].includes(direction)) return;
      const p = state.prospects.find(x=>x.id===id); if (!p || recruitmentBlock(p)) return;
      const t = recruitmentTerms(ensureProspectPipelineFields(p,state.prospects.indexOf(p)));
      recruitDraft.fee = Math.max(t.min, Math.min(t.cap, +(recruitDraft.fee+direction*t.step).toFixed(2)));
      openProspectDrawer(id);
    }
    function setRecruitmentCash(id,cash) {
      if (!recruitDraft || recruitDraft.id!==id || ![0,2500,5000,10000,15000,20000].includes(cash) || cash>state.capital) return;
      recruitDraft.cash=cash; openProspectDrawer(id);
    }
    function finishRecruitment(p,t,fee,cash) {
      if (recruitmentBlock(p) || !validRecruitmentOffer(t,fee,cash) || cash>state.capital) return;
      p.signed=true; p.agentFee=fee; p.trust=Math.min(90, 76 + Math.floor(cash/2500));
      delete p.negotiatedProFee; delete p.negotiatedMarketingFee;
      if (t.pro) p.negotiatedProFee=fee; else p.negotiatedMarketingFee=fee;
      p.recruitmentInvestment=cash; p.pitchCooldownUntil=0; delete p.recruitCounter;
      if (cash) {
        state.capital-=cash;
        state.transactions.unshift({date:getDateString(),label:"Funded athlete preparation: "+p.name,amount:-cash});
        if (cash>=10000 && Number(p.grade)<Number(p.potential)) p.grade=Math.min(99,Number(p.grade)+1);
      }
      adjustAgencyReputation(4);
      state.inbox.unshift({id:"msg-sign-"+p.id+"-"+getCurrentDayNumber(),unread:true,from:p.name,date:getDateString(),title:p.name+" signed representation agreement",body:fee+"% "+(t.pro?"DPF contract":"NIL and endorsement")+" commission. "+fmtExact(cash)+" in preparation funded on signing."});
      recruitDraft=null; closeDrawer(); saveState(); renderAll(); showNotice(p.name+" joined "+state.agencyName+" at "+fee+"% commission.");
    }
    function endRecruitment(p, message) {
      delete p.recruitCounter; p.pitchCooldownUntil=getCurrentDayNumber()+7; recruitDraft=null;
      closeDrawer(); saveState(); renderAll(); showNotice(message);
    }
    function submitRecruitmentOffer(id) {
      const p=state.prospects.find(x=>x.id===id);
      if (!p || recruitmentBlock(p) || !recruitDraft || recruitDraft.id!==id) return;
      const t=recruitmentTerms(ensureProspectPipelineFields(p,state.prospects.indexOf(p)));
      const {fee,cash}=recruitDraft;
      if (!validRecruitmentOffer(t,fee,cash) || cash>state.capital) { showNotice("Offer exceeds your available budget."); return; }
      const value=recruitmentValue(p,t,fee,cash);
      if (value>=0) { finishRecruitment(p,t,fee,cash); return; }
      if ((p.recruitCounter && validRecruitmentOffer(t,p.recruitCounter.fee,p.recruitCounter.cash)) || value < -30000) { endRecruitment(p,p.name+" declined your terms. No money spent."); return; }
      // Choose the closest acceptable counter, preserving the player's commission if possible.
      const options=[];
      for(let f=t.min;f<=t.cap;f=+(f+t.step).toFixed(2)) for(const c of [0,2500,5000,10000,15000,20000]) {
        if (recruitmentValue(p,t,f,c)>=0 && f<=fee && c>=cash) options.push({fee:f,cash:c, distance:(fee-f)/t.step*3000+(c-cash)});
      }
      options.sort((a,b)=>a.distance-b.distance || b.fee-a.fee);
      const chosen=options[0] || {fee:t.askFee,cash:t.askCash};
      const rivals = state.rivalAgencies || [];
      const rivalName = (Number(p.grade) >= 88 && rivals.length) ? rivals[Math.floor(Math.random() * rivals.length)].name : "";
      p.recruitCounter={fee:chosen.fee,cash:chosen.cash, ...(rivalName ? { rivalName } : {})}; saveState(); openProspectDrawer(id);
    }
    function acceptRecruitmentCounter(id) {
      const p=state.prospects.find(x=>x.id===id); if (!p || recruitmentBlock(p) || !p.recruitCounter) return;
      const t=recruitmentTerms(ensureProspectPipelineFields(p,state.prospects.indexOf(p)));
      const {fee,cash}=p.recruitCounter;
      if (recruitmentValue(p,t,fee,cash)<0) { showNotice("Terms changed; present a revised offer."); return; }
      finishRecruitment(p,t,fee,cash);
    }
    function walkRecruitment(id) {
      const p=state.prospects.find(x=>x.id===id); if (!p || recruitmentBlock(p)) return;
      endRecruitment(p,"You walked away from "+p.name+". No money spent.");
    }

    function scoutProspect(id) {
      const p = state.prospects.find(x => x.id === id);
      const scoutCost = getScoutCost();
      if (!p || p.scouted || state.capital < scoutCost) return;
      state.capital -= scoutCost;
      p.scouted = true;
      p.combineStatus = "Combine Verified";
      if (!p.trait) {
        p.trait = PROSPECT_TRAITS[p.grade % PROSPECT_TRAITS.length];
      }
      state.transactions.unshift({ date: getDateString(), label: `Private scouting: ${p.name}`, amount: -scoutCost });
      saveState();
      renderAll();
      openProspectDrawer(id);
      showNotice(`Verified ${p.name}: ${p.grade} OVR / ${p.potential} POT · Trait: ${p.trait}.`);
    }

    function runProDayCombine(id) {
      const p = state.prospects.find(x => x.id === id);
      if (!p) return;
      const prepCost = Math.round(getScoutCost() * 1.5);
      if (state.capital < prepCost) {
        showNotice(`Need ${fmtExact(prepCost)} for Pro Day & Combine prep.`);
        return;
      }

      state.capital -= prepCost;
      p.scouted = true;
      p.combineStatus = "Pro Day Verified";
      if (!p.trait) {
        p.trait = PROSPECT_TRAITS[(p.grade + state.monthIdx) % PROSPECT_TRAITS.length];
      }

      const roll = Math.random();
      let outcomeNote = "";
      if (roll < 0.65) {
        p.grade = Math.min(99, p.grade + 1);
        p.potential = Math.max(p.potential, p.grade);
        if (p.projRound === "Rd 3") p.projRound = "Rd 2";
        else if (p.projRound === "Rd 2" && p.grade >= 88) p.projRound = "Rd 1";
        if (p.signed) p.trust = Math.min(100, p.trust + 6);
        outcomeNote = `${p.name} aced positional drills (+1 OVR, outlook: ${p.projRound}).`;
      } else if (roll < 0.90) {
        if (p.signed) p.trust = Math.min(100, p.trust + 3);
        outcomeNote = `${p.name} posted solid testing numbers (Trait verified: ${p.trait}).`;
      } else {
        p.combineStatus = "Minor Tweaked Pull";
        if (p.signed) p.trust = Math.max(0, p.trust - 3);
        outcomeNote = `${p.name} felt tightness in the 40-yd dash — teams will want medical checks.`;
      }

      state.transactions.unshift({
        date: getDateString(),
        label: `Pro Day & Combine prep: ${p.name}`,
        amount: -prepCost
      });
      checkTrustDepartures();
      saveState();
      renderAll();
      if (p.signed) {
        openClientDrawer(id);
      } else {
        openProspectDrawer(id);
      }
      showNotice(outcomeNote);
    }

    function openTransferPitchDrawer(id) {
      const raw = state.prospects.find(x => x.id === id);
      if (!raw || !raw.signed || raw.pipelineType !== "Transfer Portal" || raw.stage === "Pro") return;
      const p = ensureProspectPipelineFields(raw);
      const feePct = getMarketingFeePct(p);
      const today = getCurrentDayNumber();
      const cdLeft = p.pitchCooldownUntil && p.pitchCooldownUntil > today ? p.pitchCooldownUntil - today : 0;

      const topColleges = [...COLLEGES]
        .sort((a, b) => (b.nilPool + b.prestige * 0.25) - (a.nilPool + a.prestige * 0.25));

      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">TRANSFER PORTAL PITCH</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <div>
          <h2 style="margin:0;font-family:'Oswald',sans-serif;">${escapeHtml(p.name)} (${p.pos} &middot; ${p.grade} OVR)</h2>
          <small style="color:var(--text-secondary);">
            Priority: <strong style="color:var(--accent-gold);">${escapeHtml(p.portalPriority)}</strong> &middot; ${escapeHtml(p.eligibility)} &middot; Fee: ${feePct}%
          </small>
          ${renderClientPrioritiesHtml(p)}
        </div>
        <div class="tile-list">
          ${topColleges.map(col => {
            const estNil = Math.round(col.nilPool * 18000 * (p.grade / 85) / 5000) * 5000;
            const estFee = Math.round(estNil * (feePct / 100));
            const priMatch =
              (p.portalPriority === "NIL / Rev-Share" && col.nilPool >= 15.5) ||
              (p.portalPriority === "Contender Exposure" && col.prestige >= 92) ||
              (p.portalPriority === "Starting Snaps" && col.dev >= 90);
            const odds = Math.min(94, Math.max(25,
              52 + (priMatch ? 12 : 0) + Math.round(state.reputation * 0.3) +
              (state.origin === "marketing" ? 8 : 0)
            ));

            return `
              <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:8px;">${collegeLogo(col,36)}<span class="pill">${escapeHtml(col.conf)} &middot; $${col.nilPool.toFixed(1)}M NIL</span></div>
                  <strong style="display:block;font-size:14.5px;margin-top:3px;">${escapeHtml(col.name)}</strong>
                  <small style="display:block;color:var(--text-secondary);">Est. Package: ${fmtMoney(estNil)} &middot; Fee: <span style="color:var(--status-good);">+${fmtExact(estFee)}</span></small>
                </div>
                <button type="button" class="btn-action sm primary" ${cdLeft > 0 || p.nilSignedYear === state.year ? "disabled" : ""} onclick="submitTransferPortalPitch('${p.id}', '${col.id}', ${estNil}, ${estFee}, ${odds})">
                  ${p.nilSignedYear === state.year ? "NIL signed" : cdLeft > 0 ? `${cdLeft}d CD` : "Propose transfer"}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      `);
    }

    function submitTransferPortalPitch(prospectId, collegeId, estNil, fee, odds) {
      const p = state.prospects.find(x => x.id === prospectId);
      const col = COLLEGES.find(x => x.id === collegeId);
      if (!p || !p.signed || !col || p.pipelineType !== "Transfer Portal" || p.stage === "Pro" || p.nilSignedYear === state.year) return;
      estNil = Math.round(col.nilPool * 18000 * (p.grade / 85) / 5000) * 5000;
      fee = Math.round(estNil * getMarketingFeePct(p) / 100);
      const priMatch = (p.portalPriority === "NIL / Rev-Share" && col.nilPool >= 15.5) || (p.portalPriority === "Contender Exposure" && col.prestige >= 92) || (p.portalPriority === "Starting Snaps" && col.dev >= 90);
      odds = Math.min(94, Math.max(25,52+(priMatch?12:0)+Math.round(state.reputation*0.3)+(state.origin==="marketing"?8:0)));

      const today = getCurrentDayNumber();
      if (p.pitchCooldownUntil && p.pitchCooldownUntil > today) {
        showNotice(`${p.name} is in a ${p.pitchCooldownUntil - today}-day cooldown.`);
        return;
      }

      const signedCount = state.prospects.filter(x => x.signed).length;
      if (Math.random() * 100 <= odds) {
        p.team = col.name;
        p.stage = "College";
        p.salary = estNil;
        p.guaranteed = estNil;
        p.contractYears = 1;
        p.nilSignedYear = state.year;
        p.pitchCooldownUntil = 0;

        if (p.signed) {
          p.agentFee = getMarketingFeePct(p);
          p.trust = Math.min(100, Math.max(76, p.trust + 10));
          state.capital += fee;
          adjustAgencyReputation(4);
          state.careerStats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
          state.careerStats.dealsClosed += 1;
          state.careerStats.contractVolume += estNil;
          state.transactions.unshift({
            date: getDateString(),
            label: `Transfer portal NIL: ${p.name} → ${col.name}`,
            amount: fee
          });
          state.inbox.unshift({
            id: `msg-portal-${p.id}-${state.year}-${state.monthIdx}-${state.day}`,
            unread: true,
            from: col.name,
            date: getDateString(),
            title: `Portal Commitment: ${p.name} Transfers to ${col.name}`,
            body: `${p.name} committed to ${col.name} (${fmtMoney(estNil)} NIL package). Your ${p.agentFee}% fee (+${fmtExact(fee)}) has been deposited.`
          });
          closeDrawer();
          saveState();
          renderAll();
          showNotice(`${p.name} transferred to ${col.name} (+${fmtExact(fee)} agency fee)!`);
        } else {
          closeDrawer();
          saveState();
          renderAll();
          showNotice(`${p.name} transferred to ${col.name}, but your roster is full—upgrade HQ to sign them.`);
        }
      } else {
        p.pitchCooldownUntil = today + 14;
        closeDrawer();
        saveState();
        renderAll();
        showNotice(`${p.name} passed on the ${col.name} transfer pitch (14-day cooldown).`);
      }
    }

    // Unified athlete hub: one location for football outlook, client intelligence, and history.
    function openAthleteHub(id, tab = 'career') {
      const c = state.prospects.find(x => String(x.id) === String(id) && x.signed);
      if (!c) { showNotice('Sign this athlete before opening their profile.'); return; }
      const safeId = JSON.stringify(String(c.id));
      const tabs = [['career','Career'],['dossier','Dossier'],['history','History']];
      const nav = `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin:12px 0">${tabs.map(([k,label]) => `<button class="btn-action sm ${tab===k?'primary':''}" onclick='openAthleteHub(${safeId},"${k}")'>${label}</button>`).join('')}</div>`;
      const latest = Array.isArray(c.gameLog) ? c.gameLog[0] : null;
      const projection = c.stage === 'Pro' || c.stage === 'Drafted' ? escapeHtml(c.stage) : `Projected round ${getProjectedDraftSlot(c,0).projRound}`;
      const timing = spotlightTiming(c);
      const story = c.agentCareerStory || {};
      const rookiePanel = c.rookieDraftYear != null ? `<div class="card"><div class="eyebrow">PROFESSIONAL CHAPTER · DRAFT CLASS Y${escapeHtml(String(c.rookieDraftYear))}</div><div class="line"><span>Draft selection</span><strong>Round ${escapeHtml(String(c.rookieDraftRound || '?'))} · #${escapeHtml(String(c.rookieDraftPick || '?'))}</strong></div><div class="line"><span>Drafted by</span><strong>${escapeHtml(c.rookieTeam || c.team || 'Unknown')}</strong></div><div class="line"><span>Rookie outlook</span><strong>${escapeHtml(c.rookieStatus || 'Awaiting debut')}</strong></div><div class="line"><span>Season assessment</span><strong>${escapeHtml(c.rookieSeasonGrade || 'Not evaluated')}</strong></div><div class="line"><span>Games / strong / difficult</span><strong>${Number(c.rookieGamesPlayed)||0} / ${Number(c.rookieStrongGames)||0} / ${Number(c.rookieStruggles)||0}</strong></div><p style="font-size:12px;color:var(--text-secondary);margin-top:8px">Playing opportunities depend on ability and performance. Rookie contracts remain fixed; this chapter continues after draft night.</p></div>` : '';
      const professionalPanel = c.stage === 'Pro' ? `<div class="card"><div class="eyebrow">PROFESSIONAL CAREER</div>${c.campReport?.year===state.year?`<div class="line"><span>Camp outcome · cut risk adjustment</span><strong>${c.campReport.risk>0?"+":""}${Number(c.campReport.risk)||0} pts</strong></div>`:""}<div class="line"><span>Current role</span><strong>${escapeHtml(c.proCareerRole || c.rookieStatus || 'Competing for snaps')}</strong></div><div class="line"><span>Completed seasons</span><strong>${Number(c.proCareerSeasons) || 0}</strong></div>${c.proSeasonArc ? `<div class="line"><span>Last season · Year ${Number(c.proSeasonArcYear)||"—"}</span><strong>${escapeHtml(c.proSeasonArc)}</strong></div><p style="font-size:12px;color:var(--text-secondary)">${escapeHtml(c.proSeasonArcDetail||"")}</p>` : ""}<div class="line"><span>Career outlook</span><strong>${c.proCareerRetirementWatch ? 'Retirement under consideration' : 'Active'}</strong></div><p style="font-size:12px;color:var(--text-secondary)">Roles update from recorded season results at the annual rollover. Star status is not guaranteed.</p></div>` : '';
      const isFeatured = getRisingStars().some(x=>String(x.id)===String(c.id));
      let body = '';
      if (tab === 'career') {
        body = `${rookiePanel}<div class="card"><div class="eyebrow">FOOTBALL OUTLOOK</div><div class="line"><span>Overall / potential</span><strong>${Math.round(Number(c.grade)||0)} / ${Math.round(Number(c.potential)||0)}</strong></div><div class="line"><span>Career stage</span><strong>${escapeHtml(c.stage||'College')}</strong></div><div class="line"><span>Draft outlook</span><strong>${projection}</strong></div><div class="line"><span>Latest game</span><strong>${latest?escapeHtml(String(latest.grade||'Recorded')):'No game yet'}</strong></div>${latest?`<p style="font-size:12px;margin:8px 0">${escapeHtml(String(latest.stats||'Performance recorded'))}</p>`:'<p style="font-size:12px;color:var(--text-secondary)">Football results appear after simulated games.</p>'}</div>${isFeatured?`<div class="card"><div class="eyebrow">RISING STAR JOURNEY</div><p style="font-size:12px">${escapeHtml(timing.title||'Career progression')}</p><button class="btn-action primary sm" onclick='openCareerSpotlight(${safeId})'>${timing.wait?'Review next milestone':'Make career decision'}</button></div>`:`<div class="card"><p style="font-size:12px">Not currently featured in Rising Stars. Football results still count.</p><button class="btn-action sm" onclick="openRisingStarPicker()">Manage Rising Stars</button></div>`}<button class="btn-action sm" onclick='openWeeklyLogDrawer(${safeId})'>Full game log (${(c.gameLog||[]).length})</button>`;
      } else if (tab === 'dossier') {
        body = `<div class="card"><div class="eyebrow">CLIENT DETAILS</div><div class="line"><span>Team</span><strong>${escapeHtml(c.team||'Unassigned')}</strong></div><div class="line"><span>Trust</span><strong>${Math.round(Number(c.trust)||0)}%</strong></div><div class="line"><span>Salary / NIL</span><strong>${c.salary>0?fmtExact(c.salary)+'/yr':'Unsigned'}</strong></div><div class="line"><span>Agent fee</span><strong>${getProContractFeePct(c)}% DPF / ${getMarketingFeePct(c)}% NIL</strong></div></div>${renderClientIdentity(c)}<button class="btn-action sm" onclick='openClientDrawer(${safeId})'>Contracts and client actions</button>`;
      } else {
        const entries = ['prep','strategy','setback'].map(k=>`<div class="line"><span>${k==='prep'?'Preparation':k==='strategy'?'Career direction':'Setback response'}</span><strong>${escapeHtml(story[k]?.label||'Not yet decided')}</strong></div>`).join('');
        const games = (c.gameLog||[]).slice(0,5).map(g=>`<div class="line"><span>Year ${escapeHtml(String(g.year||'?'))} · Week ${escapeHtml(String(g.week||'?'))}</span><strong>${escapeHtml(String(g.grade||'Played'))}</strong></div>`).join('');
        const relations = (c.relationshipHistory||[]).slice(-4).reverse().map(r=>`<p style="font-size:12px;margin:6px 0">${escapeHtml(String(r.choice||'Client conversation'))}</p>`).join('');
        const rookieHistory = (c.rookieStory || []).map(item => `<p style="font-size:12px;margin:6px 0">${escapeHtml(String(item))}</p>`).join('');
        const professionalHistory = (c.proCareerHistory || []).map(item => `<p style="font-size:12px;margin:6px 0">${escapeHtml(String(item))}</p>`).join('');
        body = `${professionalHistory ? `<div class="card"><div class="eyebrow">PRO CAREER TIMELINE</div>${professionalHistory}</div>` : ''}${rookieHistory ? `<div class="card"><div class="eyebrow">PROFESSIONAL MILESTONES</div>${rookieHistory}</div>` : ''}<div class="card"><div class="eyebrow">CAREER JOURNAL</div>${entries}</div><div class="card"><div class="eyebrow">RECENT GAMES</div>${games||'<p style="font-size:12px">No games recorded yet.</p>'}</div><div class="card"><div class="eyebrow">RELATIONSHIP HISTORY</div>${relations||'<p style="font-size:12px">No conversations recorded yet.</p>'}</div>`;
      }
      openDrawer(`<div class="eyebrow">ATHLETE PROFILE</div><h2>${escapeHtml(c.name)}</h2><p style="font-size:12px;color:var(--text-secondary)">${escapeHtml(c.pos||'Athlete')} · ${escapeHtml(c.stage||'College')}</p>${nav}${body}<button class="btn-action sm" style="margin-top:12px" onclick="closeDrawer()">Close profile</button>`);
    }

    let clientPerfViewMode = "recent";
    function setClientPerfView(id, mode) {
      clientPerfViewMode = mode === "full" ? "full" : "recent";
      openClientDrawer(id);
    }
    function renderClientPerformanceHtml(c) {
      const log = Array.isArray(c?.weeklyLog) ? c.weeklyLog : [];
      const perf = getSeasonPerfSummary(c);
      const rows = clientPerfViewMode === "full" ? log : log.slice(0, 3);
      const safeId = escapeHtml(String(c.id));
      const gradeColor = (g) => {
        if (g === "A+" || g === "A" || g === "A-") return "#D4AF37";
        if (g === "B+" || g === "B" || g === "B-") return "#E5E7EB";
        if (g === "—" || g === "F" || g === "D") return "var(--status-bad)";
        return "var(--text-secondary)";
      };
      return `
        <div class="card" style="background:#14161A;border:1px solid rgba(212,175,55,0.22);margin:8px 0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <div>
              <div class="eyebrow" style="color:#D4AF37;">PERFORMANCE · GAME LOG</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">
                Season Grade: <strong class="font-mono-num" style="color:#D4AF37;">${escapeHtml(perf.seasonGrade)}</strong>
                ${perf.gamesPlayed ? ` &middot; ${perf.gamesPlayed}G &middot; ${escapeHtml(perf.status)}` : ""}
              </div>
            </div>
            <div style="display:flex;gap:4px;">
              <button type="button" class="btn-action sm ${clientPerfViewMode === "recent" ? "primary" : ""}" onclick="setClientPerfView('${safeId}','recent')">Last 3</button>
              <button type="button" class="btn-action sm ${clientPerfViewMode === "full" ? "primary" : ""}" onclick="setClientPerfView('${safeId}','full')">Full Log</button>
            </div>
          </div>
          ${perf.latestStats ? `<div style="font-size:11.5px;color:#F2F4F8;background:#0A0B0D;border:1px solid rgba(255,255,255,0.06);border-radius:6px;padding:6px 8px;margin-bottom:8px;">Latest: ${escapeHtml(perf.latestStats)}</div>` : ""}
          ${rows.length ? `
            <div style="display:flex;flex-direction:column;gap:5px;">
              ${rows.map(r => `
                <div style="display:grid;grid-template-columns:46px 68px 1fr auto;align-items:center;gap:6px;padding:6px 8px;border-radius:6px;background:#0A0B0D;border:1px solid rgba(255,255,255,0.05);font-size:11.5px;">
                  <span class="font-mono-num" style="color:var(--text-secondary);">W${Number(r.week) || 1}</span>
                  <span style="color:#F2F4F8;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">vs ${escapeHtml(r.opponent || "OPP")}</span>
                  <span style="color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(r.stats || "—")}</span>
                  <span class="font-mono-num" style="font-weight:700;color:${gradeColor(r.grade)};white-space:nowrap;">${escapeHtml(r.grade || "—")} ${escapeHtml(r.trend || "—")}</span>
                </div>
              `).join("")}
            </div>
          ` : `<div style="font-size:12px;color:var(--text-secondary);padding:6px 0;">No games logged yet.</div>`}
        </div>
      `;
    }

    function openClientDrawer(id) {
      const c = state.prospects.find(x => x.id === id);
      if (!c) return;
      const signed = state.prospects.filter(x => x.signed);
      const curIdx = signed.findIndex(x => x.id === c.id);
      const prevId = signed.length > 1 && curIdx >= 0 ? signed[(curIdx - 1 + signed.length) % signed.length].id : null;
      const nextId = signed.length > 1 && curIdx >= 0 ? signed[(curIdx + 1) % signed.length].id : null;
      const suspWeeks = Number(c.suspendedWeeks) || 0;
      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="eyebrow">CLIENT DOSSIER${signed.length > 1 && curIdx >= 0 ? ` &middot; ${curIdx + 1}/${signed.length}` : ""}</span>
          <div style="display:flex;gap:4px;">
            ${prevId ? `<button type="button" class="btn-action sm" onclick="openClientDrawer('${prevId}')">&lsaquo; Prev</button>` : ""}
            ${nextId ? `<button type="button" class="btn-action sm" onclick="openClientDrawer('${nextId}')">Next &rsaquo;</button>` : ""}
            <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
          </div>
        </div>
        <div class="prospect-row">
          ${silhouetteSvg(c.pos, 40, c.name)}
          <div class="prospect-meta">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${escapeHtml(c.name)}</strong>
              ${suspWeeks > 0 ? `<span class="pill" style="background:rgba(248,113,113,0.14);color:var(--status-bad);">SUSPENDED (${suspWeeks}W)</span>` : ""}
              ${c.trust < 35 ? `<span class="pill" style="background:rgba(248,113,113,0.14);color:var(--status-bad);">LOW TRUST</span>` : ""}
            </div>
            <small>${escapeHtml(c.stage)} &middot; ${escapeHtml(c.team)}</small>
          </div>
          <div class="prospect-grade">
            <strong class="font-mono-num">${c.grade}</strong>
            <small>OVR</small>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:2px 0 4px;">
          ${c.stage !== "Draft prospect"
            ? `<button type="button" class="btn-action primary sm" onclick="openNegotiationDrawer('${c.id}')">Contract / NIL Desk</button>`
            : `<button type="button" class="btn-action primary sm" onclick="openAthleteHub('${c.id}')">Career &amp; Draft Hub</button>`}
          <button type="button" class="btn-action sm" onclick="openClientConversation('${c.id}')">${c.careerPlan ? "Career Plan" : "Set Career Plan"}</button>
        </div>
        ${renderClientPerformanceHtml(c)}
        <div class="card">
          <div class="line"><span>Annual Salary / NIL</span><strong class="font-mono-num">${c.salary > 0 ? fmtExact(c.salary) + "/yr" : "Unsigned"}</strong></div>
          <div class="line"><span>Guaranteed Total</span><strong class="font-mono-num">${fmtExact(c.guaranteed)}</strong></div>
          <div class="line"><span>Contract Length</span><strong>${c.contractYears} yr(s)</strong></div>
          <div class="line"><span>Agent Fee</span><strong class="font-mono-num">${getProContractFeePct(c)}% DPF / ${getMarketingFeePct(c)}% NIL</strong></div>
          <div class="line"><span>Scouting Trait</span><strong>${c.trait || "Clutch Performer"}</strong></div>
          <div class="line"><span>Client Trust</span><strong class="font-mono-num" style="color:${c.trust < 35 ? "var(--status-bad)" : "var(--accent-gold)"};">${c.trust}%</strong></div>
          <div class="line"><span>Active Brands</span><strong>${c.sponsors.length ? c.sponsors.join(", ") : "None"}</strong></div>
        </div>
        <button type="button" class="btn-action primary" style="width:100%;margin:8px 0" onclick="openAthleteHub('${c.id}')">Open Career · Dossier · History</button>
        ${renderClientIdentity(c)}
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${c.pipelineType === "Transfer Portal" && c.stage !== "Pro" ? `<button class="btn-action" onclick="openTransferPitchDrawer('${c.id}')">Explore transfer destinations</button>` : ""}
          ${c.stage !== "Draft prospect" ? `
            <button type="button" class="btn-action primary" onclick="openNegotiationDrawer('${c.id}')">Open Contract / NIL Desk</button>
            ${(c.stage === "Pro" && c.team && c.team !== "Unrestricted FA" && (c.contractYears || 0) <= 1) ? `
              <button type="button" class="btn-action" ${!canExtendClientContract(c) ? "disabled" : ""} onclick="extendClientContract('${c.id}')">
                ${!canExtendClientContract(c) ? "Extension unavailable" : `Negotiate Expiring Contract (+${getProContractFeePct(c)}% Fee)`}
              </button>
            ` : ""}
          ` : `
            <div class="card" style="font-size:12px;color:var(--text-secondary);">Draft-eligible prospect: automatic rookie scale contract triggers on Apr 24 DPF Draft Night.</div>
          `}
          ${(c.pipelineType === "Draft Class" || c.stage === "Draft prospect") && c.combineStatus !== "Pro Day Verified" && c.combineStatus !== "Minor Tweaked Pull" ? `
            <button type="button" class="btn-action ${c.stage === "Draft prospect" ? "primary" : ""}" ${state.capital < Math.round(getScoutCost() * 1.5) ? "disabled" : ""} onclick="runProDayCombine('${c.id}')">
              Run Pro Day &amp; Combine Prep (${fmtExact(Math.round(getScoutCost() * 1.5))})
            </button>
          ` : ""}
          ${(() => {
            const todaySp = getCurrentDayNumber();
            const bestSp = [...SPONSORS]
              .sort((a, b) => b.payout - a.payout)
              .find(sp => {
                if (c.grade < sp.minGrade) return false;
                if ((c.sponsors || []).includes(sp.name)) return false;
                const conflict = (c.sponsors || []).map(n => SPONSORS.find(s => s.name === n)).some(s => s && s.exclusivity === sp.exclusivity);
                if (conflict) return false;
                const cdUntil = (c.sponsorCooldowns && c.sponsorCooldowns[sp.id]) || 0;
                return cdUntil <= todaySp;
              });
            if (!bestSp) return "";
            const netComm = Math.round(bestSp.payout * (getMarketingFeePct(c) / 100));
            const spOdds = Math.min(95, Math.max(25,
              55 + (c.grade - bestSp.minGrade) * 3 + Math.round(state.reputation * 0.25) +
              (state.origin === "marketing" ? 12 : 0) + (state.staff.includes("marketing") ? 10 : 0)
            ));
            return `
              <button type="button" class="btn-action" onclick="executeSponsorDeal('${c.id}', '${bestSp.id}', ${netComm}, ${spOdds})">
                Pitch ${escapeHtml(bestSp.name)} (+${fmtExact(netComm)} &middot; ${spOdds}%)
              </button>
            `;
          })()}
          ${canClientHoldout(c) ? (() => {
            const hToday = getCurrentDayNumber();
            const hCd = c.holdoutCooldownUntil && c.holdoutCooldownUntil > hToday ? c.holdoutCooldownUntil - hToday : 0;
            return hCd > 0 ? `
              <button type="button" class="btn-action" disabled>Holdout Cooldown (${hCd}d left)</button>
            ` : `
              <button type="button" class="btn-action" onclick="triggerClientHoldout('${c.id}', 'restructure')">Stage Holdout for Pay Bump (${getProContractFeePct(c)}% Fee)</button>
              <button type="button" class="btn-action sm" onclick="triggerClientHoldout('${c.id}', 'cool_down')">Calm Holdout Tension (+5% Trust &middot; -1 Rep)</button>
            `;
          })() : ""}
          <button type="button" class="btn-action" onclick="openWeeklyLogDrawer('${c.id}')">View Past Weeks Game Log (${(c.gameLog || []).length})</button>
          <button type="button" class="btn-action" onclick="openClientConversation('${c.id}')">Discuss Career Priorities</button>
          <button type="button" class="btn-action" style="color:var(--status-bad);" onclick="releaseClient('${c.id}')">Release Client</button>
        </div>
      `);
    }

    function canClientHoldout(c) {
      return Boolean(c && c.signed && c.stage === "Pro" && c.team && c.team !== "Unrestricted FA"
        && c.lastHoldoutYear !== state.year
        && ((c.contractYears || 0) <= 2 || (c.trust || 0) < 70));
    }

    function triggerClientHoldout(id, mode = "restructure") {
      const c = state.prospects.find(x => x.id === id);
      if (!c || !canClientHoldout(c)) return;
      const today = getCurrentDayNumber();
      if (c.holdoutCooldownUntil && c.holdoutCooldownUntil > today) {
        showNotice(`${c.name} just resolved a holdout (${c.holdoutCooldownUntil - today}d cooldown).`);
        return;
      }

      if (mode === "cool_down") {
        c.trust = Math.min(100, c.trust + 5);
        state.reputation = Math.max(1, state.reputation - 1);
        c.holdoutActive = false;
        c.holdoutCooldownUntil = today + 21;
        c.lastHoldoutYear = state.year;
        saveState();
        renderAll();
        openClientDrawer(id);
        showNotice(`Talked ${c.name} out of holding out (+5% Trust, -1 Rep).`);
        return;
      }

      const feePct = getProContractFeePct(c);
      const odds = Math.min(88, Math.max(25, 48 + Math.round(state.reputation * 0.3) + (state.origin === "law" ? 12 : 0) + (state.staff.includes("contracts") ? 10 : 0) - Math.max(0, 50 - c.trust)));

      if (Math.random() * 100 <= odds) {
        const oldSalary = c.salary || 4500000;
        const bumpMult = c.grade >= 88 ? 1.15 : 1.10;
        const newSalary = Math.round((oldSalary * bumpMult) / 100000) * 100000;
        const raiseAmount = Math.max(0, newSalary - oldSalary);
        const totalFee = Math.round(raiseAmount * (feePct / 100));
        const split = splitProContractCommission(c, totalFee);

        c.salary = newSalary;
        c.guaranteed = Math.round(newSalary * Math.max(1, c.contractYears || 1) * 0.7);
        c.agentFee = feePct;
        c.trust = Math.min(100, c.trust + 8);
        c.holdoutActive = false;
        c.holdoutCooldownUntil = today + 21;
        c.lastHoldoutYear = state.year;

        state.capital += split.upfront;
        adjustAgencyReputation(3);
        state.careerStats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
        state.careerStats.dealsClosed += 1;
        state.careerStats.contractVolume += raiseAmount * Math.max(1, c.contractYears || 1);

        state.transactions.unshift({
          date: getDateString(),
          label: `Holdout restructure (40% upfront): ${c.name} w/ ${c.team}`,
          amount: split.upfront
        });
        state.inbox.unshift({
          id: `msg-holdout-${c.id}-${state.year}-${state.monthIdx}-${state.day}`,
          unread: true,
          from: c.team,
          date: getDateString(),
          title: `Holdout Resolved: ${c.name} Restructured (${fmtMoney(newSalary)}/yr)`,
          body: `${c.team} agreed to a holdout pay bump for ${c.name}. Credited ${fmtExact(split.upfront)} upfront, with ${fmtExact(split.deferred)} queued over 17 regular-season weeks.`
        });

        saveState();
        renderAll();
        openClientDrawer(id);
        showNotice(`Holdout won! ${c.name} bumped to ${fmtMoney(newSalary)}/yr (+${fmtExact(split.upfront)} upfront).`);
      } else {
        c.trust = Math.max(0, c.trust - 7);
        c.holdoutCooldownUntil = today + 21;
        c.lastHoldoutYear = state.year;
        const departed = checkTrustDepartures();
        saveState();
        renderAll();
        if (!departed.length) openClientDrawer(id);
        showNotice(departed.length
          ? `Holdout damaged ${c.name}'s trust, but representation remains active.`
          : `${c.team} stood firm on ${c.name}'s deal (-7% Trust · 21-day holdout cooldown).`);
      }
    }

    // Extensions are renegotiations near expiration, not a repeatable yearly cash action.
    function canExtendClientContract(c) {
      return !!(c && c.signed && c.stage === "Pro" && c.team && c.team !== "Unrestricted FA"
        && c.trust >= 70 && Number(c.salary) > 0
        && Number(c.contractYears) === 1
        && (c.extendedYear == null || state.year - c.extendedYear >= 3));
    }

    function extendClientContract(id) {
      const c = state.prospects.find(x => x.id === id);
      if (!canExtendClientContract(c)) return;
      const newYears = Math.min(5, Math.max(2, (c.contractYears || 1) + 2));
      const bumpMult = c.grade >= 88 ? 1.18 : 1.12;
      const newSalary = Math.round(((c.salary || 4500000) * bumpMult) / 100000) * 100000;
      const newGuaranteed = Math.round(newSalary * newYears * 0.65);
      const feePct = getProContractFeePct(c);
      const totalFee = Math.round(newSalary * (feePct / 100));
      const split = splitProContractCommission(c, totalFee);

      c.contractYears = newYears;
      c.salary = newSalary;
      c.guaranteed = newGuaranteed;
      c.agentFee = feePct;
      c.extendedYear = state.year;
      c.trust = Math.min(100, c.trust + 10);

      state.capital += split.upfront;
      adjustAgencyReputation((state.reputation >= 80 ? 1 : state.reputation >= 50 ? 2 : 4));
      state.careerStats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
      state.careerStats.dealsClosed += 1;
      state.careerStats.contractVolume += newSalary * newYears;

      state.transactions.unshift({
        date: getDateString(),
        label: `Extension (40% upfront): ${c.name} w/ ${c.team}`,
        amount: split.upfront
      });
      state.inbox.unshift({
        id: `msg-ext-${c.id}-${state.year}-${state.monthIdx}-${state.day}`,
        unread: true,
        from: c.team,
        date: getDateString(),
        title: `Contract Extension: ${c.name} (${newYears} Yrs · ${fmtMoney(newSalary * newYears)})`,
        body: `${c.name} signed an extension with ${c.team}. Deposited ${fmtExact(split.upfront)} upfront, with ${fmtExact(split.deferred)} queued across 17 regular-season weeks.`
      });

      saveState();
      renderAll();
      openClientDrawer(id);
      showNotice(`Extended ${c.name} with ${c.team} (+${fmtExact(split.upfront)} upfront, +10% Trust).`);
    }

    const GM_ARCHETYPES = {
      "Contender": {
        label: "Contender",
        basePatience: 80,
        walkAwayThreshold: 25,
        aavSensitivity: 1.15,
        bonusSensitivity: 0.95,
        incentivePreference: 1.15,
        summary: "Win-now front office. Rewards performance incentives; dislikes inflated base AAV."
      },
      "Rebuilder": {
        label: "Rebuilder",
        basePatience: 72,
        walkAwayThreshold: 35,
        aavSensitivity: 1.30,
        bonusSensitivity: 1.35,
        incentivePreference: 0.85,
        summary: "Cap-disciplined club. Strict walk-away line on guarantees & upfront signing bonuses."
      },
      "Aggressive Spender": {
        label: "Aggressive Spender",
        basePatience: 90,
        walkAwayThreshold: 15,
        aavSensitivity: 0.75,
        bonusSensitivity: 0.65,
        incentivePreference: 0.45,
        summary: "Star-hunting front office. Absorbs rich AAV and upfront bonuses with high tolerance."
      }
    };

    const AGGRESSIVE_CODES = new Set(["DAL", "NYG", "MIA", "LAR", "LV", "PHI", "KC", "SF", "col-ozark-state", "col-piedmont-tech", "col-red-valley", "col-blue-ridge-state"]);


    /* ==========================================================================
       SCHEME FIT, ROSTER POSITION & NON-MONEY SWAY FACTORS (FA & PORTAL)
       ========================================================================== */
    const OFFENSIVE_SCHEMES = ["West Coast", "Spread / RPO", "Air Raid", "Pro-Style Power", "Play-Action Vertical"];
    const DEFENSIVE_SCHEMES = ["4-3 Pressure", "3-4 Disguise", "Nickel Blitz", "Cover-2 Zone", "Press Man"];
    const TEAM_MARKETS = {
      DAL: "Tier-1 Media", NYG: "Tier-1 Media", NYJ: "Tier-1 Media", LAR: "Tier-1 Media",
      LAC: "Tier-1 Media", CHI: "Major Market", SF: "Major Market", PHI: "Major Market",
      MIA: "Major Market", HOU: "Major Market", ATL: "Major Market", BOS: "Major Market",
      NE: "Major Market", SEA: "Major Market", LV: "Entertainment Hub"
    };


    /* ==========================================================================
       TEAM STRENGTH (RECORD / TIER) & CLIENT PRIORITIES (WINNING vs MONEY vs LOC)
       ========================================================================== */
    function getTeamStrengthInfo(teamOrCol, isPro) {
      if (isPro) {
        const p = Number(teamOrCol.prestige || 82);
        const wins = Math.min(14, Math.max(3, Math.round((p - 68) * 0.36 + 3)));
        const losses = 17 - wins;
        const tier = p >= 93 ? "Elite" : (p >= 88 ? "Contender" : (p >= 82 ? "Playoff Bubble" : "Rebuild"));
        return {
          rating: p,
          record: `${wins}-${losses}`,
          tier,
          summary: `${tier} · ${p} PWR · Proj. ${wins}-${losses}`
        };
      } else {
        const p = Number(teamOrCol.prestige || 88);
        const wins = Math.min(12, Math.max(6, Math.round((p - 78) * 0.3 + 6)));
        const losses = 12 - wins;
        const tier = p >= 95 ? "CFP Lock" : (p >= 91 ? "Ranked Top-15" : "Bowl Contender");
        return {
          rating: p,
          record: `${wins}-${losses}`,
          tier,
          summary: `${tier} · ${p} PWR · Proj. ${wins}-${losses}`
        };
      }
    }

    function getClientPriorities(c) {
      if (c.priorities && typeof c.priorities.winning === "number") return c.priorities;
      let hash = 0;
      const s = String(c.id || c.name || "P");
      for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) % 997;

      const stageBoostWin = c.stage === "Pro" && (c.age || 25) >= 28 ? 18 : 0;
      const stageBoostMoney = (c.pipelineType === "Transfer Portal" || c.stage === "College") ? 14 : 0;

      const raw = {
        winning: 25 + (hash % 45) + stageBoostWin,
        money: 30 + ((hash >> 1) % 45) + stageBoostMoney,
        location: 15 + ((hash >> 2) % 40),
        role: 20 + ((hash >> 3) % 40)
      };

      const total = raw.winning + raw.money + raw.location + raw.role;
      const p = {
        winning: Math.round((raw.winning / total) * 100),
        money: Math.round((raw.money / total) * 100),
        location: Math.round((raw.location / total) * 100),
        role: 0
      };
      p.role = Math.max(5, 100 - p.winning - p.money - p.location);

      const entries = [
        { k: "Winning", v: p.winning },
        { k: "Money", v: p.money },
        { k: "Location / Market", v: p.location },
        { k: "Scheme & Role", v: p.role }
      ].sort((a, b) => b.v - a.v);

      p.topLabel = entries[0].k;
      p.topValue = entries[0].v;
      return p;
    }

    // Phase 1C: stable client temperament and relationship decisions (save-safe fields).
    function getClientPersonality(c) {
      const pr = getClientPriorities(c);
      const key = pr.topLabel;
      const profiles = {
        "Winning": ["Competitor", "Wants a credible path to meaningful games.", "winning"],
        "Money": ["Provider", "Measures loyalty by how seriously you protect earnings.", "money"],
        "Location / Market": ["Homegrown", "Values stability, family, and the right market.", "location"],
        "Scheme & Role": ["Craftsman", "Wants a clear role and a real development plan.", "role"]
      };
      const a = profiles[key] || profiles["Winning"];
      return { label:a[0], description:a[1], focus:a[2] };
    }

    // Career intelligence is saved per client. A meeting reveals an actionable preference;
    // the selected strategy then affects real negotiation probabilities.
    const CAREER_PLANS = {
      development: {title:"Develop into a starter", detail:"Prioritize role fit and a credible path to playing time.", benefit:"Better odds with teams needing this position or offering strong scheme fit.", tradeoff:"Less leverage with teams that cannot offer a role."},
      earnings: {title:"Maximize earnings", detail:"Target stronger guaranteed money and total compensation.", benefit:"Improved odds when guarantees are substantial.", tradeoff:"Low-guarantee offers are harder to recommend."},
      draft: {title:"Build draft stock", detail:"Prioritize exposure, preparation and credible football opportunities.", benefit:"Better odds with prestigious programs and well-fitting teams.", tradeoff:"Low-exposure destinations lose appeal."}
    };
    function careerInsight(c) {
      const p = getClientPriorities(c);
      const info = {
        "Winning": ["Winning matters most", "A competitive destination carries more weight than a marginal pay increase."],
        "Money": ["Financial security matters most", "Strong guarantees and reliable income can outweigh prestige."],
        "Location / Market": ["Location matters most", "A familiar market and stability can be decisive."],
        "Scheme & Role": ["Playing opportunity matters most", "A clear role and compatible scheme can beat a larger offer."]
      };
      return info[p.topLabel] || info["Winning"];
    }
    function renderCareerProgress(c) {
      const remaining = Math.max(0, (Number(c.potential) || Number(c.grade) || 0) - (Number(c.grade) || 0));
      const plan = CAREER_PLANS[c.careerPlan];
      const last = (c.careerPlanHistory || []).slice(-2).reverse();
      const draft = c.stage === "Draft prospect" ? ` · Draft prep ${Number(c.agentDraftPreparation) || 0}/10` : "";
      return `<div class="card" style="margin-top:8px;border-left:3px solid var(--accent-primary);">
        <div class="eyebrow">CAREER PROGRESSION</div>
        <div class="line"><span>Current / potential</span><strong>${c.grade} / ${c.potential} OVR</strong></div>
        <div class="line"><span>Growth remaining</span><strong>${remaining} OVR${draft}</strong></div>
        <div class="line"><span>Active strategy</span><strong>${plan ? plan.title : "No plan"}</strong></div>
        ${c.stage === 'Draft prospect' ? `<div class="line"><span>Draft preparation impact</span><strong>${getDraftEvaluation(c).draftPrep}/10 · ${getDraftEvaluation(c).adjustment > 0 ? '+' : ''}${getDraftEvaluation(c).adjustment} pick adjustment (all factors)</strong></div>` : ''}
        ${c.stage === 'Pro' && Number(c.rookieGamesPlayed) >= 4 ? `<div class="line"><span>Professional leverage</span><strong>${Math.max(-6,Math.min(6,((Number(c.rookieStrongGames)||0)-(Number(c.rookieStruggles)||0))*2)) > 0 ? '+' : ''}${Math.max(-6,Math.min(6,((Number(c.rookieStrongGames)||0)-(Number(c.rookieStruggles)||0))*2))} negotiation points from rookie results</strong></div>` : ''}
        ${plan ? `<p style="font-size:11px;color:var(--text-secondary);margin:7px 0;">Annual outcomes require a plan active for 30 days before year-end. Development adds up to 2 OVR (subject to potential/age), draft planning adds preparation, and earnings planning improves trust. Negotiation fit is also affected.</p>` : ""}
        ${last.length ? last.map(x=>`<p style="font-size:11px;color:var(--accent-gold);margin:4px 0;">${escapeHtml(x)}</p>`).join("") : `<small style="color:var(--text-secondary);">No completed annual plan outcomes yet.</small>`}
      </div>`;
    }
    function renderScoutingOutlook(p) {
      const grade = Number(p.grade) || 0;
      const ceiling = Number(p.potential) || grade;
      const upside = Math.max(0, ceiling-grade);
      const projection = grade >= 88 ? "Early-round candidate" : grade >= 83 ? "Middle-round candidate" : grade >= 78 ? "Late-round / developmental" : "Long-term project";
      const risk = upside >= 10 ? "High upside, more uncertainty" : upside >= 5 ? "Moderate growth runway" : "Limited remaining growth";
      return `<div class="card" style="margin-top:8px;">
        <div class="eyebrow">SCOUT DOSSIER · ${p.scouted || p.signed ? "VERIFIED" : "PRELIMINARY"}</div>
        ${p.scouted || p.signed ? `<div class="line"><span>Draft outlook</span><strong>${projection}</strong></div>
        <div class="line"><span>Development ceiling</span><strong>${ceiling} OVR · +${upside} upside</strong></div>
        <div class="line"><span>Risk assessment</span><strong>${risk}</strong></div>
        <p style="font-size:11px;color:var(--text-secondary);margin:6px 0 0;">Projection is an evaluation, not a guaranteed draft outcome. Annual development and actual results determine the career.</p>` : `<p style="font-size:12px;color:var(--text-secondary);">Scouting is required to reveal a verified projection, ceiling, and development risk.</p>`}
      </div>`;
    }
    function renderCareerIntelligence(c) {
      const insight = careerInsight(c);
      const plan = CAREER_PLANS[c.careerPlan];
      return `<div class="card" style="border-left:3px solid var(--accent-primary);margin-top:8px;">
        <div class="eyebrow">CAREER INTELLIGENCE</div>
        ${c.careerInsightDay != null ? `<strong style="display:block;margin:6px 0;">${insight[0]}</strong><p style="font-size:12px;color:var(--text-secondary);">${insight[1]}</p>` : `<p style="font-size:12px;color:var(--text-secondary);">Meet with this client to learn what actually drives their decisions.</p>`}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-color, #555);">
          <strong style="font-size:12px;">Career plan: ${plan ? plan.title : "Not set"}</strong>
          ${plan ? `<p style="font-size:11px;color:var(--text-secondary);margin-top:4px;">${plan.benefit}</p>` : ""}
        </div>
        <button class="btn-action sm" style="margin-top:8px;" onclick="openClientConversation('${c.id}')">${c.careerInsightDay != null ? "Review / change plan" : "Listen to client"}</button>
      </div>${renderCareerProgress(c)}${renderScoutingOutlook(c)}`;
    }
    function renderClientIdentity(c) {
      const p = getClientPersonality(c);
      const last = c.relationshipLastChoice ? `Last decision: ${escapeHtml(c.relationshipLastChoice)}` : "No defining conversation yet";
      return `<div class="card" style="border-left:3px solid var(--accent-primary);">
        <div class="eyebrow">PERSONALITY · ${p.label.toUpperCase()}</div>
        <p style="font-size:12px;color:var(--text-secondary);margin:6px 0;">${p.description}</p>
        <small style="color:var(--text-secondary);">${last}</small>
      </div>${renderCareerIntelligence(c)}`;
    }
    function openClientConversation(id) {
      const c = state.prospects.find(x => x.id === id);
      if (!c || !c.signed) return;
      const insight = careerInsight(c);
      const revealed = c.careerInsightDay != null;
      openDrawer(`<div class="eyebrow">CLIENT MEETING</div><h2>${escapeHtml(c.name)}</h2>
        ${revealed ? `<div class="card"><strong>${insight[0]}</strong><p style="font-size:13px;margin-top:6px;">${insight[1]}</p><small>Use this information when choosing offers and setting a career plan.</small></div>` : `<p style="font-size:13px;color:var(--text-secondary);">A conversation will reveal the client's top priority and how it affects career decisions.</p><button class="btn-action" style="width:100%;margin-top:8px;" onclick="listenToClient('${c.id}')">Listen to ${escapeHtml(c.name)}</button>`}
        ${revealed ? `<h3 style="margin-top:14px;">Build career plan</h3>${Object.entries(CAREER_PLANS).map(([key,p])=>`<button class="btn-action" style="display:block;width:100%;margin-top:8px;text-align:left;${c.careerPlan===key?'border-color:var(--accent-primary);':''}" onclick="setClientCareerPlan('${c.id}','${key}')"><strong>${p.title}${c.careerPlan===key?' · ACTIVE':''}</strong><small style="display:block;margin-top:4px;color:var(--text-secondary);">${p.detail}<br>Benefit: ${p.benefit}<br>Trade-off: ${p.tradeoff}</small></button>`).join("")}` : ""}
        <button class="btn-action sm" style="margin-top:12px;" onclick="openClientDrawer('${c.id}')">Back to Client</button>`);
    }
    function listenToClient(id) {
      const c = state.prospects.find(x=>x.id===id);
      if (!c || !c.signed) return;
      if (c.careerInsightDay == null) {
        c.careerInsightDay = getCurrentDayNumber();
        c.trust = Math.min(100, (Number(c.trust)||0) + 2);
        c.relationshipLastChoice = "Listened and identified career priorities";
        c.relationshipHistory = (c.relationshipHistory||[]).slice(-5);
        c.relationshipHistory.push({year:state.year,date:getDateString(),choice:c.relationshipLastChoice,trustDelta:2});
        saveState(); renderAll();
      }
      openClientConversation(id);
    }
    function setClientCareerPlan(id,key) {
      const c=state.prospects.find(x=>x.id===id);
      if (!c || !c.signed || c.careerInsightDay == null || !CAREER_PLANS[key]) return;
      c.careerPlan=key;
      c.careerPlanSetDay=getCurrentDayNumber();
      c.relationshipLastChoice=`Career plan: ${CAREER_PLANS[key].title}`;
      saveState();renderAll();openClientConversation(id);
      showNotice(`${c.name}: ${CAREER_PLANS[key].title}. This plan now affects negotiation fit.`);
    }
    // Retain old event handler for compatibility with any saved/legacy UI.
    function resolveClientConversation(id,choice) {
      if(choice==="listen") listenToClient(id);
      else openClientConversation(id);
    }

    function renderClientPrioritiesHtml(c) {
      const pr = getClientPriorities(c);
      return `
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);display:flex;flex-direction:column;gap:5px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="eyebrow">CLIENT PRIORITIES</span>
            <span class="pill" style="font-size:8.5px;">#1: ${pr.topLabel} (${pr.topValue}%)</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:10px;text-align:center;">
            <div style="background:rgba(255,255,255,0.04);border-radius:4px;padding:4px 2px;">
              <span style="display:block;color:#8F99AB;font-size:8.5px;">WIN</span>
              <strong class="font-mono-num" style="color:${pr.topLabel === 'Winning' ? '#E2C98A' : '#F2F4F8'};">${pr.winning}%</strong>
            </div>
            <div style="background:rgba(255,255,255,0.04);border-radius:4px;padding:4px 2px;">
              <span style="display:block;color:#8F99AB;font-size:8.5px;">MONEY</span>
              <strong class="font-mono-num" style="color:${pr.topLabel === 'Money' ? '#E2C98A' : '#F2F4F8'};">${pr.money}%</strong>
            </div>
            <div style="background:rgba(255,255,255,0.04);border-radius:4px;padding:4px 2px;">
              <span style="display:block;color:#8F99AB;font-size:8.5px;">LOC</span>
              <strong class="font-mono-num" style="color:${pr.topLabel === 'Location / Market' ? '#E2C98A' : '#F2F4F8'};">${pr.location}%</strong>
            </div>
            <div style="background:rgba(255,255,255,0.04);border-radius:4px;padding:4px 2px;">
              <span style="display:block;color:#8F99AB;font-size:8.5px;">ROLE</span>
              <strong class="font-mono-num" style="color:${pr.topLabel === 'Scheme & Role' ? '#E2C98A' : '#F2F4F8'};">${pr.role}%</strong>
            </div>
          </div>
        </div>
      `;
    }

    function getTeamSchemeProfile(teamOrCol, isPro, pos) {
      const p = String(pos || "QB").toUpperCase();
      const isOff = ["QB", "WR", "RB", "OT", "TE"].includes(p);
      const seedStr = String((teamOrCol && (teamOrCol.code || teamOrCol.id || teamOrCol.name)) || "X");
      let hash = 0;
      for (let i = 0; i < seedStr.length; i++) hash = (hash * 31 + seedStr.charCodeAt(i)) % 997;

      const offScheme = OFFENSIVE_SCHEMES[hash % OFFENSIVE_SCHEMES.length];
      const defScheme = DEFENSIVE_SCHEMES[(hash >> 1) % DEFENSIVE_SCHEMES.length];
      const schemeName = isOff ? offScheme : defScheme;

      // Deterministic fit score 68-98 based on client position + team scheme
      const posBonus = (p === "QB" && (schemeName.includes("Air Raid") || schemeName.includes("Spread") || schemeName.includes("West Coast")))
        || (p === "WR" && (schemeName.includes("Air Raid") || schemeName.includes("Vertical") || schemeName.includes("Spread")))
        || (p === "RB" && (schemeName.includes("Power") || schemeName.includes("West Coast")))
        || (p === "OT" && schemeName.includes("Power"))
        || (p === "EDGE" && (schemeName.includes("4-3") || schemeName.includes("Blitz")))
        || (p === "DB" && (schemeName.includes("Press Man") || schemeName.includes("Cover-2")))
        ? 10 : 0;
      const fitScore = Math.min(98, Math.max(66, 72 + (hash % 18) + posBonus));
      const fitLabel = fitScore >= 88 ? "Elite Fit" : (fitScore >= 78 ? "Good Fit" : "Scheme Adjust");

      return { schemeName, fitScore, fitLabel };
    }

    function getProDepthRole(team, client) {
      const pos = String(client.pos || "").toUpperCase();
      const tokens = String(team.need || "").toUpperCase().split(/[^A-Z]+/).filter(Boolean);
      const needMatch = tokens.includes(pos);
      if (needMatch && client.grade >= 85) return { role: "Immediate Starter", short: "Immediate Starter", edge: 10 };
      if (needMatch) return { role: "Projected Starter", short: "Projected Starter", edge: 7 };
      if (client.grade >= 88) return { role: "Featured Starter", short: "Featured Starter", edge: 6 };
      if (client.grade >= 82) return { role: "Battle for Starting Job", short: "Camp Battle", edge: 2 };
      return { role: "Rotational Depth", short: "Depth / Rotational", edge: -3 };
    }

    function getCollegeDepthRole(col, client) {
      if (client.grade >= 85) return { role: "Guaranteed Starting Role", short: "Day-1 Starter", edge: 10 };
      if (col.dev >= 92) return { role: "High-Snap Rotation", short: "High-Snap Role", edge: 6 };
      return { role: "Competition for Snaps", short: "Open Competition", edge: 2 };
    }

    function getGmArchetypeKey(target, isPro) {
      const key = isPro ? teamBalanceKey(target) : target.id;
      if (AGGRESSIVE_CODES.has(key)) return "Aggressive Spender";
      if (target.prestige >= 88) return "Contender";
      return "Rebuilder";
    }

    function isProFreeAgencyOpen() {
      return state.monthIdx > 2 || (state.monthIdx === 2 && state.day >= 10);
    }

    function computeNegotiationMetrics(c, target, isPro) {
      const archKey = getGmArchetypeKey(target, isPro);
      const arch = GM_ARCHETYPES[archKey];
      const baseTotal = negDraft.aav * negDraft.years;
      const signingBonusVal = Math.round(baseTotal * (negDraft.signingBonusPct / 100));
      const incentiveVal = Math.round(baseTotal * (negDraft.incentivePct / 100));
      const totalPackage = baseTotal + incentiveVal;
      const gtdVal = Math.max(signingBonusVal, Math.round(baseTotal * (negDraft.gtdPct / 100)));

      const lawBonus = (state.origin === "law" ? 14 : 0) + (state.staff.includes("contracts") ? 12 : 0);
      const staffPatienceBuffer = (state.origin === "law" ? 5 : 0) + (state.staff.includes("contracts") ? 5 : 0);
      const fairAav = isPro ? Math.max(4000000, (c.grade - 72) * 1400000) : Math.max(90000, (c.grade - 72) * 26000);
      const ratio = negDraft.aav / fairAav;

      // Cap space & positional need impact for DPF franchises
      let capPatienceDelta = 0;
      let capOddsDelta = 0;
      let needPatienceDelta = 0;
      let needOddsDelta = 0;
      let needMatch = false;
      let overCap = false;

      if (isPro) {
        const aavM = negDraft.aav / 1000000;
        const capSpace = Number(target.capSpace || 30);
        const capRatio = aavM / Math.max(1, capSpace);
        if (aavM > capSpace) {
          overCap = true;
          const over = aavM - capSpace;
          capPatienceDelta = -Math.round(over * 4 + 8);
          capOddsDelta = -Math.round(over * 8 + 15);
        } else if (capRatio > 0.65) {
          capPatienceDelta = -6;
          capOddsDelta = -8;
        } else if (capRatio <= 0.35) {
          capPatienceDelta = 4;
          capOddsDelta = 4;
        }

        const needTokens = String(target.need || "").toUpperCase().split(/[^A-Z]+/).filter(Boolean);
        needMatch = needTokens.includes(String(c.pos || "").toUpperCase());
        needPatienceDelta = needMatch ? 8 : -4;
        needOddsDelta = needMatch ? 8 : -5;
      }

      // Dynamic GM patience: base archetype patience minus round drain + live term pressures + cap/need
      const aavImpact = ratio >= 1
        ? -((ratio - 1) * 44 * arch.aavSensitivity)
        : ((1 - ratio) * 18);
      const gtdImpact = -((negDraft.gtdPct - 55) * 0.24);
      const bonusImpact = -((negDraft.signingBonusPct - 10) * 0.48 * arch.bonusSensitivity);
      const incentiveBoost = negDraft.incentivePct * 0.65 * arch.incentivePreference;

      // Client priority alignment bonus/penalty
      const pr = getClientPriorities(c);
      let priOddsDelta = 0;
      if (isPro) {
        if (pr.topLabel === "Winning") {
          priOddsDelta += (target.prestige >= 90 ? 9 : (target.prestige < 82 ? -12 : 0));
        } else if (pr.topLabel === "Location / Market") {
          priOddsDelta += (TEAM_MARKETS[teamBalanceKey(target)] ? 8 : -7);
        } else if (pr.topLabel === "Scheme & Role") {
          const sch = getTeamSchemeProfile(target, true, c.pos);
          priOddsDelta += (sch.fitScore >= 88 ? 8 : -5);
        }
      }
      const rawPatience = arch.basePatience - negDraft.patiencePenalty + staffPatienceBuffer + aavImpact + gtdImpact + bonusImpact + incentiveBoost + capPatienceDelta + needPatienceDelta;
      const patience = Math.min(100, Math.max(0, Math.round(rawPatience)));
      const atWalkAway = patience <= arch.walkAwayThreshold;

      const rawOdds = 90
        - (ratio - 1) * 80 * arch.aavSensitivity
        + lawBonus
        - (negDraft.gtdPct - 55) * 0.30
        - (negDraft.signingBonusPct - 10) * 0.35 * arch.bonusSensitivity
        + negDraft.incentivePct * 0.45 * arch.incentivePreference
        + capOddsDelta
        + needOddsDelta + priOddsDelta
        - (patience < arch.walkAwayThreshold + 10 ? 15 : 0);
      // Career plan modifies actual offer success, not just relationship text.
      let planOddsDelta = 0;
      const earnedPlan = c.careerPlanSetDay != null && getCurrentDayNumber() - Number(c.careerPlanSetDay) >= 30;
      if (earnedPlan && c.careerPlan === "development") {
        const scheme = getTeamSchemeProfile(target, isPro, c.pos);
        planOddsDelta = (needMatch || scheme.fitScore >= 85) ? 10 : -7;
      } else if (earnedPlan && c.careerPlan === "earnings") {
        planOddsDelta = negDraft.gtdPct >= 70 ? 8 : -8;
      } else if (earnedPlan && c.careerPlan === "draft") {
        planOddsDelta = target.prestige >= 88 ? 9 : -6;
      }
      // Professional production is leverage, but does not guarantee a deal.
      if (isPro && Number(c.rookieGamesPlayed) >= 4) {
        const differential = (Number(c.rookieStrongGames)||0) - (Number(c.rookieStruggles)||0);
        planOddsDelta += Math.max(-6, Math.min(6, differential * 2));
      }
      const odds = atWalkAway ? 0 : Math.min(96, Math.max(12, Math.round(rawOdds + planOddsDelta)));

      const feePct = isPro ? getProContractFeePct(c) : getMarketingFeePct(c);
      const feeRate = feePct / 100;
      const year1Fee = Math.round((negDraft.aav + Math.round(incentiveVal * 0.25)) * feeRate);
      const upfrontFee = isPro ? Math.round(year1Fee * 0.40) : year1Fee;
      const deferredFee = isPro ? Math.max(0, year1Fee - upfrontFee) : 0;

      return {
        archKey,
        arch,
        baseTotal,
        signingBonusVal,
        incentiveVal,
        totalPackage,
        gtdVal,
        patience,
        atWalkAway,
        odds,
        feePct,
        year1Fee,
        upfrontFee,
        deferredFee,
        needMatch,
        overCap
      };
    }

    function openNegotiationDrawer(id) {
      const c = state.prospects.find(x => x.id === id);
      if (!c) return;
      const isPro = c.stage === "Pro";
      const baseAav = isPro ? Math.max(4500000, (c.grade - 72) * 1450000) : Math.max(95000, (c.grade - 72) * 28000);
      negDraft = {
        clientId: c.id,
        counterpartyIdx: 0,
        years: isPro ? 3 : 1,
        aav: baseAav,
        gtdPct: isPro ? 60 : 100,
        signingBonusPct: isPro ? 12 : 10,
        incentivePct: 8,
        patiencePenalty: 0,
        round: 1,
        pendingCounter: false,
        counterAav: 0,
        counterGtd: 0
      };
      renderNegotiationDrawer();
    }

    function getPatienceColor(patience, threshold) {
      if (patience <= threshold) return "var(--status-bad)";
      if (patience <= threshold + 15) return "var(--status-warn)";
      return "var(--status-good)";
    }

    function renderFaPitchFactorsHtml(c, target, isPro, m) {
      const strength = getTeamStrengthInfo(target, isPro);
      const champScore = Math.min(12, Math.max(0, Math.round(((Number(strength?.score) || 72) - 52) / 3.5)));
      const roleScore = m.needMatch ? 11 : (c.grade >= 86 ? 9 : 6);
      const valScore = Math.min(12, Math.max(0, Math.round((m.ratio >= 1 ? 8 + (m.ratio - 1) * 8 : 8 - (1 - m.ratio) * 10) + ((negDraft.gtdPct || 50) - 55) / 25)));
      const mktTier = isPro ? (TEAM_MARKETS[target.code] || "Mid") : "Regional";
      const marketScore = mktTier === "Mega" ? 12 : (mktTier === "Large" ? 10 : (mktTier === "Mid" ? 7 : 5));
      const scheme = getTeamSchemeProfile(target, isPro, c.pos);
      const schemeScore = scheme?.fit === "Ideal" ? 11 : (scheme?.fit === "Strong" ? 9 : 6);
      const factors = [
        { label: "Championship Window", grade: pointsToLetterGrade(champScore) },
        { label: "Role / Depth Chart Fit", grade: pointsToLetterGrade(roleScore) },
        { label: "Contract Value & Guarantees", grade: pointsToLetterGrade(valScore) },
        { label: "Market / Brand Exposure", grade: pointsToLetterGrade(marketScore) },
        { label: "Scheme & Coaching Fit", grade: pointsToLetterGrade(schemeScore) }
      ];
      const gColor = (g) => g.startsWith("A") ? "#D4AF37" : (g.startsWith("B") ? "#E5E7EB" : (g.startsWith("C") ? "#9CA3AF" : "var(--status-bad)"));
      return `
        <div class="card" style="background:#14161A;border:1px solid rgba(212,175,55,0.22);margin:8px 0;padding:10px 12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="eyebrow" style="color:#D4AF37;">FREE-AGENCY PITCH FACTORS</span>
            <span class="font-mono-num" style="font-size:11px;color:#D4AF37;">Acceptance Odds: ${m.odds}%</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            ${factors.map(f => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:6px;background:#0A0B0D;border:1px solid rgba(255,255,255,0.05);font-size:11.5px;">
                <span style="color:#C5CBD5;">${f.label}</span>
                <strong class="font-mono-num" style="color:${gColor(f.grade)};">${f.grade}</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    function renderNegotiationDrawer() {
      const c = state.prospects.find(x => x.id === negDraft.clientId);
      if (!c) return;
      const isPro = c.stage === "Pro";
      const list = isPro ? getDpfTeams() : COLLEGES;
      const target = list[negDraft.counterpartyIdx % list.length];
      const targetKey = isPro ? target.code : target.id;
      const today = getCurrentDayNumber();
      const cdUntil = (c.teamCooldowns && c.teamCooldowns[targetKey]) || 0;
      const cdLeft = cdUntil > today ? cdUntil - today : 0;
      const m = computeNegotiationMetrics(c, target, isPro);
      const pColor = getPatienceColor(m.patience, m.arch.walkAwayThreshold);
      const faLocked = isPro && !isProFreeAgencyOpen();

      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">${faLocked ? "PRE-FA SOFT TALKS (MAR 10)" : `NEGOTIATION DESK &middot; ROUND ${negDraft.round}/3`}</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Cancel</button>
        </div>
        ${renderFaPitchFactorsHtml(c, target, isPro, m)}
        <div style="position:relative;height:68px;border-radius:8px;overflow:hidden;border:1px solid rgba(201,169,98,0.28);">
          <img src="${ART_CONTRACT}" alt="Contract Signing" style="width:100%;height:100%;object-fit:cover;object-position:center;" onerror="this.style.display='none';" />
          <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,12,16,0.92) 0%,rgba(10,12,16,0.35) 100%);display:flex;align-items:center;padding:0 12px;">
            <div>
              <strong style="font-family:'Oswald',sans-serif;font-size:18px;display:block;line-height:1.05;">${c.name} (${c.pos} &middot; ${c.grade} OVR)</strong>
              <small style="color:#C9A962;font-size:11px;">Counterparty: <strong>${target.name}</strong></small>
            </div>
          </div>
        </div>

        <div class="patience-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="pill">${m.arch.label} ${isPro ? "GM" : "Collective"}</span>
            <span class="font-mono-num" style="font-size:12px;font-weight:700;color:${cdLeft > 0 ? "var(--status-bad)" : pColor};" id="neg-patience-label">
              ${cdLeft > 0 ? `Walk-Away Cooldown (${cdLeft}d left)` : `Patience ${m.patience}% &middot; Walk-Away ${m.arch.walkAwayThreshold}%`}
            </span>
          </div>
          <div class="patience-track" aria-label="GM Patience Meter">
            <div id="neg-patience-fill" class="patience-fill" style="width:${cdLeft > 0 ? 0 : m.patience}%;background-color:${pColor};"></div>
            <div class="patience-threshold-mark" style="left:${m.arch.walkAwayThreshold}%;" title="Walk-Away Threshold (${m.arch.walkAwayThreshold}%)"></div>
          </div>
          <small id="neg-patience-note" style="font-size:11px;color:${cdLeft > 0 || m.atWalkAway ? "var(--status-bad)" : "var(--text-secondary)"};line-height:1.35;">
            ${cdLeft > 0 ? `${target.name} walked away recently. Switch counterparty or wait ${cdLeft} day${cdLeft === 1 ? "" : "s"}.` : (m.atWalkAway ? "Walk-away threshold reached. Ease AAV, guarantees, or signing bonus before submitting." : m.arch.summary)}
          </small>
        </div>

        <div class="stepper-row">
          <div>
            <small class="eyebrow">${isPro ? "FRANCHISE" : "UNIVERSITY"}</small>
            <div style="display:flex;align-items:center;gap:8px;">${!isPro ? collegeLogo(target,32) : ""}<strong style="display:block;font-size:13.5px;">${escapeHtml(target.name)}</strong></div>
          </div>
          <div class="stepper-ctrl">
            <button type="button" onclick="stepNeg('team', -1)">&lsaquo;</button>
            <button type="button" onclick="stepNeg('team', 1)">&rsaquo;</button>
          </div>
        </div>

        <div class="stepper-row">
          <div>
            <small class="eyebrow">TERM LENGTH</small>
            <strong class="font-mono-num" style="display:block;font-size:14px;">${negDraft.years} Year${negDraft.years > 1 ? "s" : ""}</strong>
          </div>
          <div class="stepper-ctrl">
            <button type="button" onclick="stepNeg('years', -1)">&minus;</button>
            <button type="button" onclick="stepNeg('years', 1)">+</button>
          </div>
        </div>

        <div class="stepper-row">
          <div>
            <small class="eyebrow">ANNUAL VALUE (AAV)</small>
            <strong class="font-mono-num" style="display:block;font-size:14px;color:var(--accent-gold);">${fmtMoney(negDraft.aav)}/yr</strong>
          </div>
          <div class="stepper-ctrl">
            <button type="button" onclick="stepNeg('aav', -1)">&minus;</button>
            <button type="button" onclick="stepNeg('aav', 1)">+</button>
          </div>
        </div>

        <div class="stepper-row">
          <div>
            <small class="eyebrow">GUARANTEED PROTECTION</small>
            <strong class="font-mono-num" style="display:block;font-size:14px;">${negDraft.gtdPct}% (${fmtMoney(m.gtdVal)})</strong>
          </div>
          <div class="stepper-ctrl">
            <button type="button" onclick="stepNeg('gtd', -1)">&minus;</button>
            <button type="button" onclick="stepNeg('gtd', 1)">+</button>
          </div>
        </div>

        <div class="slider-row">
          <div class="slider-head">
            <small class="eyebrow">SIGNING BONUS (UPFRONT)</small>
            <strong id="neg-bonus-label" class="font-mono-num" style="font-size:12.5px;">${negDraft.signingBonusPct}% (${fmtMoney(m.signingBonusVal)})</strong>
          </div>
          <input type="range" class="neg-slider" min="0" max="40" step="2" value="${negDraft.signingBonusPct}" oninput="updateNegSlider('signingBonusPct', this.value)" />
        </div>

        <div class="slider-row">
          <div class="slider-head">
            <small class="eyebrow">PERFORMANCE INCENTIVES</small>
            <strong id="neg-incentive-label" class="font-mono-num" style="font-size:12.5px;color:var(--status-good);">${negDraft.incentivePct}% (+${fmtMoney(m.incentiveVal)})</strong>
          </div>
          <input type="range" class="neg-slider" min="0" max="30" step="2" value="${negDraft.incentivePct}" oninput="updateNegSlider('incentivePct', this.value)" />
        </div>

        <div class="card">
          ${(() => {
            const sch = getTeamSchemeProfile(target, isPro, c.pos);
            const dep = isPro ? getProDepthRole(target, c) : getCollegeDepthRole(target, c);
            return `
              <div class="line">
                <span>${isPro ? "Club Cap &amp; Need" : "Program &amp; NIL Pool"}</span>
                <strong id="neg-fit-val" class="font-mono-num" style="color:${m.overCap ? "var(--status-bad)" : (m.needMatch ? "var(--status-good)" : "var(--text-secondary)")};">
                  ${isPro ? `$${target.capSpace.toFixed(1)}M Cap · ${m.needMatch ? `Need (${c.pos})` : `Needs ${target.need}`}` : `${target.conf} · $${target.nilPool.toFixed(1)}M`}
                </strong>
              </div>
              <div class="line">
                <span>Projected Role &amp; Depth</span>
                <strong>${escapeHtml(dep.short)}</strong>
              </div>
              <div class="line">
                <span>Scheme Fit (${escapeHtml(sch.schemeName)})</span>
                <strong class="font-mono-num" style="color:${sch.fitScore >= 88 ? "var(--status-good)" : "#E2C98A"};">${sch.fitScore}% &middot; ${escapeHtml(sch.fitLabel)}</strong>
              </div>
              <div class="line">
                <span>Team Strength &amp; Record</span>
                <strong class="font-mono-num" style="color:#E2C98A;">${escapeHtml(getTeamStrengthInfo(target, isPro).summary)}</strong>
              </div>
              <div class="line">
                <span>${isPro ? "Market &amp; Exposure" : "Dev Rating &amp; Prestige"}</span>
                <strong>${isPro ? (TEAM_MARKETS[teamBalanceKey(target)] || "Regional") : `Dev ${target.dev} · Prestige ${target.prestige}`}</strong>
              </div>
              ${renderClientPrioritiesHtml(c)}
            `;
          })()}
          <div class="line"><span>Total Package (incl. Incentives)</span><strong id="neg-total-val" class="font-mono-num">${fmtMoney(m.totalPackage)}</strong></div>
          <div class="line"><span>${isPro ? `Year-1 Fee (${m.feePct}% · 40% Upfront)` : `NIL Fee (${m.feePct}%)`}</span><strong id="neg-fee-val" class="font-mono-num" style="color:var(--status-good);">+${fmtExact(m.upfrontFee)}${isPro ? ` (+${fmtExact(m.deferredFee)} wkly)` : ""}</strong></div>
          <div class="line"><span>Acceptance Odds</span><strong id="neg-odds-val" class="font-mono-num" style="color:var(--accent-gold);">${m.odds}%</strong></div>
        </div>

        ${negDraft.pendingCounter ? `
          <div class="card" style="border-color:var(--accent-primary);">
            <span class="eyebrow">COUNTEROFFER RECEIVED · ROUND ${negDraft.round}/3</span>
            <h3 style="margin:6px 0;">${target.name} has responded</h3>
            <p style="font-size:12px;color:var(--text-secondary);margin:5px 0 10px;">They will consider ${fmtMoney(negDraft.counterAav)}/year with ${negDraft.counterGtd}% guaranteed. Accept their terms, negotiate a compromise, or walk away. A new proposal uses your remaining negotiation round.</p>
            <div class="x-quick">
              <button type="button" class="btn-action primary" onclick="respondNegotiationCounter('accept')">Accept Their Terms</button>
              <button type="button" class="btn-action" onclick="respondNegotiationCounter('compromise')">Propose Compromise</button>
              <button type="button" class="btn-action" onclick="respondNegotiationCounter('walk')">Walk Away</button>
            </div>
          </div>` : ""}
        <button id="neg-submit-btn" type="button" class="btn-action primary" style="width:100%;" ${cdLeft > 0 || negDraft.pendingCounter || (!isPro && c.nilSignedYear === state.year) ? "disabled" : ""} onclick="submitNegotiationOffer()">
          ${negDraft.pendingCounter ? "Respond to Counteroffer Above" : (cdLeft > 0 ? `Walk-Away Cooldown (${cdLeft}d left)` : (!isPro && c.nilSignedYear === state.year ? `NIL Signed for Year ${state.year}` : (faLocked ? "Hold Pre-FA Soft Talks (Opens Mar 10)" : (m.atWalkAway ? "Submit Term Sheet (High Walk-Away Risk)" : "Submit Formal Term Sheet"))))}
        </button>
      `);
    }

    function updateNegSlider(field, val) {
      negDraft[field] = Number(val);
      const c = state.prospects.find(x => x.id === negDraft.clientId);
      if (!c) return;
      const isPro = c.stage === "Pro";
      const list = isPro ? getDpfTeams() : COLLEGES;
      const target = list[negDraft.counterpartyIdx % list.length];
      const m = computeNegotiationMetrics(c, target, isPro);
      const pColor = getPatienceColor(m.patience, m.arch.walkAwayThreshold);
      const faLocked = isPro && !isProFreeAgencyOpen();

      const bonusLbl = document.getElementById("neg-bonus-label");
      if (bonusLbl) bonusLbl.textContent = `${negDraft.signingBonusPct}% (${fmtMoney(m.signingBonusVal)})`;
      const incLbl = document.getElementById("neg-incentive-label");
      if (incLbl) incLbl.textContent = `${negDraft.incentivePct}% (+${fmtMoney(m.incentiveVal)})`;

      const pLbl = document.getElementById("neg-patience-label");
      if (pLbl) {
        pLbl.textContent = `Patience ${m.patience}% · Walk-Away ${m.arch.walkAwayThreshold}%`;
        pLbl.style.color = pColor;
      }
      const pFill = document.getElementById("neg-patience-fill");
      if (pFill) {
        pFill.style.width = `${m.patience}%`;
        pFill.style.backgroundColor = pColor;
      }
      const pNote = document.getElementById("neg-patience-note");
      if (pNote) {
        pNote.textContent = m.atWalkAway
          ? "Walk-away threshold reached. Ease AAV, guarantees, or signing bonus before submitting."
          : m.arch.summary;
        pNote.style.color = m.atWalkAway ? "var(--status-bad)" : "var(--text-secondary)";
      }

      const totEl = document.getElementById("neg-total-val");
      if (totEl) totEl.textContent = fmtMoney(m.totalPackage);
      const feeEl = document.getElementById("neg-fee-val");
      if (feeEl) feeEl.textContent = `+${fmtExact(m.upfrontFee)}${isPro ? ` (+${fmtExact(m.deferredFee)} wkly)` : ""}`;
      const oddsEl = document.getElementById("neg-odds-val");
      if (oddsEl) oddsEl.textContent = `${m.odds}%`;
      const subBtn = document.getElementById("neg-submit-btn");
      if (subBtn && !subBtn.disabled) {
        subBtn.textContent = faLocked
          ? "Hold Pre-FA Soft Talks (Opens Mar 10)"
          : (m.atWalkAway ? "Submit Term Sheet (High Walk-Away Risk)" : "Submit Formal Term Sheet");
      }
    }

    function stepNeg(field, dir) {
      const c = state.prospects.find(x => x.id === negDraft.clientId);
      const isPro = c && c.stage === "Pro";
      if (field === "team") {
        const len = isPro ? getDpfTeams().length : COLLEGES.length;
        negDraft.counterpartyIdx = (negDraft.counterpartyIdx + dir + len) % len;
        negDraft.round = 1;
        negDraft.patiencePenalty = 0;
        negDraft.pendingCounter = false;
      } else if (field === "years") {
        negDraft.years = Math.min(isPro ? 5 : 2, Math.max(1, negDraft.years + dir));
      } else if (field === "aav") {
        const step = isPro ? 500000 : 15000;
        negDraft.aav = Math.max(step, negDraft.aav + dir * step);
      } else if (field === "gtd") {
        negDraft.gtdPct = Math.min(100, Math.max(20, negDraft.gtdPct + dir * 10));
      }
      renderNegotiationDrawer();
    }

    function submitNegotiationOffer() {
      const c = state.prospects.find(x => x.id === negDraft.clientId);
      if (!c) return;
      const isPro = c.stage === "Pro";
      const list = isPro ? getDpfTeams() : COLLEGES;
      const target = list[negDraft.counterpartyIdx % list.length];
      const targetKey = isPro ? target.code : target.id;
      const today = getCurrentDayNumber();
      c.teamCooldowns = c.teamCooldowns || {};
      if (c.teamCooldowns[targetKey] && c.teamCooldowns[targetKey] > today) {
        showNotice(`${target.name} is in a ${c.teamCooldowns[targetKey] - today}-day walk-away cooldown.`);
        return;
      }
      if (negDraft.pendingCounter) { showNotice("Respond to the counteroffer before submitting another offer."); return; }
      const m = computeNegotiationMetrics(c, target, isPro);
      const roleLabel = isPro ? "GM" : "Collective";

      if (isPro && !isProFreeAgencyOpen()) {
        if (m.atWalkAway) {
          c.teamCooldowns[targetKey] = today + 14;
          closeDrawer();
          saveState();
          showNotice(`Pre-FA Soft Talks broke down: ${target.name} walked away (14-day cooldown).`);
          return;
        }
        const softNote = m.odds >= 65
          ? `Pre-FA Soft Talks: ${target.name} (${m.arch.label}) is receptive (${m.odds}% odds). Return on Mar 10 to sign!`
          : `Pre-FA Soft Talks: ${target.name} flagged ${m.overCap ? "cap space strain" : "high AAV/guarantees"} (${m.odds}% odds).`;
        showNotice(softNote);
        return;
      }

      if (!isPro && c.nilSignedYear === state.year) {
        showNotice(`${c.name} already executed an NIL package for Year ${state.year}.`);
        return;
      }

      if (m.atWalkAway && !negDraft.acceptedCounter) {
        c.teamCooldowns[targetKey] = today + 14;
        closeDrawer();
        saveState();
        showNotice(`${target.name} (${m.arch.label} ${roleLabel}) walked away—14-day cooldown triggered.`);
        return;
      }

      if (negDraft.acceptedCounter === true || Math.random() * 100 <= m.odds) {
        const split = isPro
          ? splitProContractCommission(c, m.year1Fee)
          : { total: m.year1Fee, upfront: m.year1Fee, deferred: 0 };
        const fee = split.upfront;
        c.agentFee = m.feePct;
        c.team = target.name;
        c.salary = negDraft.aav;
        c.guaranteed = m.gtdVal;
        c.signingBonus = m.signingBonusVal;
        c.incentives = m.incentiveVal;
        c.contractYears = negDraft.years;
        c.trust = Math.min(100, c.trust + 10);
        c.careerPlanHistory = (c.careerPlanHistory || []).slice(-6);
        c.careerPlanHistory.push(`Year ${state.year}: ${isPro ? 'DPF contract' : 'NIL agreement'} signed with ${target.name}; ${negDraft.years} years, ${fmtMoney(m.totalPackage)} total, ${Math.round(negDraft.gtdPct)}% guaranteed terms. Career strategy: ${c.careerPlan && CAREER_PLANS[c.careerPlan] ? CAREER_PLANS[c.careerPlan].title : 'None'}.`);
        c.teamCooldowns[targetKey] = 0;
        if (!isPro) c.nilSignedYear = state.year;
        if (c.stage === "High school") c.stage = "College";

        state.capital += fee;
        adjustAgencyReputation(6);
        state.careerStats = state.careerStats || { contractVolume: 0, draftPicks: 0, crownWins: 0, dealsClosed: 0 };
        state.careerStats.dealsClosed += 1;
        state.careerStats.contractVolume += m.totalPackage || 0;
        state.transactions.unshift({
          date: getDateString(),
          label: isPro ? `${c.name} signed w/ ${target.name} (40% upfront)` : `${c.name} NIL w/ ${target.name}`,
          amount: fee
        });
        state.inbox.unshift({
          id: `msg-deal-${Date.now()}`,
          unread: true,
          from: target.name,
          date: getDateString(),
          title: `Executed: ${c.name} (${negDraft.years} yr / ${fmtMoney(m.totalPackage)})`,
          body: `${target.name} (${m.arch.label} ${roleLabel}) approved your term sheet with ${fmtMoney(m.signingBonusVal)} signing bonus and ${fmtMoney(m.incentiveVal)} incentives. ${isPro ? `Your 40% upfront fee (${fmtExact(fee)}) has been wired, with ${fmtExact(split.deferred)} queued over 17 regular-season weeks.` : `Your ${m.feePct}% NIL commission (${fmtExact(fee)}) has been wired.`}`
        });
        closeDrawer();
        saveState();
        renderAll();
        if (isPro && Number(m.totalPackage) >= 50000000) {
          queueCareerMilestone('Blockbuster Contract', c.name, `${fmtMoney(m.totalPackage)} over ${negDraft.years} years with ${target.name}. ${Math.round(negDraft.gtdPct)}% guaranteed.`, {id:`deal:${c.id}:${state.year}:${target.name}:${Math.round(m.totalPackage)}`,symbol:'$'+Math.round(m.totalPackage/1000000)+'M',athlete:c.name});
        }
        showNotice(`Deal closed! ${c.name} signed with ${target.name} (+${fmtExact(fee)} upfront).`);
      } else {
        negDraft.round++;
        negDraft.patiencePenalty += (negDraft.round <= 1 ? 18 : 26);
        const post = computeNegotiationMetrics(c, target, isPro);
        if (negDraft.round > 3 || post.atWalkAway) {
          c.teamCooldowns[targetKey] = today + 14;
          closeDrawer();
          saveState();
          showNotice(`${target.name} (${m.arch.label} ${roleLabel}) walked away—14-day cooldown triggered (patience ${post.patience}%).`);
        } else {
          negDraft.counterAav = Math.max(isPro ? 500000 : 15000, Math.round(negDraft.aav * (m.overCap ? 0.82 : 0.92) / (isPro ? 500000 : 15000)) * (isPro ? 500000 : 15000));
          negDraft.counterGtd = Math.max(20, Math.min(100, negDraft.gtdPct - (m.arch.bonusSensitivity > 1 ? 10 : 0)));
          negDraft.pendingCounter = true;
          renderNegotiationDrawer();
          showNotice(`${target.name} made a counteroffer. Choose whether to accept, compromise, or walk away.`);
        }
      }
    }

    function respondNegotiationCounter(choice) {
      if (!negDraft || !negDraft.pendingCounter) return;
      const c = state.prospects.find(x => x.id === negDraft.clientId);
      if (!c) return;
      const isPro = c.stage === "Pro";
      const list = isPro ? getDpfTeams() : COLLEGES;
      const target = list[negDraft.counterpartyIdx % list.length];
      if (choice === "walk") {
        negDraft.pendingCounter = false;
        closeDrawer();
        showNotice(`You ended talks with ${target.name}. No cooldown imposed.`);
        return;
      }
      const previousAav = negDraft.aav;
      negDraft.pendingCounter = false;
      if (choice === "accept") {
        negDraft.aav = negDraft.counterAav;
        negDraft.gtdPct = negDraft.counterGtd;
        negDraft.acceptedCounter = true;
        // The counterparty already approved these exact terms; do not roll acceptance again.
        submitNegotiationOffer();
        return;
      }
      if (choice === "compromise") {
        const step = isPro ? 500000 : 15000;
        negDraft.aav = Math.round(((previousAav + negDraft.counterAav) / 2) / step) * step;
        negDraft.gtdPct = Math.round(((negDraft.gtdPct + negDraft.counterGtd) / 2) / 10) * 10;
        negDraft.patiencePenalty += 8;
        renderNegotiationDrawer();
        showNotice(`Compromise drafted at ${fmtMoney(negDraft.aav)}/yr. Review the updated odds before submitting.`);
      }
    }

    function openSponsorPitchDrawer(sponsorId) {
      const sp = SPONSORS.find(x => x.id === sponsorId);
      const signed = state.prospects.filter(p => p.signed);
      if (!sp || !signed.length) return;
      const today = getCurrentDayNumber();

      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">BRAND ENDORSEMENT PITCH</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <h2 style="margin:0;font-family:'Oswald',sans-serif;">${sp.name} (${fmtExact(sp.payout)})</h2>
        <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">
          Category: <strong>${sp.exclusivity}</strong> (Exclusive) &middot; Min <strong>${sp.minGrade} OVR</strong>
        </p>
        <div class="tile-list">
          ${signed.map(c => {
            const netCommission = Math.round(sp.payout * getMarketingFeePct(c) / 100);
            const already = c.sponsors.includes(sp.name);
            const conflictSp = c.sponsors
              .map(name => SPONSORS.find(s => s.name === name))
              .find(s => s && s.exclusivity === sp.exclusivity && s.id !== sp.id);
            const cdUntil = (c.sponsorCooldowns && c.sponsorCooldowns[sp.id]) || 0;
            const cdLeft = cdUntil > today ? cdUntil - today : 0;
            const pitchOdds = sponsorPitchOdds(c,sp);
            const eligible = c.grade >= sp.minGrade && !already && !conflictSp && cdLeft === 0;
            let statusText = `${c.grade} OVR · Pitch Odds: ${pitchOdds}%`;
            let btnLabel = `Pitch (${pitchOdds}%)`;
            if (already) { statusText = `${c.grade} OVR · Already endorsed`; btnLabel = "Active"; }
            else if (conflictSp) { statusText = `Exclusivity conflict w/ ${conflictSp.name}`; btnLabel = "Blocked"; }
            else if (cdLeft > 0) { statusText = `Quarterly cooldown (${cdLeft}d left)`; btnLabel = `Wait ${cdLeft}d`; }
            else if (c.grade < sp.minGrade) { statusText = `${c.grade} OVR · Needs ${sp.minGrade}+ OVR`; btnLabel = "Locked"; }

            return `
              <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div style="min-width:0;">
                  <strong>${escapeHtml(c.name)} (${escapeHtml(c.pos)})</strong>
                  <small style="display:block;color:${conflictSp || cdLeft > 0 ? "var(--status-bad)" : "var(--text-secondary)"};">${escapeHtml(statusText)} · Fee ${getMarketingFeePct(c)}% (+${fmtExact(netCommission)})</small>
                </div>
                <button type="button" class="btn-action sm primary" ${!eligible ? "disabled" : ""} onclick="executeSponsorDeal('${c.id}', '${sp.id}', ${netCommission}, ${pitchOdds})">
                  ${escapeHtml(btnLabel)}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      `);
    }

    function executeSponsorDeal(clientId, sponsorId, commission, pitchOdds) {
      const c = state.prospects.find(x => x.id === clientId);
      const sp = SPONSORS.find(x => x.id === sponsorId);
      if (!c || !sp || !sponsorEligible(c,sp)) return;
      commission = Math.round(sp.payout * getMarketingFeePct(c) / 100);
      const today = getCurrentDayNumber();
      c.sponsorCooldowns = c.sponsorCooldowns || {};
      if (c.sponsorCooldowns[sp.id] && c.sponsorCooldowns[sp.id] > today) {
        showNotice(`${sp.name} is in a ${c.sponsorCooldowns[sp.id] - today}-day quarterly cooldown for ${c.name}.`);
        return;
      }

      const odds = sponsorPitchOdds(c,sp);
      if (Math.random() * 100 <= odds) {
        c.sponsors.push(sp.name);
        c.trust = Math.min(100, c.trust + 6);
        state.capital += commission;
        adjustAgencyReputation(3);
        state.transactions.unshift({
          date: getDateString(),
          label: `${c.name} × ${sp.name} brand fee`,
          amount: commission
        });
        closeDrawer();
        saveState();
        renderAll();
        showNotice(`${c.name} landed ${sp.name} (+${fmtExact(commission)} agency fee)!`);
      } else {
        c.sponsorCooldowns[sp.id] = today + 90;
        c.trust = Math.max(0, c.trust - 2);
        checkTrustDepartures();
        closeDrawer();
        saveState();
        renderAll();
        showNotice(`${sp.name} passed on ${c.name} (${odds}% odds). 90-day quarterly cooldown triggered.`);
      }
    }

    function hostClientCheckIn(id) {
      const c = state.prospects.find(x => x.id === id);
      if (!c) return;
      const today = getCurrentDayNumber();
      if (c.lastCheckInDay && today - c.lastCheckInDay < 14) {
        const left = 14 - (today - c.lastCheckInDay);
        showNotice(`${c.name} recently met with you. Next strategy dinner available in ${left} day${left === 1 ? "" : "s"}.`);
        return;
      }
      if (state.capital < 500) {
        showNotice("Insufficient capital ($500 required) for client dinner.");
        return;
      }
      state.capital -= 500;
      c.lastCheckInDay = today;
      c.trust = Math.min(100, c.trust + 9);
      state.transactions.unshift({ date: getDateString(), label: `Client dinner: ${c.name}`, amount: -500 });
      saveState();
      renderAll();
      showNotice(`Hosted strategy dinner with ${c.name} (+9% Trust).`);
    }

    function releaseClient(id) {
      const c = state.prospects.find(x => x.id === id);
      if (!c) return;
      if (typeof confirm === "function" && !confirm(`Release ${c.name} from ${state.agencyName}? This ends representation immediately.`)) return;
      c.signed = false;
      delete c.recruitCounter;
      closeDrawer();
      saveState();
      renderAll();
      showNotice(`${c.name} released from agency roster.`);
    }

    function upgradeOffice() {
      const hq = getHqConfig();
      if (!hq.nextUpgradeCost) {
        showNotice("Powerhouse Agency (Tier 3) is the maximum HQ tier.");
        return;
      }
      const nextHq = getHqConfig(state.facilityTier + 1);
      if (state.capital < hq.nextUpgradeCost) return;
      state.capital -= hq.nextUpgradeCost;
      state.facilityTier = nextHq.tier;
      state.rosterCap = nextHq.maxClients;
      state.baseOverhead = nextHq.monthlyOverhead;
      adjustAgencyReputation(6);
      state.transactions.unshift({ date: getDateString(), label: `Upgraded HQ to ${nextHq.name}`, amount: -hq.nextUpgradeCost });
      saveState();
      renderAll();
      showNotice(`Upgraded to ${nextHq.name} (${nextHq.maxClients} client slots · ${nextHq.maxContractFee}% fee cap · -20% scouting)!`);
    }

    function toggleHireStaff(key) {
      const role = STAFF_ROLES.find(r => r.key === key);
      if (!role) return;
      const idx = state.staff.indexOf(key);
      if (idx >= 0) {
        state.staff.splice(idx, 1);
        showNotice(`Released ${role.title}.`);
      } else {
        state.staff.push(key);
        showNotice(`Hired ${role.title} (${fmtExact(role.salary)}/mo).`);
      }
      saveState();
      renderAll();
    }

    function toggleAutoCheckIn() {
      state.autoCheckIn = !state.autoCheckIn;
      saveState();
      renderAgency();
      showNotice(`Autonomous monthly client check-ins ${state.autoCheckIn ? "enabled" : "disabled"}.`);
    }

    function markMessageRead(id) {
      const msg = state.inbox.find(m => m.id === id);
      if (msg && msg.unread) {
        msg.unread = false;
        saveState();
        renderAll();
      }
    }

    function markAllInboxRead() {
      state.inbox.forEach(m => m.unread = false);
      saveState();
      renderAll();
    }


    /* ==========================================================================
       WEEKLY PERFORMANCE HISTORY & POP-UP ALERT MODAL
       ========================================================================== */
    function openWeeklyLogDrawer(filterClientId = "ALL") {
      const history = state.sundayHistory || [];
      const signed = state.prospects.filter(p => p.signed);
      const clientFilterOptions = [
        `<option value="ALL" ${filterClientId === "ALL" ? "selected" : ""}>All Clients (${signed.length})</option>`,
        ...signed.map(c => `<option value="${c.id}" ${filterClientId === c.id ? "selected" : ""}>${escapeHtml(c.name)} (${c.pos})</option>`)
      ].join("");

      const cardsHtml = history.length ? history.map(wk => {
        const list = filterClientId === "ALL"
          ? (wk.entries || [])
          : (wk.entries || []).filter(e => e.id === filterClientId);
        if (!list.length) return "";
        return `
          <div class="card" style="display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.07);padding-bottom:6px;">
              <span class="eyebrow">YEAR ${wk.year || state.year} &middot; WEEK ${wk.week}</span>
              <span class="font-mono-num" style="font-size:10.5px;color:#8F99AB;">${escapeHtml(wk.date || "")}</span>
            </div>
            ${list.map(e => {
              const gColor = String(e.grade || "").startsWith("A") ? "var(--status-good)"
                : (String(e.grade || "").startsWith("B") ? "#E2C98A" : "var(--status-bad)");
              return `
                <div style="display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:8px;align-items:center;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                  <span class="font-mono-num" style="font-weight:700;font-size:12px;text-align:center;padding:3px 0;border-radius:4px;background:rgba(255,255,255,0.06);color:${gColor};">${escapeHtml(e.grade)}</span>
                  <div style="min-width:0;">
                    <strong style="font-size:12.5px;color:#F4F6FA;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(e.name)} (${escapeHtml(e.pos)})</strong>
                    <small style="font-size:11px;color:#9AA5B8;display:block;">${escapeHtml(e.stats)}</small>
                  </div>
                  <small class="font-mono-num" style="font-size:10px;color:${gColor};text-align:right;white-space:nowrap;">${escapeHtml(e.note)}</small>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }).filter(Boolean).join("") : `<div class="card"><p style="margin:0;font-size:12.5px;color:var(--text-secondary);">No weekly game logs recorded yet. Advance into the Regular Season (Sep&ndash;Dec) to track every client&rsquo;s week-by-week grades and box scores.</p></div>`;

      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">SEASON PERFORMANCE ARCHIVE</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <h2 style="margin:0;font-family:'Oswald',sans-serif;">Past Weeks Game Log</h2>
        <div>
          <select onchange="openWeeklyLogDrawer(this.value)" style="width:100%;background:#0A0C10;border:1px solid rgba(255,255,255,0.14);border-radius:7px;padding:9px 11px;color:#F2F4F8;font-size:12.5px;">
            ${clientFilterOptions}
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${cardsHtml || `<div class="card"><p style="margin:0;font-size:12.5px;color:var(--text-secondary);">No games logged for this client yet.</p></div>`}
        </div>
      `);
    }

    function openAlertPopup(msg) {
      if (!msg || !msg.dilemma || msg.resolvedChoice) return;
      const isCrisis = Boolean(msg.dilemma.isCrisis);
      const isPoach = msg.dilemma.kind === "poach";
      const kicker = isCrisis ? "BREAKING EMERGENCY ALERT" : (isPoach ? "RIVAL POACHING ALERT" : "URGENT CLIENT ALERT");
      const accentColor = isCrisis ? "var(--status-bad)" : "#E2C98A";

      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill" style="background:rgba(248,113,113,0.16);color:${accentColor};border-color:${accentColor};">${kicker}</span>
          <span class="font-mono-num" style="font-size:10.5px;color:#8F99AB;">${escapeHtml(msg.date || getDateString())}</span>
        </div>
        <h2 style="margin:2px 0 0;font-family:'Oswald',sans-serif;font-size:23px;color:#F4F6FA;line-height:1.1;">${escapeHtml(msg.title)}</h2>
        <div class="card" style="border-color:rgba(248,113,113,0.32);">
          <small class="eyebrow" style="display:block;margin-bottom:4px;">FROM: ${escapeHtml(msg.from || "Agency Wire")}</small>
          <p style="margin:0;font-size:13px;color:#CBD3E1;line-height:1.5;">${escapeHtml(msg.body)}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${msg.dilemma.options.map((opt, idx) => `
            <button type="button" class="btn-action ${idx === 0 ? "primary" : ""}" style="width:100%;text-align:left;font-size:12.5px;" ${opt.capital < 0 && state.capital < Math.abs(opt.capital) ? "disabled" : ""} data-alert-option="${idx}">
              ${escapeHtml(opt.label)}
            </button>
          `).join("")}
        </div>
        <button type="button" class="btn-action sm" style="width:100%;opacity:0.75;" onclick="closeDrawer()">Decide Later (Stays in Inbox)</button>
      `);
      document.getElementById("drawer-content").querySelectorAll("button[data-alert-option]").forEach(button => {
        button.addEventListener("click", () => {
          if (!button.disabled) resolveAlertPopup(msg.id, Number(button.dataset.alertOption));
        });
      });
    }

    function resolveAlertPopup(msgId, optionIdx) {
      if (resolveInboxDilemma(msgId, optionIdx)) closeDrawer();
    }

    function checkAndShowPendingAlertPopup() {
      if (state.pendingEvent) return;
      const mask = document.getElementById("drawer-mask");
      if (mask && mask.classList.contains("open")) return;
      const urgent = (state.inbox || []).find(m => m.dilemma && !m.resolvedChoice && m.unread);
      if (urgent) {
        openAlertPopup(urgent);
      }
    }

    function openNewsDrawer() {
      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">DOMINION LEAGUE WIRE</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <h2 style="margin:0;font-family:'Oswald',sans-serif;">Headlines &amp; Draft Rumors</h2>
        <div class="tile-list">
          ${state.news.map(item => `
            <div class="card" style="font-size:13px;line-height:1.45;">${escapeHtml(item)}</div>
          `).join("")}
        </div>
      `);
    }

    function openMenuDrawer() {
      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">SETTINGS &amp; ABOUT</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <h2 style="margin:0;font-family:'Oswald',sans-serif;">${escapeHtml(state.agencyName)}</h2>

        <div class="card">
          <div class="eyebrow" style="margin-bottom:8px;">BROADCAST THEME</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            <button type="button" class="btn-action sm ${state.theme === "obsidian" ? "primary" : ""}" onclick="setTheme('obsidian')">Obsidian Gold</button>
            <button type="button" class="btn-action sm ${state.theme === "crimson" ? "primary" : ""}" onclick="setTheme('crimson')">Broadcast Red</button>
            <button type="button" class="btn-action sm ${state.theme === "daylight" ? "primary" : ""}" onclick="setTheme('daylight')">Daylight</button>
          </div>
        </div>

        <button type="button" class="btn-action" onclick="openDpfLoreDrawer()">Meet the DPF</button>

        <div class="card" style="display:flex;flex-direction:column;gap:8px;">
          <div class="eyebrow">CLOUDFLARE DEPLOYMENT &amp; SAVE DATA</div>
          <button type="button" class="btn-action primary" style="width:100%;" onclick="downloadCloudflareZip()">
            Download Cloudflare Package (.zip)
          </button>
          <button type="button" class="btn-action" style="width:100%;" onclick="returnToTitleMenu()">
            Return to Title Screen
          </button>
          <button type="button" class="btn-action" style="width:100%;color:var(--status-bad);" onclick="resetCareer()">
            Start New Career (Reset Save)
          </button>
          <button id="settings-delete-save" type="button" class="btn-action" style="width:100%;border-color:var(--status-bad);color:var(--status-bad);" onclick="deleteCareerSave()" ${state.started ? "" : "disabled"}>
            Delete Saved Career
          </button>
          <p style="margin:0;font-size:11px;color:var(--text-secondary);">Deletes this device's career progress permanently. Export a backup first if you may want to restore it.</p>
        </div>
      `);
    }

    // Optional, read-only league guide. All navigation is attached with event listeners;
    // no new inline handler functions or sanitizer allowances are required.
    function openDpfLoreDrawer(page = "overview", clubId = "", introStep = 0) {
      const club = DPF_FOUNDING.find(t => t.id === clubId);
      const conferences = ["Heritage", "Legacy"];
      const title = page === "profile" && club ? club.name :
        conferences.includes(page) ? page + " Conference" :
        page === "intro" ? "The New Frontier" : "Meet the DPF";
      const intro = [
        ["A new beginning", "Professional football has a past. Dominion Professional Football has a blank page. Thirty-two founding owners have come together to establish a new league.", "./dpf-art/dpf.webp"],
        ["Thirty-two franchises", "Two conferences. Eight divisions. Veterans bring experience, rookies bring possibility, and every franchise faces the same first season.", "./dpf-art/lrc.svg"],
        ["History Starts Here", "The first Dominion Crown is unclaimed. The Immortals are yet to be named. As an agent, your clients can help write the league’s first chapters.", "./dpf-art/dominion-crown.webp"]
      ];
      const step = Math.max(0,Math.min(2,Number(introStep)||0));
      const legacy = state.started && state.leagueRoster === "legacy" && document.getElementById("launch-screen").classList.contains("hidden");
      let body = "";
      if (page === "intro") {
        const [headline, copy, art] = intro[step];
        body = `<div class="dpf-intro-card">
          <div class="eyebrow">NEW FRONTIER · ${step+1} / 3</div>
          <img src="${art}" alt="" class="dpf-intro-art">
          <h2>${escapeHtml(headline)}</h2><p>${escapeHtml(copy)}</p>
          <button type="button" class="btn-action primary" data-dpf-next="${step}">${step === 2 ? "Explore the DPF" : "Continue"}</button>
          <button type="button" class="btn-action" data-dpf-page="overview">Skip introduction</button>
        </div>`;
      } else if (page === "profile" && club) {
        body = `<div class="dpf-profile-hero">
          <img class="dpf-profile-logo" src="${escapeHtml(club.logo)}" alt="${escapeHtml(club.name)} logo">
          <div class="eyebrow">${escapeHtml(club.conf)} · ${escapeHtml(club.div)} · Year One</div>
          <h2>${escapeHtml(club.name)}</h2><p>${escapeHtml(club.identity)}</p>
        </div>
        <div class="card dpf-copy"><div class="eyebrow">FOUNDING OWNER</div>
          <h3>${escapeHtml(club.owner)}</h3><p>${escapeHtml(club.bio)}</p>
          <blockquote>“${escapeHtml(club.quote)}”</blockquote>
        </div>
        <button type="button" class="btn-action" data-dpf-page="${escapeHtml(club.conf)}">Back to ${escapeHtml(club.conf)} Conference</button>`;
      } else if (conferences.includes(page)) {
        body = ["North","South","East","West"].map(div => `
          <section class="dpf-division"><h3>${div} Division</h3>
          ${DPF_FOUNDING.filter(t => t.conf === page && t.div === div).map(t => `
            <button class="dpf-franchise-row" type="button" data-dpf-club="${escapeHtml(t.id)}">
              <img class="dpf-club-logo" src="${escapeHtml(t.logo)}" alt="">
              <div><strong>${escapeHtml(t.name)}</strong><small>${escapeHtml(t.owner)}</small></div><span aria-hidden="true">›</span>
            </button>`).join("")}
          </section>`).join("");
      } else {
        body = `<div class="dpf-profile-hero">
          <img src="./dpf-art/dpf.webp" alt="Dominion Professional Football" class="dpf-league-logo">
          <div class="eyebrow">THE NEW FRONTIER · YEAR ONE</div>
          <h2>History Starts Here.</h2><p>Be part of building it.</p>
          <button type="button" class="btn-action primary" data-dpf-page="intro">League introduction</button>
        </div>
        ${legacy ? '<div class="card dpf-copy"><strong>Original career roster</strong><p>Your current teams and contracts are preserved. Start a new career to use the 32 founding franchises.</p></div>' : ""}
        <div class="card dpf-copy"><div class="eyebrow">LEAGUE ORIGINS</div>
          <h3>A league built from the ground up</h3>
          <p>Dominion Professional Football launches in Year One with 32 founding franchises. Players and coaches may arrive with experience from earlier professional leagues, but no DPF championships, records or Immortals exist before its inaugural season.</p>
        </div>
        <div class="card dpf-copy"><div class="eyebrow">MEET THE FRANCHISES</div>
          <h3>32 clubs · 8 divisions</h3>
          <p>Explore each founding identity and the people behind it.</p>
          <div class="dpf-conferences">
            <button type="button" class="btn-action" data-dpf-page="Heritage">Heritage<br><small>16 franchises</small></button>
            <button type="button" class="btn-action" data-dpf-page="Legacy">Legacy<br><small>16 franchises</small></button>
          </div>
        </div>
        <div class="card dpf-copy dpf-trophy">
          <img src="./dpf-art/dominion-crown.webp" alt="The Dominion Crown championship trophy">
          <div><div class="eyebrow">THE CHAMPIONSHIP</div><h3>Dominion Crown</h3>
          <p>Presented to the league champion. Year One will establish the first winner. Every future Crown is earned in your career.</p></div>
        </div>
        <div class="card dpf-copy"><div class="eyebrow">CAREER LEGACY</div><h3>The Immortals</h3>
          <p>The highest career honor in the DPF. Reserved for retired athletes whose sustained excellence earns a place among the league’s greatest. There are no founding inductees; history is created through play.</p>
        </div>
        <p class="dpf-footer-note">The Agent and Sides of Sunday share founding lore, not career outcomes. Owner profiles are background stories, not new negotiation modifiers.</p>`;
      }
      openDrawer(`<div class="dpf-guide-top"><div class="dpf-guide-header">
        <div><span class="eyebrow">DOMINION PROFESSIONAL FOOTBALL</span><h2>${escapeHtml(title)}</h2></div>
        <button type="button" class="btn-action sm" id="dpf-guide-close">Close</button>
      </div>
      ${page !== "intro" && page !== "profile" ? `<div class="dpf-guide-nav">
        ${["overview","Heritage","Legacy"].map(p=>`<button type="button" class="btn-action sm ${p===page?"primary":""}" data-dpf-page="${p}" ${p===page?'aria-current="page"':''}>${p==="overview"?"Overview":p}</button>`).join("")}
      </div>` : ""}
      </div><div class="dpf-guide-body" id="dpf-guide-body">${body}</div>`);
      const sheet = document.getElementById("drawer-content");
      sheet.classList.add("dpf-guide-open");
      sheet.scrollTop = 0;
      document.getElementById("dpf-guide-body").scrollTop = 0;
      document.getElementById("dpf-guide-close").addEventListener("click", closeDrawer);
      sheet.querySelectorAll("[data-dpf-page]").forEach(btn => btn.addEventListener("click", () => openDpfLoreDrawer(btn.dataset.dpfPage)));
      sheet.querySelectorAll("[data-dpf-club]").forEach(btn => btn.addEventListener("click", () => openDpfLoreDrawer("profile",btn.dataset.dpfClub)));
      sheet.querySelectorAll("[data-dpf-next]").forEach(btn => btn.addEventListener("click", () => step === 2 ? openDpfLoreDrawer() : openDpfLoreDrawer("intro","",step+1)));
    }

    function openImportExportDrawer() {
      const saveJson = JSON.stringify(state);
      openDrawer(`
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow">CAREER PORTABILITY</span>
          <button type="button" class="btn-action sm" onclick="closeDrawer()">Close</button>
        </div>
        <h2 style="margin:0;font-family:'Oswald',sans-serif;">Import / Export Save</h2>
        <p style="margin:0;font-size:12px;color:var(--text-secondary);">Copy your career JSON backup below or paste an exported save string to restore it.</p>
        <textarea id="career-json-box" rows="5" style="width:100%;background:var(--bg-elevated);border:1px solid var(--line-subtle);border-radius:8px;padding:8px;color:var(--text-primary);font-family:'IBM Plex Mono',monospace;font-size:11px;">${escapeHtml(saveJson)}</textarea>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button type="button" class="btn-action" onclick="copyCareerJson()">Copy Backup</button>
          <button type="button" class="btn-action primary" onclick="importCareerJson()">Load Pasted Save</button>
        </div>
      `);
    }

    function copyCareerJson() {
      const box = document.getElementById("career-json-box");
      if (!box) return;
      box.select();
      document.execCommand("copy");
      showNotice("Career JSON copied to clipboard.");
    }

    function importCareerJson() {
      const box = document.getElementById("career-json-box");
      if (!box) return;
      let imported;
      try {
        imported = migrateCareerSave(parseCareerJson(box.value.trim()));
      } catch (e) {
        showNotice("Import rejected: " + e.message + " Existing career unchanged.");
        return;
      }
      if (!window.confirm(`Replace your current career with ${imported.agencyName} (Year ${imported.year})? Export a backup first if needed.`)) return;
      const previous = state;
      state = imported;
      if (!saveState()) {
        state = previous;
        showNotice("Import failed to save. Existing career was kept.");
        return;
      }
      applyArtworkVariables();
      closeDrawer();
      document.getElementById("launch-screen").classList.add("hidden");
      renderAll();
      showNotice(`Imported ${state.agencyName} (Year ${state.year}).`);
    }

    /* Legacy HTML-only export utility. Custom artwork is disabled. */
    function dataUrlToUint8Array(dataUrl) {
      const base64 = dataUrl.split(",")[1];
      const bin = atob(base64);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return arr;
    }

    function crc32(buf) {
      let crc = -1;
      for (let i = 0; i < buf.length; i++) {
        crc ^= buf[i];
        for (let k = 0; k < 8; k++) {
          crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
        }
      }
      return (crc ^ -1) >>> 0;
    }

    function downloadCloudflareZip() {
      const encoder = new TextEncoder();


      const clone = document.documentElement.cloneNode(true);
      clone.setAttribute("data-agent-theme", "obsidian");
      clone.style.removeProperty("--home-screen-art");
      clone.style.removeProperty("--hq-suite-art");
      const cloneLaunch = clone.querySelector("#launch-screen");
      if (cloneLaunch) cloneLaunch.classList.remove("hidden");
      const cloneDrawer = clone.querySelector("#drawer-mask");
      if (cloneDrawer) cloneDrawer.classList.remove("open");
      const cloneDrawerContent = clone.querySelector("#drawer-content");
      if (cloneDrawerContent) cloneDrawerContent.innerHTML = "";
      const cloneEvModal = clone.querySelector("#eventModal");
      if (cloneEvModal) cloneEvModal.classList.remove("open");

      let htmlContent = "<!DOCTYPE html>\n" + clone.outerHTML;
      const files = [];

      files.unshift({ name: "index.html", data: encoder.encode(htmlContent) });

      const chunks = [];
      const centralDir = [];
      let offset = 0;

      files.forEach(file => {
        const nameBytes = encoder.encode(file.name);
        const crc = crc32(file.data);
        const size = file.data.length;

        const localHeader = new Uint8Array(30 + nameBytes.length);
        const lv = new DataView(localHeader.buffer);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0, true);
        lv.setUint16(8, 0, true);
        lv.setUint16(10, 0, true);
        lv.setUint16(12, 0, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, size, true);
        lv.setUint32(22, size, true);
        lv.setUint16(26, nameBytes.length, true);
        lv.setUint16(28, 0, true);
        localHeader.set(nameBytes, 30);

        chunks.push(localHeader, file.data);

        const cdHeader = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(cdHeader.buffer);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0, true);
        cv.setUint16(10, 0, true);
        cv.setUint16(12, 0, true);
        cv.setUint16(14, 0, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, size, true);
        cv.setUint32(24, size, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);
        cdHeader.set(nameBytes, 46);
        centralDir.push(cdHeader);

        offset += localHeader.length + size;
      });

      const cdStart = offset;
      let cdSize = 0;
      centralDir.forEach(cd => { chunks.push(cd); cdSize += cd.length; });

      const eocd = new Uint8Array(22);
      const ev = new DataView(eocd.buffer);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(4, 0, true);
      ev.setUint16(6, 0, true);
      ev.setUint16(8, files.length, true);
      ev.setUint16(10, files.length, true);
      ev.setUint32(12, cdSize, true);
      ev.setUint32(16, cdStart, true);
      ev.setUint16(20, 0, true);
      chunks.push(eocd);

      const blob = new Blob(chunks, { type: "application/zip" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sides-of-sunday-cloudflare.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showNotice(`Downloaded sides-of-sunday-cloudflare.zip (${files.length} file${files.length > 1 ? "s" : ""})! Upload directly to Cloudflare Pages.`);
    }

    function updateTitleScreenMeta() {
      const sub = document.getElementById("continue-career-sub");
      const btn = document.getElementById("btn-continue-career");
      if (sub && btn) {
        sub.textContent = `${state.agencyName} · Year ${state.year} · ${state.hqCity}`;
        btn.style.display = state.started ? "grid" : "none";
      }
      const lbl = document.getElementById("local-saves-label");
      if (lbl) {
        lbl.textContent = state.started ? "1 active career ready to resume" : "No saved career on this device";
      }
      const deleteButton = document.getElementById("title-delete-save");
      if (deleteButton) deleteButton.style.display = state.started ? "block" : "none";
    }

    function showTitleHome() {
      document.getElementById("title-home-panel").classList.remove("hidden");
      document.getElementById("new-career-panel").classList.add("hidden");
      document.getElementById("launch-screen").scrollTop = 0;
      updateTitleScreenMeta();
    }

    function showNewCareerSetup() {
      selectFounderBackground("scouting");
      selectHqCity(DEFAULT_HQ_CITY);
      document.getElementById("title-home-panel").classList.add("hidden");
      document.getElementById("new-career-panel").classList.remove("hidden");
      document.getElementById("launch-screen").scrollTop = 0;
    }

    function continueExistingCareer() {
      state.started = true;
      saveState();
      document.getElementById("launch-screen").classList.add("hidden");
      renderAll();
      if (state.pendingEvent) openEventModal();
    }

    function returnToTitleMenu() {
      closeDrawer();
      updateTitleScreenMeta();
      showTitleHome();
      document.getElementById("launch-screen").classList.remove("hidden");
    }

    function renderAll() {
      if (saveWarning && document.getElementById("notice-text")) showNotice(saveWarning);
      document.getElementById("clock-display").textContent = `${getDateString()} · ${getSeasonPhase()}`;
      const unreadCount = state.inbox.filter(m => m.unread).length;
      const badge = document.getElementById("inbox-badge");
      if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
      const clientsBadge = document.getElementById("clients-badge");
      if (clientsBadge) {
        const clientAlerts = (state.prospects || []).filter(p => p.signed && (Number(p.trust) < 35 || !p.careerPlan)).length;
        if (clientAlerts > 0) {
          clientsBadge.textContent = clientAlerts;
          clientsBadge.classList.remove("hidden");
        } else {
          clientsBadge.classList.add("hidden");
        }
      }

      document.querySelectorAll(".view-panel").forEach(el => el.classList.add("hidden"));
      const activePanel = document.getElementById(`view-${state.activeTab}`);
      if (activePanel) activePanel.classList.remove("hidden");

      document.querySelectorAll("nav.bottom-nav button").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
      });

      renderHQ();
      renderClients();
      renderMarket();
      renderInbox();
      renderAgency();
    }

    function applyArtworkVariables() {
      const homeArt = DEFAULT_HOME_BG;
      const hqArt = DEFAULT_HQ_BANNER;
      document.documentElement.style.setProperty("--home-screen-art", `url("${homeArt}"), url("${FALLBACK_ART}")`);
      document.documentElement.style.setProperty("--hq-suite-art", `url("${hqArt}"), url("${FALLBACK_ART}")`);
    }

    function setTheme(themeName) {
      state.theme = themeName;
      document.documentElement.setAttribute("data-agent-theme", themeName);
      saveState();
      openMenuDrawer();
    }

    function deleteCareerSave() {
      const hasSavedCareer = localStorage.getItem(STORAGE_KEY) !== null && state.started;
      if (!hasSavedCareer) {
        showNotice("No saved career to delete.");
        updateTitleScreenMeta();
        return;
      }
      const agencyLabel = state.agencyName || "this agency";
      if (!window.confirm(`Delete the saved career for ${agencyLabel}?\n\nThis permanently removes career progress from this device. Export a backup first if needed. This cannot be undone.`)) return;
      try {
        localStorage.removeItem(STORAGE_KEY);
        if (localStorage.getItem(STORAGE_KEY) !== null) throw new Error("Storage removal failed");
      } catch (err) {
        showNotice("Could not delete save. Check browser storage permissions.");
        return;
      }
      state = defaultState();
      negDraft = null;
      closeDrawer();
      applyArtworkVariables();
      showTitleHome();
      document.getElementById("launch-screen").classList.remove("hidden");
      renderAll();
      showNotice("Saved career deleted. Start a new career when ready.");
    }

    function resetCareer() {
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      closeDrawer();
      showNewCareerSetup();
      document.getElementById("launch-screen").classList.remove("hidden");
      renderAll();
    }

    function switchTab(tabName) {
      if (!["HQ", "Clients", "Market", "Inbox", "Agency"].includes(tabName)) return;
      state.activeTab = tabName;
      if (document.getElementById("drawer-mask")?.classList.contains("open")) closeDrawer();
      const mainEl = document.querySelector("main");
      if (mainEl) mainEl.scrollTop = 0;
      if (typeof window !== "undefined" && typeof window.scrollTo === "function") window.scrollTo(0, 0);
      saveState();
      renderAll();
    }

    function setClientSubTab(sub) {
      state.clientSubTab = sub;
      renderClients();
    }

    function setMarketSubTab(sub) {
      state.marketSubTab = sub;
      renderMarket();
    }

    function setMarketStageFilter(stage) {
      state.marketStageFilter = stage;
      saveState();
      refreshMarketBoard();
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, s => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[s]));
    }

    document.querySelectorAll("nav.bottom-nav button").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("btn-open-menu").addEventListener("click", openMenuDrawer);

    function selectHqCity(city) {
      if (!DPF_HQ_MARKETS.some(m => m.city === city)) return false;
      document.getElementById("input-hq-city").value = city;
      document.getElementById("hq-city-label").textContent = city;
      return true;
    }

    function openHqCityPicker() {
      const current = document.getElementById("input-hq-city").value;
      openDrawer(`<div class="dpf-guide-top">
        <div class="dpf-guide-header"><div><span class="eyebrow">DPF MARKETS</span><h2>Choose Headquarters</h2></div><button class="btn-action sm" id="hq-picker-close" type="button">Cancel</button></div>
        <input id="hq-market-search" class="hq-market-search" type="search" maxlength="60" placeholder="Search city or franchise" aria-label="Search city or franchise" autocomplete="off">
        <div id="hq-market-count" class="eyebrow">32 franchise cities</div>
      </div><div id="hq-market-list" class="dpf-guide-body">
        ${DPF_HQ_MARKETS.map(m=>`<button type="button" class="hq-market-row" data-hq-id="${escapeHtml(m.id)}" aria-pressed="${m.city===current}">
          <img src="${escapeHtml(m.logo)}" alt=""><span><strong>${escapeHtml(m.city)}</strong><small>${escapeHtml(m.name)} · ${escapeHtml(m.conf)}</small></span>
          <span class="hq-market-check" aria-hidden="true">${m.city===current?"✓":""}</span>
        </button>`).join("")}
        <p id="hq-market-empty" class="hq-market-empty hidden">No matching cities.</p>
      </div>`);
      const sheet=document.getElementById("drawer-content");
      sheet.classList.add("dpf-guide-open");
      const body=document.getElementById("hq-market-list");
      body.scrollTop=0;
      document.getElementById("hq-picker-close").addEventListener("click",closeDrawer);
      const rows=Array.from(sheet.querySelectorAll("[data-hq-id]"));
      rows.forEach(row=>row.addEventListener("click",()=>{
        const market=DPF_HQ_MARKETS.find(m=>m.id===row.dataset.hqId);
        if(market && selectHqCity(market.city)){
          closeDrawer();
          document.getElementById("hq-city-picker").focus({preventScroll:true});
        }
      }));
      document.getElementById("hq-market-search").addEventListener("input", event => {
        const q=event.target.value.trim().toLowerCase();
        let count=0;
        rows.forEach(row=>{
          const m=DPF_HQ_MARKETS.find(x=>x.id===row.dataset.hqId);
          const show=!!m && `${m.city} ${m.name} ${m.conf}`.toLowerCase().includes(q);
          row.classList.toggle("hidden",!show);
          if(show)count++;
        });
        document.getElementById("hq-market-count").textContent=`${count} franchise ${count===1?"city":"cities"}`;
        document.getElementById("hq-market-empty").classList.toggle("hidden",count!==0);
        body.scrollTop=0;
      });
    }
    document.getElementById("hq-city-picker").addEventListener("click",openHqCityPicker);

    function selectFounderBackground(origin) {
      if (!["scouting", "law", "marketing"].includes(origin)) return;
      document.querySelectorAll("#origin-choices .origin-btn").forEach(b => {
        const selected = b.dataset.origin === origin;
        b.classList.toggle("selected", selected);
        b.setAttribute("aria-pressed", String(selected));
      });
    }
    document.querySelectorAll("#origin-choices .origin-btn").forEach(btn => {
      btn.addEventListener("click", () => selectFounderBackground(btn.dataset.origin));
    });

    document.getElementById("btn-start-career").addEventListener("click", () => {
      const nameVal = document.getElementById("input-agency-name").value.trim();
      const cityVal = document.getElementById("input-hq-city").value;
      const chosenOrigin = document.querySelector("#origin-choices .origin-btn.selected")?.dataset.origin || "scouting";
      // A new career must be a genuinely fresh save, not an overwrite of the current state.
      if (state.started && !confirm("Start a completely new career? Your current career will be replaced, including recruitment rejections and progress.")) return;
      state = defaultState();
      state.origin = chosenOrigin;
      state.agencyName = nameVal || "OP SPORTS";
      state.hqCity = DPF_HQ_MARKETS.some(m => m.city === cityVal) ? cityVal : DEFAULT_HQ_CITY;
      if (state.origin === "law") state.capital = 55000;
      else if (state.origin === "marketing") state.capital = 48000;
      else state.capital = 50000;

      state.transactions = [{ date: "Y1 · Jan 15", label: "Founder seed capital", amount: state.capital }];
      state.started = true;
      state.tutorialSeen = false;
      document.getElementById("launch-screen").classList.add("hidden");
      saveState();
      renderAll();
      openTutorialDrawer(0);
    });

    // Boot Application
    document.documentElement.setAttribute("data-agent-theme", state.theme || "obsidian");
    applyArtworkVariables();
    updateTitleScreenMeta();
    showTitleHome();
    document.getElementById("launch-screen").classList.remove("hidden");
    renderAll();
