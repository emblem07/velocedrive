"use client";

import React, { useState, useEffect, useMemo } from "react";

type Tier = "Ordinary" | "Medium" | "Premium" | "Luxury";

type Vehicle = {
  id: string;
  name: string;
  tier: Tier;
  body: "Auto" | "Hatchback" | "Sedan" | "SUV" | "EV" | "Sports";
  pricePerDay: number;
  seats: number;
  transmission: "Automatic" | "Manual";
  fuel: string;
  eta: string;
  rating: number;
  accent: string;
};

type UserAccount = {
  name: string;
  email: string;
  phone: string;
  password: string;
  coins: number;
  joinedAt: string;
};

type Booking = {
  id: string;
  userEmail: string;
  vehicleId: string;
  vehicleName: string;
  tier: Tier;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  days: number;
  insurance: boolean;
  gps: boolean;
  childSeat: boolean;
  promoApplied: string | null;
  discountAmount: number;
  coinsEarned: number;
  driverName: string;
  driverEmail: string;
  driverPhone: string;
  totalPrice: number;
  createdAt: string;
};

const FLEET: Vehicle[] = [
  // ORDINARY TIER
  {
    id: "ord-1",
    name: "Maruti Swift ZXi",
    tier: "Ordinary",
    body: "Hatchback",
    pricePerDay: 1400,
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    eta: "3 min",
    rating: 4.6,
    accent: "from-slate-600 to-slate-800",
  },
  {
    id: "ord-2",
    name: "Hyundai Aura SX",
    tier: "Ordinary",
    body: "Sedan",
    pricePerDay: 1700,
    seats: 5,
    transmission: "Manual",
    fuel: "CNG/Petrol",
    eta: "4 min",
    rating: 4.5,
    accent: "from-zinc-600 to-slate-700",
  },
  {
    id: "ord-3",
    name: "Tata Tiago EV",
    tier: "Ordinary",
    body: "EV",
    pricePerDay: 1900,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    eta: "5 min",
    rating: 4.7,
    accent: "from-cyan-600 to-slate-700",
  },

  // MEDIUM TIER (Students & Middle-Class)
  {
    id: "med-1",
    name: "Bajaj RE Compact Auto",
    tier: "Medium",
    body: "Auto",
    pricePerDay: 450,
    seats: 3,
    transmission: "Manual",
    fuel: "CNG",
    eta: "2 min",
    rating: 4.5,
    accent: "from-yellow-500 to-amber-700",
  },
  {
    id: "med-2",
    name: "TVS King EV Auto",
    tier: "Medium",
    body: "Auto",
    pricePerDay: 550,
    seats: 3,
    transmission: "Automatic",
    fuel: "Electric",
    eta: "3 min",
    rating: 4.6,
    accent: "from-lime-500 to-emerald-700",
  },
  {
    id: "med-3",
    name: "Maruti WagonR VXI",
    tier: "Medium",
    body: "Hatchback",
    pricePerDay: 1150,
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol/CNG",
    eta: "4 min",
    rating: 4.6,
    accent: "from-sky-500 to-cyan-700",
  },
  {
    id: "med-4",
    name: "Tata Punch Pure",
    tier: "Medium",
    body: "SUV",
    pricePerDay: 1550,
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    eta: "5 min",
    rating: 4.7,
    accent: "from-teal-500 to-slate-800",
  },

  // PREMIUM TIER
  {
    id: "pre-1",
    name: "Hyundai Creta SX(O)",
    tier: "Premium",
    body: "SUV",
    pricePerDay: 3400,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    eta: "5 min",
    rating: 4.8,
    accent: "from-emerald-600 to-teal-800",
  },
  {
    id: "pre-2",
    name: "Toyota Fortuner Legender",
    tier: "Premium",
    body: "SUV",
    pricePerDay: 4800,
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    eta: "6 min",
    rating: 4.9,
    accent: "from-teal-600 to-slate-900",
  },
  {
    id: "pre-3",
    name: "Tesla Model 3 Long Range",
    tier: "Premium",
    body: "EV",
    pricePerDay: 5500,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    eta: "7 min",
    rating: 4.9,
    accent: "from-indigo-600 to-violet-800",
  },

  // LUXURY TIER
  {
    id: "lux-1",
    name: "Mercedes-Benz E-Class",
    tier: "Luxury",
    body: "Sedan",
    pricePerDay: 8500,
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    eta: "8 min",
    rating: 5.0,
    accent: "from-amber-500 to-orange-700",
  },
  {
    id: "lux-2",
    name: "BMW M5",
    tier: "Luxury",
    body: "Sports",
    pricePerDay: 16500,
    seats: 5,
    transmission: "Automatic",
    fuel: "Plug-in Hybrid",
    eta: "9 min",
    rating: 5.0,
    accent: "from-blue-600 to-indigo-900",
  },
  {
    id: "lux-3",
    name: "Porsche 911 Carrera",
    tier: "Luxury",
    body: "Sports",
    pricePerDay: 19000,
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    eta: "10 min",
    rating: 5.0,
    accent: "from-rose-500 to-amber-700",
  },
  {
    id: "lux-4",
    name: "Porsche 911 GT3",
    tier: "Luxury",
    body: "Sports",
    pricePerDay: 24000,
    seats: 2,
    transmission: "Automatic",
    fuel: "Petrol",
    eta: "12 min",
    rating: 5.0,
    accent: "from-amber-400 to-rose-800",
  },
];

const ADDON_PRICES = {
  insurance: 600,
  gps: 200,
  childSeat: 250,
};

const PROMO_CODES: Record<
  string,
  { label: string; type: "percent" | "flat"; value: number }
> = {
  STUDENT25: { label: "25% student & auto discount", type: "percent", value: 25 },
  WELCOME20: { label: "20% off your ride", type: "percent", value: 20 },
  VELOCE500: { label: "Flat ₹500 off", type: "flat", value: 500 },
};

function calcDays(start: string, end: string): number {
  if (!start || !end) return 1;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  const diff = Math.ceil((e - s) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function VeloceLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="vdGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#vdGrad)" />
      <path d="M17 20L30 46H34L47 20H39.5L32 36L24.5 20H17Z" fill="#020617" />
      <path d="M27 16H37L32 26L27 16Z" fill="#f8fafc" />
    </svg>
  );
}

export default function VeloceDriveApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loaded, setLoaded] = useState(false);

  const [activeTab, setActiveTab] = useState<"fleet" | "rewards" | "bookings" | "admin">("fleet");
  const [tierFilter, setTierFilter] = useState<"All" | Tier>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [pickupLocation, setPickupLocation] = useState("Jath Bus Stand / Pune Hub");
  const [pickupDate, setPickupDate] = useState("2026-12-26");
  const [returnDate, setReturnDate] = useState("2026-12-28");
  const [insurance, setInsurance] = useState(true);
  const [gps, setGps] = useState(false);
  const [childSeat, setChildSeat] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState("");
  const [driverName, setDriverName] = useState("");
  const [driverEmail, setDriverEmail] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [lastBookingId, setLastBookingId] = useState<string | null>(null);
  const [lastEarnedCoins, setLastEarnedCoins] = useState(0);

  const [pinInput, setPinInput] = useState("");
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [pinError, setPinError] = useState("");

  useEffect(() => {
    try {
      const savedUsers = localStorage.getItem("velocedrive_users");
      const savedSession = localStorage.getItem("velocedrive_session");
      const savedBookings = localStorage.getItem("velocedrive_bookings");
      const parsedUsers: UserAccount[] = savedUsers ? JSON.parse(savedUsers) : [];
      setUsers(parsedUsers);
      if (savedSession) {
        const found = parsedUsers.find((u) => u.email === savedSession) || null;
        setCurrentUser(found);
      }
      if (savedBookings) setBookings(JSON.parse(savedBookings));
    } catch {
      // ignore storage errors
    } finally {
      setLoaded(true);
    }

    const timer = setTimeout(() => setShowSplash(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("velocedrive_users", JSON.stringify(users));
      if (currentUser) {
        localStorage.setItem("velocedrive_session", currentUser.email);
      } else {
        localStorage.removeItem("velocedrive_session");
      }
      localStorage.setItem("velocedrive_bookings", JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [users, currentUser, bookings, loaded]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const email = authEmail.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthError("Please enter a valid email address.");
      return;
    }
    if (authPassword.length < 4) {
      setAuthError("Password must be at least 4 characters.");
      return;
    }

    if (authMode === "register") {
      if (authName.trim().length < 2) {
        setAuthError("Please enter your full name.");
        return;
      }
      if (authPhone.replace(/\D/g, "").length < 10) {
        setAuthError("Please enter a valid 10-digit phone number.");
        return;
      }
      if (users.some((u) => u.email === email)) {
        setAuthError("An account with this email already exists. Please sign in.");
        return;
      }
      const newUser: UserAccount = {
        name: authName.trim(),
        email,
        phone: authPhone.trim(),
        password: authPassword,
        coins: 500,
        joinedAt: new Date().toLocaleDateString(),
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
    } else {
      const match = users.find((u) => u.email === email && u.password === authPassword);
      if (!match) {
        setAuthError("Invalid email or password. Register first if you are new.");
        return;
      }
      setCurrentUser(match);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAdminUnlocked(false);
    setPinInput("");
    setActiveTab("fleet");
  };

  const filteredFleet = useMemo(() => {
    return FLEET.filter((car) => {
      const matchesTier = tierFilter === "All" || car.tier === tierFilter;
      const matchesSearch =
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.body.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTier && matchesSearch;
    });
  }, [tierFilter, searchQuery]);

  const rentalDays = calcDays(pickupDate, returnDate);
  const addonPerDay =
    (insurance ? ADDON_PRICES.insurance : 0) +
    (gps ? ADDON_PRICES.gps : 0) +
    (childSeat ? ADDON_PRICES.childSeat : 0);
  const subTotal = selectedVehicle
    ? (selectedVehicle.pricePerDay + addonPerDay) * rentalDays
    : 0;

  const discountAmount = useMemo(() => {
    if (!appliedPromo || !PROMO_CODES[appliedPromo]) return 0;
    const rule = PROMO_CODES[appliedPromo];
    if (rule.type === "percent") return Math.round((subTotal * rule.value) / 100);
    return Math.min(subTotal, rule.value);
  }, [appliedPromo, subTotal]);

  const finalTotal = Math.max(0, subTotal - discountAmount);

  const openCheckout = (car: Vehicle) => {
    setSelectedVehicle(car);
    setStep(1);
    setFormError("");
    setPromoInput("");
    setAppliedPromo(null);
    setPromoMessage("");
    setLastBookingId(null);
    setDriverName(currentUser?.name || "");
    setDriverEmail(currentUser?.email || "");
    setDriverPhone(currentUser?.phone || "");
  };

  const closeCheckout = () => {
    setSelectedVehicle(null);
    setFormError("");
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoMessage(`Applied ${code}: ${PROMO_CODES[code].label}`);
    } else {
      setAppliedPromo(null);
      setPromoMessage("Try STUDENT25, WELCOME20, or VELOCE500.");
    }
  };

  const handleNextStep = () => {
    setFormError("");
    if (step === 1) {
      if (!pickupLocation.trim() || !pickupDate || !returnDate) {
        setFormError("Please fill in pickup location and both dates.");
        return;
      }
      if (new Date(returnDate) <= new Date(pickupDate)) {
        setFormError("Return date must be after pickup date.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      if (driverName.trim().length < 2) {
        setFormError("Enter a valid full name.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(driverEmail)) {
        setFormError("Enter a valid email address.");
        return;
      }
      if (driverPhone.replace(/\D/g, "").length < 10) {
        setFormError("Enter a valid 10-digit phone number.");
        return;
      }
      setStep(4);
    }
  };

  const handleConfirmBooking = () => {
    if (!selectedVehicle || !currentUser) return;
    const coinsEarned = Math.round(finalTotal * 0.1);
    const newBooking: Booking = {
      id: `VD-${Math.floor(100000 + Math.random() * 900000)}`,
      userEmail: currentUser.email,
      vehicleId: selectedVehicle.id,
      vehicleName: selectedVehicle.name,
      tier: selectedVehicle.tier,
      pickupLocation,
      pickupDate,
      returnDate,
      days: rentalDays,
      insurance,
      gps,
      childSeat,
      promoApplied: appliedPromo,
      discountAmount,
      coinsEarned,
      driverName: driverName.trim(),
      driverEmail: driverEmail.trim(),
      driverPhone: driverPhone.trim(),
      totalPrice: finalTotal,
      createdAt: new Date().toLocaleString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    const updatedUser = { ...currentUser, coins: currentUser.coins + coinsEarned };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.email === updatedUser.email ? updatedUser : u)));
    setLastEarnedCoins(coinsEarned);
    setLastBookingId(newBooking.id);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === "2026") {
      setAdminUnlocked(true);
      setPinError("");
    } else {
      setPinError("Incorrect PIN. Access denied.");
    }
  };

  const myBookings = currentUser
    ? bookings.filter((b) => b.userEmail === currentUser.email)
    : [];
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);

  if (showSplash) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
        <div className="animate-bounce">
          <VeloceLogo size={76} />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold tracking-widest">
          VELOCE<span className="text-sky-400">DRIVE</span>
        </h1>
        <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-400">
          Ordinary • Medium • Premium • Luxury
        </p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-slate-100">
        <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <VeloceLogo size={54} />
            <h1 className="mt-3 text-2xl font-bold">
              Veloce<span className="text-sky-400">Drive</span>
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Register or sign in to access autos, student cars, SUVs &amp; supercars
            </p>
          </div>
          <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-950 p-1">
            <button
              type="button"
              onClick={() => setAuthMode("register")}
              className={`rounded-lg py-2 text-sm font-semibold ${
                authMode === "register" ? "bg-sky-600 text-white" : "text-slate-400"
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => setAuthMode("login")}
              className={`rounded-lg py-2 text-sm font-semibold ${
                authMode === "login" ? "bg-sky-600 text-white" : "text-slate-400"
              }`}
            >
              Login
            </button>
          </div>
          <form onSubmit={handleAuthSubmit} className="space-y-3">
            {authMode === "register" && (
              <>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={authPhone}
                  onChange={(e) => setAuthPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm"
                />
              </>
            )}
            <input
              type="email"
              placeholder="Email Address"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm"
            />
            <input
              type="password"
              placeholder="Password"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm"
            />
            {authError && <p className="text-xs text-rose-400">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-sky-600 py-3 text-sm font-bold text-white hover:bg-sky-500"
            >
              {authMode === "register" ? "Create Account (+500 Coins)" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
          <div onClick={() => setActiveTab("fleet")} className="flex cursor-pointer items-center gap-2.5">
            <VeloceLogo size={36} />
            <div>
              <h1 className="text-lg font-extrabold">
                Veloce<span className="text-sky-400">Drive</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400">
                {currentUser.name} • {currentUser.coins} coins
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "fleet", label: "Fleet" },
                { id: "rewards", label: "Rewards" },
                { id: "bookings", label: `Bookings (${myBookings.length})` },
                { id: "admin", label: "Admin" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                  activeTab === tab.id ? "bg-sky-600 text-white" : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-rose-400"
            >
              Sign Out
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {activeTab === "fleet" && (
          <section>
            <div className="mb-8 rounded-3xl border border-slate-800 bg-slate-900 p-7">
              <h2 className="text-3xl font-extrabold">
                Autos, student rides, SUVs &amp; <span className="text-amber-400">supercars.</span>
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Use <span className="font-mono text-sky-400">STUDENT25</span> for 25% off or{" "}
                <span className="font-mono text-amber-300">WELCOME20</span> for 20% off.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder="Search Auto, M5, 911 GT3, WagonR..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm sm:w-72"
                />
                <div className="flex flex-wrap gap-2">
                  {(["All", "Ordinary", "Medium", "Premium", "Luxury"] as const).map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setTierFilter(tier)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                        tierFilter === tier ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFleet.map((car) => (
                <div key={car.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                  <div className={`flex h-36 flex-col justify-between bg-gradient-to-br ${car.accent} p-5`}>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="rounded-full bg-black/40 px-3 py-1">{car.tier}</span>
                      <span className="rounded-full bg-black/40 px-2.5 py-1">★ {car.rating.toFixed(1)}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{car.name}</h3>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="rounded-lg bg-slate-950 p-2">
                        <p className="text-slate-500">Seats</p>
                        <p className="font-semibold">{car.seats}</p>
                      </div>
                      <div className="rounded-lg bg-slate-950 p-2">
                        <p className="text-slate-500">Type</p>
                        <p className="font-semibold">{car.body}</p>
                      </div>
                      <div className="rounded-lg bg-slate-950 p-2">
                        <p className="text-slate-500">Fuel</p>
                        <p className="font-semibold">{car.fuel}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                      <p className="text-lg font-bold">
                        ₹{car.pricePerDay.toLocaleString("en-IN")}
                        <span className="text-xs text-slate-400"> / day</span>
                      </p>
                      <button
                        onClick={() => openCheckout(car)}
                        className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
                      >
                        Book Ride
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "rewards" && (
          <section className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900 p-7">
            <h2 className="text-2xl font-bold">VeloceRewards: {currentUser.coins} Coins</h2>
            <p className="mt-2 text-sm text-slate-400">
              Active codes: <strong>STUDENT25</strong> (25% off), <strong>WELCOME20</strong> (20% off),{" "}
              <strong>VELOCE500</strong> (₹500 off).
            </p>
          </section>
        )}

        {activeTab === "bookings" && (
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">My Bookings</h2>
            {myBookings.length === 0 ? (
              <p className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                No bookings yet.
              </p>
            ) : (
              myBookings.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5">
                  <div>
                    <h3 className="font-bold">{b.vehicleName} ({b.tier})</h3>
                    <p className="text-xs text-slate-400">{b.id} • {b.pickupDate} → {b.returnDate}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-emerald-400">₹{b.totalPrice.toLocaleString("en-IN")}</span>
                    <button onClick={() => handleDeleteBooking(b.id)} className="text-xs text-rose-400">
                      Cancel
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {activeTab === "admin" && (
          <section className="mx-auto max-w-3xl">
            {!adminUnlocked ? (
              <form onSubmit={handleUnlockAdmin} className="mx-auto max-w-sm space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-7 text-center">
                <h2 className="text-xl font-bold">Admin Console (PIN 2026)</h2>
                <input
                  type="password"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-center"
                />
                {pinError && <p className="text-xs text-rose-400">{pinError}</p>}
                <button className="w-full rounded-lg bg-sky-600 py-2.5 text-sm font-semibold text-white">
                  Unlock
                </button>
              </form>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                  <p className="text-xs text-slate-400">Revenue</p>
                  <p className="text-2xl font-bold text-emerald-400">₹{totalRevenue.toLocaleString("en-IN")}</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                  <p className="text-xs text-slate-400">Bookings</p>
                  <p className="text-2xl font-bold text-sky-400">{bookings.length}</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                  <p className="text-xs text-slate-400">Fleet Size</p>
                  <p className="text-2xl font-bold">{FLEET.length}</p>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">
                {lastBookingId ? "Confirmed" : `Step ${step}/4`} • {selectedVehicle.name}
              </h3>
              <button onClick={closeCheckout} className="text-slate-400">✕</button>
            </div>
            {lastBookingId ? (
              <div className="py-6 text-center">
                <p className="text-lg font-bold text-emerald-400">Booking {lastBookingId} Confirmed!</p>
                <p className="mt-2 text-sm text-amber-400">+{lastEarnedCoins} VeloceCoins earned.</p>
                <button
                  onClick={() => {
                    closeCheckout();
                    setActiveTab("bookings");
                  }}
                  className="mt-4 rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white"
                >
                  View Bookings
                </button>
              </div>
            ) : (
              <>
                {step === 1 && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                      />
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={insurance} onChange={() => setInsurance(!insurance)} />
                      Insurance (+₹{ADDON_PRICES.insurance}/day)
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={gps} onChange={() => setGps(!gps)} />
                      GPS (+₹{ADDON_PRICES.gps}/day)
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={childSeat} onChange={() => setChildSeat(!childSeat)} />
                      Child Seat (+₹{ADDON_PRICES.childSeat}/day)
                    </label>
                  </div>
                )}
                {step === 3 && (
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Driver Name"
                      value={driverName}
                      onChange={(e) => setDriverName(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={driverEmail}
                      onChange={(e) => setDriverEmail(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={driverPhone}
                      onChange={(e) => setDriverPhone(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                    />
                  </div>
                )}
                {step === 4 && (
                  <div className="space-y-3 text-sm">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="STUDENT25 / WELCOME20"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 uppercase"
                      />
                      <button type="button" onClick={handleApplyPromo} className="rounded-lg bg-slate-800 px-3 text-sky-400">
                        Apply
                      </button>
                    </div>
                    {promoMessage && <p className="text-xs text-emerald-400">{promoMessage}</p>}
                    <p>Subtotal: ₹{subTotal.toLocaleString("en-IN")}</p>
                    <p>Discount: -₹{discountAmount.toLocaleString("en-IN")}</p>
                    <p className="text-base font-bold text-emerald-400">
                      Final Total: ₹{finalTotal.toLocaleString("en-IN")}
                    </p>
                  </div>
                )}
                {formError && <p className="mt-2 text-xs text-rose-400">{formError}</p>}
                <div className="mt-5 flex justify-end gap-2">
                  {step > 1 && (
                    <button onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)} className="rounded-lg border border-slate-700 px-4 py-2 text-sm">
                      Back
                    </button>
                  )}
                  {step < 4 ? (
                    <button onClick={handleNextStep} className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white">
                      Continue
                    </button>
                  ) : (
                    <button onClick={handleConfirmBooking} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
                      Confirm Booking
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}