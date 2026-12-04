import { useMemo, useState } from "react";
import { openProductPage } from "@/lib/productNavigation";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Check, Clock3, Play, ShieldCheck, Sparkles, Watch } from "lucide-react";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

import CategoryProductStudio from "@/components/experience/CategoryProductStudio";
type WatchModel = { name: string; brand: string; family: string; image: string; note: string };

const models: WatchModel[] = [
  { name: "Apple Watch Ultra 3", brand: "Apple", family: "Ultra", image: "/images/aw.jpg", note: "Rugged titanium • GPS + Cellular" },
  { name: "Apple Watch Ultra 2", brand: "Apple", family: "Ultra", image: "/images/awa.jpg", note: "Titanium case • Adventure ready" },
  { name: "Apple Watch Series 11", brand: "Apple", family: "Series", image: "/images/watches.jpg", note: "Latest Series family" },
  { name: "Apple Watch Series 10", brand: "Apple", family: "Series", image: "/images/aw.jpg", note: "Slim design • Multiple finishes" },
  { name: "Apple Watch Series 9 / 8", brand: "Apple", family: "Series", image: "/images/awa.jpg", note: "Previous-generation Series" },
  { name: "Apple Watch SE", brand: "Apple", family: "SE", image: "/images/watches.jpg", note: "Everyday essentials" },
  { name: "Samsung Galaxy Watch Ultra", brand: "Samsung", family: "Ultra", image: "/images/sw.jpg", note: "Premium Galaxy wearable" },
  { name: "Samsung Galaxy Watch 8 / Classic", brand: "Samsung", family: "Series", image: "/images/sww.jpg", note: "Classic and modern designs" },
  { name: "Samsung Galaxy Watch 7 / 6", brand: "Samsung", family: "Series", image: "/images/sw.jpg", note: "Galaxy Watch family" },
  { name: "Google Pixel Watch 3 / 4", brand: "Google", family: "Series", image: "/images/fb.jpg", note: "Google smartwatch range" },
  { name: "Fitbit Sense / Versa", brand: "Fitbit", family: "Fitness", image: "/images/fb.jpg", note: "Fitness and wellness wearables" },
  { name: "Garmin Fenix / Forerunner", brand: "Garmin", family: "Fitness", image: "/images/pww.jpg", note: "Performance and outdoor watches" },
];

const brands = ["All", "Apple", "Samsung", "Google", "Fitbit", "Garmin"];

const SmartWatches = () => {
  const [brand, setBrand] = useState("All");
  const [selected, setSelected] = useState("");
  const visibleModels = useMemo(() => brand === "All" ? models : models.filter((m) => m.brand === brand), [brand]);

  const chooseModel = (name: string) => openProductPage("watches", name);

  return (
    <>
      <Helmet>
        <title>Sell Apple Watch & Smartwatches in Toronto & GTA | Road2Resell</title>
        <meta name="description" content="Request a quote for a used Apple Watch, Samsung Galaxy Watch, Garmin or other smartwatch in Toronto and the GTA." />
        <link rel="canonical" href="https://road2resell.ca/smart-watches" />
        <meta property="og:title" content="Sell Smartwatches | Road2Resell" />
        <meta property="og:description" content="Give your smartwatch a new chapter. Get a free quote from Road2Resell." />
        <meta property="og:url" content="https://road2resell.ca/smart-watches" />
      </Helmet>
      <style>{`
        @keyframes watchFloat { 0%,100% { transform: translateY(0) rotate(-5deg); } 50% { transform: translateY(-18px) rotate(2deg); } }
        @keyframes watchOrbit { from { transform: rotate(0deg) translateX(12px) rotate(0deg); } to { transform: rotate(360deg) translateX(12px) rotate(-360deg); } }
        @keyframes watchPulse { 0%,100% { opacity:.35; transform:scale(.92); } 50% { opacity:.75; transform:scale(1.08); } }
        @keyframes revealUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        .watch-float { animation: watchFloat 6s ease-in-out infinite; }
        .watch-orbit { animation: watchOrbit 22s linear infinite; }
        .watch-pulse { animation: watchPulse 5s ease-in-out infinite; }
        .watch-reveal { animation: revealUp .8s ease both; }
        .watch-card { transition: transform .35s ease, box-shadow .35s ease; }
        .watch-card:hover { transform: translateY(-8px); box-shadow: 0 24px 55px rgba(13,45,31,.12); }
        @media (prefers-reduced-motion: reduce) { .watch-float,.watch-orbit,.watch-pulse,.watch-reveal { animation:none !important; } .watch-card { transition:none; } }
      `}</style>

      <div className="min-h-screen bg-white text-[#17231d]">
        <Header />
        <CategoryProductStudio kind="watch" eyebrow="ROAD2RESELL PRODUCT LAB" title="Technology, down to the detail." description="Explore a smartwatch in 3D and discover official wearable product films." videoSearch="Apple Watch official product video Samsung Galaxy Watch official product video Garmin watch official" videoLabel="Apple, Samsung & Garmin films" />

        {/* Cinematic editorial hero */}
        <section className="relative isolate overflow-hidden bg-[#f4f6f2]">
          <div className="absolute -right-24 -top-28 h-[34rem] w-[34rem] rounded-full bg-[#dce9df] blur-3xl watch-pulse" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-white/80 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 pb-20 pt-16 md:grid-cols-[1.02fr_.98fr] md:py-24">
            <div className="watch-reveal relative z-10">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#cdd9cf] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-[#45614f]"><Sparkles size={14} /> Wearables, reimagined</div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[.24em] text-[#58715f]">Road2Resell · Smartwatches</p>
              <h1 className="max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-.055em] text-[#14231a] md:text-7xl">Sell smartwatches in <span className="text-[#668b70]">Toronto & GTA.</span></h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#647168]">Ready to move on from your smartwatch? Turn an Apple Watch, Galaxy Watch, Pixel Watch, Fitbit or Garmin into value — with a simple, no-obligation quote.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button onClick={() => document.getElementById("watch-models")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center gap-3 rounded-full bg-[#173d2a] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#28563b]">Explore models <ArrowDown size={16} /></button>
                <a href="tel:+19426603737" className="rounded-full border border-[#b9c8bc] bg-white/70 px-7 py-4 text-sm font-semibold text-[#234431] transition hover:bg-white">Talk to our team</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#66746a]"><span className="inline-flex items-center gap-2"><Check size={15} className="text-[#4b8058]" /> Free quote</span><span className="inline-flex items-center gap-2"><Check size={15} className="text-[#4b8058]" /> No obligation</span><span className="inline-flex items-center gap-2"><Check size={15} className="text-[#4b8058]" /> Multiple brands</span></div>
            </div>
            <div className="relative mx-auto flex min-h-[390px] w-full max-w-[570px] items-center justify-center md:min-h-[590px]">
              <div className="absolute h-[350px] w-[350px] rounded-full border border-[#cbd9ce] md:h-[470px] md:w-[470px]" />
              <div className="absolute h-[285px] w-[285px] rounded-full border border-dashed border-[#b7c9bb] md:h-[390px] md:w-[390px] watch-orbit" />
              <div className="absolute h-[240px] w-[240px] rounded-full bg-white/80 blur-2xl md:h-[340px] md:w-[340px]" />
              <img src="/images/aw.jpg" alt="Premium smartwatch" className="watch-float relative z-10 h-[300px] w-[300px] rounded-[2rem] object-cover shadow-[0_35px_80px_rgba(23,61,42,.2)] md:h-[410px] md:w-[410px]" />
              <div className="absolute bottom-8 left-0 z-20 rounded-2xl border border-white/70 bg-white/90 px-5 py-4 shadow-xl backdrop-blur"><div className="text-xs uppercase tracking-[.16em] text-[#7a897d]">Make room for</div><div className="mt-1 text-lg font-semibold text-[#173d2a]">What’s next.</div></div>
              <div className="absolute right-1 top-12 z-20 rounded-full bg-[#173d2a] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-lg">A better second life</div>
            </div>
          </div>
        </section>

        {/* Brand marquee */}
        <div className="overflow-hidden border-y border-[#e8eee9] bg-white py-5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-3 px-6 text-sm font-semibold tracking-[.18em] text-[#718076]"><span>APPLE</span><span>SAMSUNG</span><span>GOOGLE</span><span>FITBIT</span><span>GARMIN</span></div>
        </div>

        {/* Model browser */}
        <section id="watch-models" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-[#64816b]">Find your device</p><h2 className="text-4xl font-semibold tracking-[-.04em] text-[#17271d] md:text-5xl">A watch worth <span className="text-[#6e9277]">passing on.</span></h2><p className="mt-4 max-w-xl text-[#718076]">Choose your model to start a quote. Older generations and other models are welcome too.</p></div>
            <div className="flex flex-wrap gap-2">{brands.map((b) => <button key={b} onClick={() => setBrand(b)} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${brand === b ? "bg-[#173d2a] text-white" : "border border-[#dce5dd] bg-white text-[#53645a] hover:border-[#77947d]"}`}>{b}</button>)}</div>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleModels.map((m) => <button key={m.name} onClick={() => chooseModel(m.name)} className={`watch-card group overflow-hidden rounded-[1.6rem] border bg-white text-left ${selected === m.name ? "border-[#568364] ring-2 ring-[#dce9df]" : "border-[#e7ece8]"}`}>
              <div className="relative h-52 overflow-hidden bg-[#f3f6f3]"><img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-[#45634d]">{m.brand}</span></div>
              <div className="p-5"><div className="mb-2 text-xs font-semibold uppercase tracking-[.16em] text-[#91a096]">{m.family}</div><h3 className="text-lg font-semibold tracking-tight text-[#1b2b21]">{m.name}</h3><p className="mt-2 text-sm text-[#7b887f]">{m.note}</p><div className="mt-5 flex items-center justify-between border-t border-[#edf1ed] pt-4 text-sm font-semibold text-[#315b3e]"><span>{selected === m.name ? "Selected" : "Get a quote"}</span>{selected === m.name ? <Check size={17} /> : <ArrowRight size={17} className="transition group-hover:translate-x-1" />}</div></div>
            </button>)}
          </div>
          <p className="mt-8 text-center text-sm text-[#7b887f]">Don’t see your exact model? Select “Other smartwatch” in the quote form.</p>
        </section>

        {/* Video showcase */}
        <section className="bg-[#101b15] py-24 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-[#a6c2ac]">Watch the details</p><h2 className="text-4xl font-semibold tracking-[-.04em] md:text-5xl">Design in motion.</h2></div><p className="max-w-md text-sm leading-7 text-[#aab8ae]">Explore official product videos from Apple and Samsung. Videos are embedded from their YouTube channels and play on demand.</p></div>
            <div className="grid gap-7 lg:grid-cols-2">
              <article className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[.04]"><div className="aspect-video bg-black"><iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/gVFOOnecU5k?rel=0" title="Apple Watch Series 11 official video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><div className="p-6"><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-[#a8c6af]"><Play size={13} /> Apple · Official video</div><h3 className="mt-3 text-xl font-semibold">Apple Watch Series 11</h3><p className="mt-2 text-sm text-[#aab8ae]">A closer look at Apple’s latest watch experience.</p></div></article>
              <article className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[.04]"><div className="aspect-video bg-black"><iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/AJ0xX7QAy8k?rel=0" title="Samsung Galaxy Watch 8 official video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><div className="p-6"><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-[#a8c6af]"><Play size={13} /> Samsung India · Official video</div><h3 className="mt-3 text-xl font-semibold">Galaxy Watch 8</h3><p className="mt-2 text-sm text-[#aab8ae]">See the design and everyday features in motion.</p></div></article>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center"><p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-[#64816b]">Simple from start to finish</p><h2 className="text-4xl font-semibold tracking-[-.04em] md:text-5xl">A few steps. <span className="text-[#6e9277]">A fresh start.</span></h2></div>
          <div className="mt-14 grid gap-5 md:grid-cols-4">{[{n:"01",title:"Choose your watch",desc:"Select the brand and model or enter your own."},{n:"02",title:"Tell us its condition",desc:"Share the condition, size and connectivity."},{n:"03",title:"Receive your quote",desc:"Our team reviews the details and follows up."},{n:"04",title:"Complete the handover",desc:"If you accept, arrange the next steps with our team."}].map((s) => <div key={s.n} className="rounded-[1.5rem] border border-[#e7ede8] bg-[#f8faf8] p-7"><div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-[#e2ece4] text-sm font-bold text-[#315b3e]">{s.n}</div><h3 className="text-lg font-semibold text-[#1b2b21]">{s.title}</h3><p className="mt-3 text-sm leading-6 text-[#78867c]">{s.desc}</p></div>)}</div>
        </section>

        {/* Trust details */}
        <section className="bg-[#f4f7f4] py-20"><div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3"><div className="flex gap-4"><ShieldCheck className="mt-1 shrink-0 text-[#54805e]" /><div><h3 className="font-semibold">Honest condition details</h3><p className="mt-2 text-sm leading-6 text-[#748177]">Mention scratches, cracks, battery issues or faults clearly so the quote review starts with the right information.</p></div></div><div className="flex gap-4"><Watch className="mt-1 shrink-0 text-[#54805e]" /><div><h3 className="font-semibold">Include the essentials</h3><p className="mt-2 text-sm leading-6 text-[#748177]">Tell us whether the original band, charger, box or extra straps are included.</p></div></div><div className="flex gap-4"><Clock3 className="mt-1 shrink-0 text-[#54805e]" /><div><h3 className="font-semibold">Prepare before handover</h3><p className="mt-2 text-sm leading-6 text-[#748177]">Back up what you need, unpair the watch and remove account or activation locks before completing a sale.</p></div></div></div></section>

        <div id="watch-quote" className="scroll-mt-10"><QuoteFormSection selectedConsole={selected || "Other smartwatch"} /></div>
        <LocalSEOSection device="smartwatches" intro={"Request a quote for an Apple Watch, Samsung Galaxy Watch, Garmin or other supported wearable. Include its size, connectivity, condition and accessories."} whatWeReview={["Exact model, size and connectivity", "Screen, case and sensor condition", "Battery and charging performance", "Band, charger and activation lock"]} faqs={[["Can I sell an Apple Watch with a worn band?", "Yes. Describe the band and watch condition and include any spare bands."], ["Should I unpair my watch?", "Unpair it from your phone and remove activation locks using the manufacturer's instructions."], ["Do you accept GPS + Cellular models?", "Include the exact connectivity version and model number in your request."], ["What if the battery does not last long?", "Disclose the battery performance and any service warnings."]]} />
      <Footer />
      </div>
    </>
  );
};

export default SmartWatches;
