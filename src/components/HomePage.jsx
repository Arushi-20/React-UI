import { useEffect, useState } from "react";
import Navbar from "./Navbar";

// Each slide can be replaced with your own image URL and message.
const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",
    eyebrow: "Work, reimagined",
    title: "Build a workspace your team loves.",
    text: "Bring clarity, focus, and momentum to every project in one beautiful place.",
  },
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85",
    eyebrow: "Collaboration without friction",
    title: "Move from idea to impact together.",
    text: "Give every great idea the space and structure it needs to grow.",
  },
  {
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1800&q=85",
    eyebrow: "Made for momentum",
    title: "Make progress feel effortless.",
    text: "Simple tools, thoughtful workflows, and a view of what matters most.",
  },
];

const FEATURES = [
  { icon: "✦", title: "Thoughtful by default", text: "A calm, focused interface that makes the important work feel lighter." },
  { icon: "↗", title: "Built to move fast", text: "Keep teams aligned with simple workflows that scale with your ambition." },
  { icon: "◎", title: "One shared source", text: "Keep plans, progress, and conversations connected in one place." },
];

function ArrowIcon({ direction = "right" }) {
  return (
    <svg className={`h-5 w-5 ${direction === "left" ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ImageSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  function showPreviousSlide() {
    setActiveSlide((current) => (current - 1 + SLIDES.length) % SLIDES.length);
  }

  function showNextSlide() {
    setActiveSlide((current) => (current + 1) % SLIDES.length);
  }

  // Pause the automatic change when the user moves to another browser tab.
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) showNextSlide();
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="bg-slate-950 px-5 py-8 sm:px-8 sm:py-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-900 shadow-2xl shadow-indigo-950/30">
        {SLIDES.map((slide, index) => (
          <article
            key={slide.title}
            aria-hidden={activeSlide !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${activeSlide === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <img src={slide.image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-transparent" />
          </article>
        ))}

        <div className="relative flex min-h-[560px] items-end px-7 py-10 sm:min-h-[620px] sm:px-14 sm:py-14 lg:px-20">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">{SLIDES[activeSlide].eyebrow}</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{SLIDES[activeSlide].title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">{SLIDES[activeSlide].text}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#get-started" className="rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:bg-indigo-100">Start for free</a>
              <a href="#features" className="rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Explore features</a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-7 flex items-center gap-3 sm:bottom-10 sm:right-10">
          <button type="button" onClick={showPreviousSlide} className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-slate-900/50 text-white backdrop-blur transition hover:bg-white hover:text-slate-900" aria-label="Previous slide">
            <ArrowIcon direction="left" />
          </button>
          <button type="button" onClick={showNextSlide} className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-slate-900/50 text-white backdrop-blur transition hover:bg-white hover:text-slate-900" aria-label="Next slide">
            <ArrowIcon />
          </button>
        </div>

        <div className="absolute left-7 top-8 flex gap-2 sm:left-10 sm:top-10">
          {SLIDES.map((slide, index) => (
            <button key={slide.title} type="button" onClick={() => setActiveSlide(index)} className={`h-2 rounded-full transition-all ${index === activeSlide ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`} aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <ImageSlider />
        <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Designed for better work</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">Everything you need to make meaningful progress.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-100/50">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-100 text-lg font-bold text-indigo-700">{feature.icon}</span>
                <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="get-started" className="bg-indigo-600 px-5 py-20 text-center text-white sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-200">Ready when you are</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">A more focused way to do great work.</h2>
          <a href="#home" className="mt-8 inline-block rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:-translate-y-0.5 hover:bg-indigo-50">Get started today</a>
        </section>
      </main>
    </div>
  );
}




// import { useState } from "react";
// import {
//   CloudRain,
//   CloudSun,
//   Droplets,
//   MapPin,
//   Navigation,
//   Search,
//   Sun,
//   Sunrise,
//   Sunset,
//   Wind,
// } from "lucide-react";
// import Navbar from "./Navbar";

// const HOURLY_FORECAST = [
//   { time: "Now", temp: "28°", icon: Sun },
//   { time: "1 PM", temp: "29°", icon: Sun },
//   { time: "2 PM", temp: "28°", icon: CloudSun },
//   { time: "3 PM", temp: "27°", icon: CloudSun },
//   { time: "4 PM", temp: "26°", icon: CloudRain },
//   { time: "5 PM", temp: "25°", icon: CloudRain },
// ];

// const WEEKLY_FORECAST = [
//   { day: "Today", icon: Sun, high: "29°", low: "22°" },
//   { day: "Thursday", icon: CloudSun, high: "28°", low: "21°" },
//   { day: "Friday", icon: CloudRain, high: "26°", low: "20°" },
//   { day: "Saturday", icon: CloudSun, high: "27°", low: "21°" },
//   { day: "Sunday", icon: Sun, high: "30°", low: "23°" },
// ];

// function WeatherIcon({ icon: Icon, className = "" }) {
//   return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
// }

// export default function HomePage() {
//   const [searchValue, setSearchValue] = useState("");
//   const [location, setLocation] = useState("New Delhi, India");

//   function handleSearch(event) {
//     event.preventDefault();
//     const city = searchValue.trim();
//     if (city) {
//       setLocation(city);
//       setSearchValue("");
//     }
//   }

//   return (
//     <div className="min-h-screen overflow-hidden bg-[#07192b] text-white">
//       <Navbar />

//       <main id="home" className="relative px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
//         <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.22),transparent_32%),radial-gradient(circle_at_82%_0%,rgba(59,130,246,0.25),transparent_30%)]" />

//         <section className="relative mx-auto max-w-7xl">
//           <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
//             <div>
//               <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Your local weather</p>
//               <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Good afternoon, Arushi.</h1>
//               <p className="mt-3 flex items-center gap-2 text-slate-300"><MapPin className="h-4 w-4 text-cyan-300" /> {location}</p>
//             </div>

//             <form onSubmit={handleSearch} className="flex w-full max-w-md items-center rounded-xl border border-white/15 bg-white/10 p-1.5 shadow-xl backdrop-blur md:w-96">
//               <label htmlFor="city-search" className="sr-only">Search city</label>
//               <Search className="ml-3 h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
//               <input id="city-search" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search a city" className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400" />
//               <button type="submit" className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">Search</button>
//             </form>
//           </div>

//           <div className="mt-10 grid gap-6 lg:grid-cols-[1.45fr_0.85fr]">
//             <section id="weather" className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-cyan-500/30 via-blue-600/30 to-indigo-950/60 p-7 shadow-2xl shadow-cyan-950/20 sm:p-10">
//               <div className="absolute -right-12 -top-14 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl" />
//               <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
//                 <div>
//                   <p className="text-sm font-semibold text-cyan-100">Wednesday, 12 August</p>
//                   <div className="mt-4 flex items-center gap-5">
//                     <WeatherIcon icon={Sun} className="h-20 w-20 text-yellow-300 drop-shadow-[0_0_22px_rgba(253,224,71,0.45)]" />
//                     <p className="text-7xl font-light tracking-tighter">28°</p>
//                   </div>
//                   <p className="mt-4 text-lg font-medium">Clear skies <span className="text-cyan-100/75">• Feels like 30°</span></p>
//                 </div>
//                 <div className="grid grid-cols-2 gap-x-8 gap-y-5 rounded-2xl border border-white/15 bg-slate-950/20 p-5 text-sm backdrop-blur-sm">
//                   <div><p className="text-cyan-100/70">Humidity</p><p className="mt-1 font-bold">62%</p></div>
//                   <div><p className="text-cyan-100/70">Wind</p><p className="mt-1 font-bold">12 km/h</p></div>
//                   <div><p className="text-cyan-100/70">Visibility</p><p className="mt-1 font-bold">10 km</p></div>
//                   <div><p className="text-cyan-100/70">UV index</p><p className="mt-1 font-bold">6 High</p></div>
//                 </div>
//               </div>

//               <div className="relative mt-10 border-t border-white/15 pt-7">
//                 <div className="mb-5 flex items-center justify-between"><h2 className="font-bold">Today’s forecast</h2><span className="text-sm text-cyan-100/75">Updated a few minutes ago</span></div>
//                 <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
//                   {HOURLY_FORECAST.map((hour) => (
//                     <div key={hour.time} className="rounded-2xl bg-white/10 px-3 py-4 text-center backdrop-blur-sm">
//                       <p className="text-xs text-cyan-100/75">{hour.time}</p>
//                       <WeatherIcon icon={hour.icon} className="mx-auto my-3 h-7 w-7 text-yellow-200" />
//                       <p className="font-bold">{hour.temp}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </section>

//             <section id="forecast" className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-xl backdrop-blur sm:p-8">
//               <div className="flex items-center justify-between"><h2 className="text-xl font-bold">5-day forecast</h2><button className="text-sm font-semibold text-cyan-300 hover:text-cyan-100">View details</button></div>
//               <div className="mt-5 divide-y divide-white/10">
//                 {WEEKLY_FORECAST.map((day) => (
//                   <div key={day.day} className="flex items-center justify-between py-4">
//                     <p className="w-24 text-sm font-medium text-slate-200">{day.day}</p>
//                     <WeatherIcon icon={day.icon} className="h-6 w-6 text-yellow-200" />
//                     <div className="ml-5 flex gap-3 text-sm"><span className="font-bold">{day.high}</span><span className="text-slate-400">{day.low}</span></div>
//                   </div>
//                 ))}
//               </div>
//             </section>
//           </div>

//           <section id="map" className="mt-6 grid gap-6 md:grid-cols-3">
//             <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur"><div className="flex items-center gap-3 text-cyan-300"><Wind className="h-6 w-6" /><h2 className="font-bold text-white">Wind</h2></div><p className="mt-5 text-3xl font-light">12 <span className="text-base text-slate-400">km/h</span></p><p className="mt-2 text-sm text-slate-300">Gentle wind from the west</p></article>
//             <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur"><div className="flex items-center gap-3 text-cyan-300"><Droplets className="h-6 w-6" /><h2 className="font-bold text-white">Precipitation</h2></div><p className="mt-5 text-3xl font-light">0 <span className="text-base text-slate-400">%</span></p><p className="mt-2 text-sm text-slate-300">No rain expected today</p></article>
//             <article id="about" className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur"><div className="flex items-center gap-3 text-cyan-300"><Sunrise className="h-6 w-6" /><h2 className="font-bold text-white">Daylight</h2></div><div className="mt-5 flex items-center justify-between text-sm"><span><Sunrise className="mb-1 h-5 w-5 text-yellow-200" />6:02 AM</span><span className="text-slate-400">13h 18m</span><span><Sunset className="mb-1 h-5 w-5 text-orange-300" />7:20 PM</span></div></article>
//           </section>

//           <section className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl border border-cyan-300/20 bg-cyan-400/10 px-7 py-8 sm:flex-row">
//             <div><h2 className="text-xl font-bold">Plan better with Atmos Pro</h2><p className="mt-1 text-slate-300">Unlock extended forecasts, live maps, and instant alerts.</p></div>
//             <a href="/products" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">Explore plans <Navigation className="h-4 w-4" /></a>
//           </section>
//         </section>
//       </main>
//     </div>
//   );
// }
