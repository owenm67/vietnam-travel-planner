import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  CheckSquare,
  Wallet,
  Plus,
  Trash2,
  ExternalLink,
  Plane,
  Hotel,
  Utensils,
  Palmtree,
  Train,
  Search,
  Star,
  Route,
  Compass,
  Sparkles,
} from "lucide-react";

const initialStops = [
  {
    id: 1,
    city: "Hanoi",
    days: "Days 1–4",
    nights: 3,
    vibe: "Culture, food, old quarter",
    notes: "Try egg coffee, explore the Old Quarter, visit Train Street and Hoan Kiem Lake.",
    category: "City",
    priority: "Must do",
    links: "https://www.google.com/search?q=things+to+do+in+hanoi",
  },
  {
    id: 2,
    city: "Ha Long Bay",
    days: "Days 5–6",
    nights: 1,
    vibe: "Cruise, limestone islands, kayaking",
    notes: "Compare overnight cruises. Book early if travelling in high season.",
    category: "Nature",
    priority: "Must do",
    links: "https://www.google.com/search?q=ha+long+bay+cruise",
  },
  {
    id: 3,
    city: "Ninh Binh",
    days: "Days 7–9",
    nights: 2,
    vibe: "Rice fields, boats, viewpoints",
    notes: "Do Trang An boat tour and climb Hang Mua viewpoint for sunset.",
    category: "Nature",
    priority: "Must do",
    links: "https://www.google.com/search?q=ninh+binh+vietnam",
  },
  {
    id: 4,
    city: "Hoi An",
    days: "Days 10–14",
    nights: 4,
    vibe: "Lanterns, tailoring, beaches, cooking class",
    notes: "Book a lantern boat ride and consider a Vietnamese cooking class.",
    category: "Culture",
    priority: "Must do",
    links: "https://www.google.com/search?q=hoi+an+things+to+do",
  },
  {
    id: 5,
    city: "Ho Chi Minh City",
    days: "Days 15–19",
    nights: 4,
    vibe: "City buzz, markets, history, rooftop bars",
    notes: "Visit Ben Thanh Market, War Remnants Museum and book Cu Chi tunnels.",
    category: "City",
    priority: "Likely",
    links: "https://www.google.com/search?q=ho+chi+minh+city+things+to+do",
  },
  {
    id: 6,
    city: "Phu Quoc",
    days: "Days 20–30",
    nights: 10,
    vibe: "Beach, rest, island time",
    notes: "Use this as a slower final stop. Add beaches, boat trips and chill days.",
    category: "Beach",
    priority: "Maybe",
    links: "https://www.google.com/search?q=phu+quoc+vietnam",
  },
];

const initialChecklist = [
  { id: 1, text: "Check passport validity", group: "Before travel", done: true },
  { id: 2, text: "Apply for Vietnam e-visa if needed", group: "Before travel", done: false },
  { id: 3, text: "Buy travel insurance", group: "Before travel", done: false },
  { id: 4, text: "Book first 3 nights in Hanoi", group: "Bookings", done: false },
  { id: 5, text: "Research Ha Long Bay cruise", group: "Bookings", done: false },
  { id: 6, text: "Download offline Google Maps", group: "Apps", done: false },
  { id: 7, text: "Pack mosquito repellent", group: "Packing", done: false },
  { id: 8, text: "Pack light rain jacket", group: "Packing", done: false },
  { id: 9, text: "Bring travel adapter and power bank", group: "Packing", done: true },
];

const initialPlaces = [
  {
    id: 1,
    name: "Lantern boat ride",
    location: "Hoi An",
    type: "Activity",
    priority: "Must do",
    cost: 12,
    link: "https://www.google.com/search?q=hoi+an+lantern+boat+ride",
  },
  {
    id: 2,
    name: "Egg coffee cafe",
    location: "Hanoi",
    type: "Food",
    priority: "Must do",
    cost: 4,
    link: "https://www.google.com/search?q=hanoi+egg+coffee+cafe",
  },
  {
    id: 3,
    name: "Trang An boat tour",
    location: "Ninh Binh",
    type: "Nature",
    priority: "Must do",
    cost: 18,
    link: "https://www.google.com/search?q=trang+an+boat+tour",
  },
  {
    id: 4,
    name: "Ben Thanh Market",
    location: "Ho Chi Minh City",
    type: "Market",
    priority: "Likely",
    cost: 0,
    link: "https://www.google.com/search?q=ben+thanh+market",
  },
];

const initialBudget = [
  { id: 1, category: "International flights", planned: 750, actual: 0 },
  { id: 2, category: "Accommodation", planned: 900, actual: 0 },
  { id: 3, category: "Food and coffee", planned: 450, actual: 0 },
  { id: 4, category: "Activities", planned: 400, actual: 0 },
  { id: 5, category: "Internal transport", planned: 350, actual: 0 },
  { id: 6, category: "Shopping / extras", planned: 250, actual: 0 },
];

const categoryStyles = {
  City: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Nature: "bg-lime-100 text-lime-800 border-lime-200",
  Culture: "bg-amber-100 text-amber-800 border-amber-200",
  Beach: "bg-sky-100 text-sky-800 border-sky-200",
  Activity: "bg-rose-100 text-rose-800 border-rose-200",
  Food: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Market: "bg-orange-100 text-orange-800 border-orange-200",
};

function loadSavedData(key, fallbackData) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallbackData;
  } catch (error) {
    console.error(`Could not load ${key}`, error);
    return fallbackData;
  }
}

function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Could not save ${key}`, error);
  }
}

function Card({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function Button({ children, className = "", ...props }) {
  return (
    <button className={`inline-flex items-center justify-center transition ${className}`} {...props}>
      {children}
    </button>
  );
}

function Pill({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <Card className="rounded-3xl border-0 bg-white/90 shadow-sm backdrop-blur">
      <CardContent className="flex items-center gap-4 p-5">
        <div className="rounded-2xl bg-[#1F5C4A]/10 p-3 text-[#1F5C4A]">
          <Icon size={22} />
        </div>
        <div>
          <p className="text-sm text-stone-500">{label}</p>
          <p className="text-2xl font-bold text-stone-900">{value}</p>
          <p className="text-xs text-stone-400">{detail}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function App() {
  const [stops, setStops] = useState(() => loadSavedData("vietnamPlannerStops", initialStops));
  const [checklist, setChecklist] = useState(() => loadSavedData("vietnamPlannerChecklist", initialChecklist));
  const [places, setPlaces] = useState(() => loadSavedData("vietnamPlannerPlaces", initialPlaces));
  const [budget, setBudget] = useState(() => loadSavedData("vietnamPlannerBudget", initialBudget));

  const [search, setSearch] = useState("");

  const [newStop, setNewStop] = useState({
    city: "",
    days: "",
    nights: "",
    vibe: "",
    notes: "",
    category: "City",
    priority: "Maybe",
    links: "",
  });

  const [newChecklistItem, setNewChecklistItem] = useState({
    text: "",
    group: "Before travel",
  });

  const [newPlace, setNewPlace] = useState({
    name: "",
    location: "",
    type: "Activity",
    priority: "Maybe",
    cost: "",
    link: "",
  });

  useEffect(() => {
    saveData("vietnamPlannerStops", stops);
  }, [stops]);

  useEffect(() => {
    saveData("vietnamPlannerChecklist", checklist);
  }, [checklist]);

  useEffect(() => {
    saveData("vietnamPlannerPlaces", places);
  }, [places]);

  useEffect(() => {
    saveData("vietnamPlannerBudget", budget);
  }, [budget]);

  const completedTasks = checklist.filter((item) => item.done).length;
  const checklistProgress = checklist.length ? Math.round((completedTasks / checklist.length) * 100) : 0;
  const plannedTotal = budget.reduce((sum, item) => sum + Number(item.planned || 0), 0);
  const actualTotal = budget.reduce((sum, item) => sum + Number(item.actual || 0), 0);
  const totalNights = stops.reduce((sum, item) => sum + Number(item.nights || 0), 0);
  const placeCost = places.reduce((sum, item) => sum + Number(item.cost || 0), 0);

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const searchText = `${place.name} ${place.location} ${place.type} ${place.priority}`.toLowerCase();
      return searchText.includes(search.toLowerCase());
    });
  }, [places, search]);

  const checklistGroups = [...new Set(checklist.map((item) => item.group))];

  function addStop() {
    if (!newStop.city.trim()) return;

    setStops([
      ...stops,
      {
        ...newStop,
        id: Date.now(),
        nights: Number(newStop.nights || 0),
      },
    ]);

    setNewStop({
      city: "",
      days: "",
      nights: "",
      vibe: "",
      notes: "",
      category: "City",
      priority: "Maybe",
      links: "",
    });
  }

  function removeStop(id) {
    setStops(stops.filter((stop) => stop.id !== id));
  }

  function toggleChecklist(id) {
    setChecklist(checklist.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  }

  function addChecklistItem() {
    if (!newChecklistItem.text.trim()) return;

    setChecklist([
      ...checklist,
      {
        id: Date.now(),
        text: newChecklistItem.text,
        group: newChecklistItem.group,
        done: false,
      },
    ]);

    setNewChecklistItem({
      text: "",
      group: "Before travel",
    });
  }

  function removeChecklistItem(id) {
    setChecklist(checklist.filter((item) => item.id !== id));
  }

  function addPlace() {
    if (!newPlace.name.trim()) return;

    setPlaces([
      ...places,
      {
        ...newPlace,
        id: Date.now(),
        cost: Number(newPlace.cost || 0),
      },
    ]);

    setNewPlace({
      name: "",
      location: "",
      type: "Activity",
      priority: "Maybe",
      cost: "",
      link: "",
    });
  }

  function removePlace(id) {
    setPlaces(places.filter((place) => place.id !== id));
  }

  function updateBudget(id, field, value) {
    setBudget(budget.map((item) => (item.id === id ? { ...item, [field]: Number(value) } : item)));
  }

  function resetPlanner() {
    const confirmReset = window.confirm("This will reset your saved planner back to the starter version. Are you sure?");
    if (!confirmReset) return;

    localStorage.removeItem("vietnamPlannerStops");
    localStorage.removeItem("vietnamPlannerChecklist");
    localStorage.removeItem("vietnamPlannerPlaces");
    localStorage.removeItem("vietnamPlannerBudget");

    setStops(initialStops);
    setChecklist(initialChecklist);
    setPlaces(initialPlaces);
    setBudget(initialBudget);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#052e24] via-[#0f4f3d] to-[#143d2f] text-stone-900">
      <div
        className="fixed inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #63d471 0, transparent 30%), radial-gradient(circle at 80% 10%, #f2c94c 0, transparent 22%), radial-gradient(circle at 70% 80%, #0b6b4f 0, transparent 28%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-8 overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-[#f4f8ef]/90 p-6 text-stone-950 shadow-xl backdrop-blur md:p-10">
          <nav className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#F2C94C] p-3 text-[#1F5C4A] shadow-sm">
                <Palmtree size={26} />
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#1F5C4A]">
                  Vietnam Month Planner
                </p>
                <h1 className="text-2xl font-black md:text-4xl">Lantern Trail</h1>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl bg-[#F2C94C] px-5 py-4 font-bold text-[#1F5C4A] hover:bg-[#f6d96c]">
                <Plus className="mr-2" size={18} /> Add idea
              </Button>
              <Button className="rounded-2xl border border-[#1F5C4A]/20 bg-[#1F5C4A]/10 px-5 py-4 font-bold text-[#1F5C4A] hover:bg-[#1F5C4A]/20">
                <Compass className="mr-2" size={18} /> Explore route
              </Button>
              <Button
                onClick={resetPlanner}
                className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 font-bold text-red-700 hover:bg-red-100"
              >
                Reset saved data
              </Button>
            </div>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Pill className="mb-4 border-[#1F5C4A]/30 bg-[#1F5C4A]/10 text-[#1F5C4A]">
                One month across Vietnam
              </Pill>

              <h2 className="max-w-3xl text-4xl font-black leading-tight text-stone-950 md:text-6xl">
                Build your dream route from jungle to lanterns to beaches.
              </h2>

              <p className="mt-5 max-w-2xl text-lg text-stone-700">
                Plan stops, save food spots, track bookings, build your checklist and keep all your useful links in one
                beautiful travel dashboard.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-[2rem] bg-white/70 p-5 shadow-sm backdrop-blur"
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#1F5C4A]">
                <Route size={18} /> Current route
              </div>

              <div className="flex flex-wrap gap-2">
                {stops.map((stop, index) => (
                  <React.Fragment key={stop.id}>
                    <span className="rounded-full bg-[#1F5C4A] px-3 py-2 text-sm font-bold text-white">
                      {stop.city}
                    </span>
                    {index < stops.length - 1 && <span className="self-center text-[#D94F45]">→</span>}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          </div>
        </header>

        <section className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={CalendarDays} label="Trip length" value={`${totalNights || 30} nights`} detail="Editable in your route" />
          <StatCard icon={MapPin} label="Stops planned" value={stops.length} detail="Cities, beaches and nature" />
          <StatCard icon={CheckSquare} label="Checklist" value={`${checklistProgress}%`} detail={`${completedTasks} of ${checklist.length} complete`} />
          <StatCard icon={Wallet} label="Budget" value={`£${plannedTotal}`} detail={`Actual so far: £${actualTotal}`} />
        </section>

        <main className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-8">
            <Card className="overflow-hidden rounded-[2rem] border-0 bg-white shadow-sm">
              <CardContent className="p-0">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 p-6">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D94F45]">Map board</p>
                    <h3 className="text-2xl font-black text-stone-900">Vietnam route map</h3>
                  </div>
                  <Pill className="border-[#1F5C4A]/20 bg-[#1F5C4A]/10 text-[#1F5C4A]">Stylised map</Pill>
                </div>

                <div className="relative min-h-[520px] overflow-hidden bg-gradient-to-br from-[#0b3d2e] via-[#1f6f55] to-[#c7a34b] p-6">
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 12% 25%, #8ee3a2 0, transparent 18%), radial-gradient(circle at 82% 18%, #f2c94c 0, transparent 16%), radial-gradient(circle at 75% 80%, #083b2d 0, transparent 24%)",
                    }}
                  />

                  <svg
                    viewBox="0 0 180 360"
                    className="absolute left-1/2 top-6 h-[92%] -translate-x-1/2 drop-shadow-xl"
                    aria-label="Stylised route map of Vietnam"
                  >
                    <path
                      d="M78 10 C52 26 48 55 63 80 C75 99 67 120 52 137 C35 157 41 184 61 198 C78 210 75 230 59 252 C43 276 51 306 77 325 C98 340 98 356 93 366"
                      fill="none"
                      stroke="#f7f3e8"
                      strokeWidth="34"
                      strokeLinecap="round"
                    />
                    <path
                      d="M78 10 C52 26 48 55 63 80 C75 99 67 120 52 137 C35 157 41 184 61 198 C78 210 75 230 59 252 C43 276 51 306 77 325 C98 340 98 356 93 366"
                      fill="none"
                      stroke="#0f4f3d"
                      strokeWidth="26"
                      strokeLinecap="round"
                    />
                    <path
                      d="M78 10 C52 26 48 55 63 80 C75 99 67 120 52 137 C35 157 41 184 61 198 C78 210 75 230 59 252 C43 276 51 306 77 325 C98 340 98 356 93 366"
                      fill="none"
                      stroke="#cfe8d7"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="8 8"
                    />
                  </svg>

                  {stops.map((stop, index) => {
                    const positions = [
                      [50, 12],
                      [47, 25],
                      [43, 37],
                      [46, 53],
                      [48, 68],
                      [52, 84],
                      [40, 74],
                      [55, 43],
                    ];

                    const [left, top] = positions[index % positions.length];

                    return (
                      <motion.div
                        key={stop.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="absolute"
                        style={{ left: `${left}%`, top: `${top}%` }}
                      >
                        <div className="group relative">
                          <div className="flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#D94F45] text-white shadow-lg ring-4 ring-white">
                            <MapPin size={22} fill="currentColor" />
                          </div>

                          <div className="absolute left-1/2 top-9 z-10 hidden w-56 -translate-x-1/2 rounded-2xl bg-white p-4 text-sm shadow-xl group-hover:block">
                            <p className="font-black text-stone-900">{stop.city}</p>
                            <p className="text-stone-500">{stop.days}</p>
                            <p className="mt-2 text-stone-700">{stop.vibe}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}

                  <div className="absolute bottom-5 left-5 rounded-3xl bg-white/90 p-4 text-sm shadow-sm backdrop-blur">
                    <p className="mb-2 font-black text-stone-900">Pin colours</p>
                    <div className="grid gap-2">
                      <span className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-[#D94F45]" /> Planned stop
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-[#F2C94C]" /> Saved idea
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-[#1F5C4A]" /> Booked
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border-0 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D94F45]">Timeline</p>
                    <h3 className="text-2xl font-black">Month itinerary</h3>
                  </div>
                  <Pill className="border-amber-200 bg-amber-50 text-amber-800">Saved in browser</Pill>
                </div>

                <div className="space-y-4">
                  {stops.map((stop, index) => (
                    <motion.div
                      key={stop.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className="grid gap-4 rounded-3xl border border-stone-100 bg-[#FAF7EF] p-4 md:grid-cols-[0.18fr_1fr_auto] md:items-start"
                    >
                      <div className="flex items-center gap-3 md:block">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1F5C4A] text-lg font-black text-white">
                          {index + 1}
                        </div>
                        <p className="mt-2 text-sm font-bold text-stone-500">{stop.days}</p>
                      </div>

                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <h4 className="text-xl font-black">{stop.city}</h4>
                          <Pill className={categoryStyles[stop.category] || "border-stone-200 bg-stone-100 text-stone-700"}>
                            {stop.category}
                          </Pill>
                          <Pill className="border-rose-200 bg-rose-50 text-rose-700">{stop.priority}</Pill>
                        </div>

                        <p className="font-semibold text-[#1F5C4A]">{stop.vibe}</p>
                        <p className="mt-2 text-sm leading-6 text-stone-600">{stop.notes}</p>

                        {stop.links && (
                          <a
                            className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#D94F45]"
                            href={stop.links}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Open saved link <ExternalLink size={15} />
                          </a>
                        )}
                      </div>

                      <Button
                        onClick={() => removeStop(stop.id)}
                        className="rounded-2xl p-3 text-stone-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </Button>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 rounded-3xl bg-[#1F5C4A]/5 p-4">
                  <h4 className="mb-3 flex items-center gap-2 font-black">
                    <Plus size={18} /> Add a route stop
                  </h4>

                  <div className="grid gap-3 md:grid-cols-2">
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      placeholder="City / place"
                      value={newStop.city}
                      onChange={(e) => setNewStop({ ...newStop, city: e.target.value })}
                    />
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      placeholder="Days e.g. Days 12–14"
                      value={newStop.days}
                      onChange={(e) => setNewStop({ ...newStop, days: e.target.value })}
                    />
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      placeholder="Nights"
                      type="number"
                      value={newStop.nights}
                      onChange={(e) => setNewStop({ ...newStop, nights: e.target.value })}
                    />
                    <select
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      value={newStop.category}
                      onChange={(e) => setNewStop({ ...newStop, category: e.target.value })}
                    >
                      <option>City</option>
                      <option>Nature</option>
                      <option>Culture</option>
                      <option>Beach</option>
                    </select>
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A] md:col-span-2"
                      placeholder="Vibe e.g. food, lanterns, jungle"
                      value={newStop.vibe}
                      onChange={(e) => setNewStop({ ...newStop, vibe: e.target.value })}
                    />
                    <textarea
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A] md:col-span-2"
                      placeholder="Notes"
                      value={newStop.notes}
                      onChange={(e) => setNewStop({ ...newStop, notes: e.target.value })}
                    />
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A] md:col-span-2"
                      placeholder="Link"
                      value={newStop.links}
                      onChange={(e) => setNewStop({ ...newStop, links: e.target.value })}
                    />
                  </div>

                  <Button onClick={addStop} className="mt-4 rounded-2xl bg-[#1F5C4A] px-5 py-4 font-bold text-white hover:bg-[#174537]">
                    Add stop
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          <aside className="space-y-8">
            <Card className="rounded-[2rem] border-0 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D94F45]">Checklist</p>
                    <h3 className="text-2xl font-black">Travel prep</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-[#1F5C4A]">{checklistProgress}%</p>
                    <p className="text-xs text-stone-500">complete</p>
                  </div>
                </div>

                <div className="mb-5 h-3 overflow-hidden rounded-full bg-stone-100">
                  <div className="h-full rounded-full bg-[#F2C94C]" style={{ width: `${checklistProgress}%` }} />
                </div>

                <div className="space-y-5">
                  {checklistGroups.map((group) => (
                    <div key={group}>
                      <h4 className="mb-2 text-sm font-black text-stone-500">{group}</h4>
                      <div className="space-y-2">
                        {checklist
                          .filter((item) => item.group === group)
                          .map((item) => (
                            <div key={item.id} className="flex items-center gap-3 rounded-2xl bg-[#FAF7EF] p-3">
                              <button
                                onClick={() => toggleChecklist(item.id)}
                                className={`flex h-6 w-6 items-center justify-center rounded-lg border ${
                                  item.done ? "border-[#1F5C4A] bg-[#1F5C4A] text-white" : "border-stone-300 bg-white"
                                }`}
                              >
                                {item.done && "✓"}
                              </button>

                              <span className={`flex-1 text-sm ${item.done ? "text-stone-400 line-through" : "text-stone-800"}`}>
                                {item.text}
                              </span>

                              <button onClick={() => removeChecklistItem(item.id)} className="text-stone-300 hover:text-red-500">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto]">
                  <input
                    className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                    placeholder="Add checklist item"
                    value={newChecklistItem.text}
                    onChange={(e) => setNewChecklistItem({ ...newChecklistItem, text: e.target.value })}
                  />
                  <Button onClick={addChecklistItem} className="rounded-2xl bg-[#D94F45] px-5 py-4 font-bold text-white hover:bg-[#c9433a]">
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border-0 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D94F45]">Saved places</p>
                    <h3 className="text-2xl font-black">Ideas board</h3>
                  </div>
                  <Pill className="border-[#1F5C4A]/20 bg-[#1F5C4A]/10 text-[#1F5C4A]">£{placeCost} ideas</Pill>
                </div>

                <div className="mb-4 flex items-center gap-2 rounded-2xl border border-stone-200 px-4 py-3">
                  <Search size={18} className="text-stone-400" />
                  <input
                    className="w-full outline-none"
                    placeholder="Search saved places"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  {filteredPlaces.map((place) => (
                    <div key={place.id} className="rounded-3xl border border-stone-100 bg-[#FAF7EF] p-4">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-black">{place.name}</h4>
                          <p className="flex items-center gap-1 text-sm text-stone-500">
                            <MapPin size={14} /> {place.location}
                          </p>
                        </div>
                        <button onClick={() => removePlace(place.id)} className="text-stone-300 hover:text-red-500">
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="mb-3 flex flex-wrap gap-2">
                        <Pill className={categoryStyles[place.type] || "border-stone-200 bg-stone-100 text-stone-700"}>
                          {place.type}
                        </Pill>
                        <Pill className="border-yellow-200 bg-yellow-50 text-yellow-800">
                          <Star size={12} className="mr-1" /> {place.priority}
                        </Pill>
                        <Pill className="border-stone-200 bg-white text-stone-700">£{place.cost}</Pill>
                      </div>

                      {place.link && (
                        <a
                          href={place.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#D94F45]"
                        >
                          View link <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-3xl bg-[#1F5C4A]/5 p-4">
                  <h4 className="mb-3 font-black">Add a saved place</h4>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      placeholder="Name"
                      value={newPlace.name}
                      onChange={(e) => setNewPlace({ ...newPlace, name: e.target.value })}
                    />
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      placeholder="Location"
                      value={newPlace.location}
                      onChange={(e) => setNewPlace({ ...newPlace, location: e.target.value })}
                    />
                    <select
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      value={newPlace.type}
                      onChange={(e) => setNewPlace({ ...newPlace, type: e.target.value })}
                    >
                      <option>Activity</option>
                      <option>Food</option>
                      <option>Nature</option>
                      <option>Market</option>
                      <option>Beach</option>
                    </select>
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A]"
                      placeholder="Cost £"
                      type="number"
                      value={newPlace.cost}
                      onChange={(e) => setNewPlace({ ...newPlace, cost: e.target.value })}
                    />
                    <input
                      className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#1F5C4A] sm:col-span-2"
                      placeholder="Link"
                      value={newPlace.link}
                      onChange={(e) => setNewPlace({ ...newPlace, link: e.target.value })}
                    />
                  </div>

                  <Button onClick={addPlace} className="mt-3 rounded-2xl bg-[#1F5C4A] px-5 py-4 font-bold text-white hover:bg-[#174537]">
                    Save place
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border-0 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-5">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D94F45]">Budget</p>
                  <h3 className="text-2xl font-black">Trip money tracker</h3>
                </div>

                <div className="mb-5 grid grid-cols-2 gap-3">
                  <div className="rounded-3xl bg-[#1F5C4A] p-4 text-white">
                    <p className="text-sm text-white/70">Planned</p>
                    <p className="text-2xl font-black">£{plannedTotal}</p>
                  </div>
                  <div className="rounded-3xl bg-[#F2C94C] p-4 text-[#1F5C4A]">
                    <p className="text-sm text-[#1F5C4A]/70">Actual</p>
                    <p className="text-2xl font-black">£{actualTotal}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {budget.map((item) => (
                    <div key={item.id} className="rounded-3xl bg-[#FAF7EF] p-4">
                      <p className="mb-3 font-black">{item.category}</p>
                      <div className="grid grid-cols-2 gap-3">
                        <label className="text-xs font-bold text-stone-500">
                          Planned
                          <input
                            className="mt-1 w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-[#1F5C4A]"
                            type="number"
                            value={item.planned}
                            onChange={(e) => updateBudget(item.id, "planned", e.target.value)}
                          />
                        </label>

                        <label className="text-xs font-bold text-stone-500">
                          Actual
                          <input
                            className="mt-1 w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-[#1F5C4A]"
                            type="number"
                            value={item.actual}
                            onChange={(e) => updateBudget(item.id, "actual", e.target.value)}
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </main>

        <section className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            { icon: Plane, title: "Flights", text: "Keep your long-haul and internal flights in one place." },
            { icon: Hotel, title: "Hotels", text: "Save hotel links and compare locations before booking." },
            { icon: Utensils, title: "Food", text: "Track cafes, street-food spots and must-try dishes." },
            { icon: Train, title: "Transport", text: "Plan trains, buses, airport transfers and day trips." },
          ].map((item) => (
            <Card key={item.title} className="rounded-[2rem] border-0 bg-white shadow-sm">
              <CardContent className="p-5">
                <div className="mb-4 inline-flex rounded-2xl bg-[#D94F45]/10 p-3 text-[#D94F45]">
                  <item.icon size={22} />
                </div>
                <h3 className="font-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-500">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <footer className="mt-10 rounded-[2rem] bg-[#1F5C4A] p-6 text-white md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-white/60">
                <Sparkles size={16} /> Saved locally in your browser
              </p>
              <h3 className="mt-2 text-2xl font-black">Your edits should now stay after refreshing the page.</h3>
            </div>
            <Button className="rounded-2xl bg-[#F2C94C] px-5 py-4 font-bold text-[#1F5C4A] hover:bg-[#f6d96c]">
              Build next feature
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
