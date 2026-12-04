import { useMemo, useState } from "react";
import { openProductPage } from "@/lib/productNavigation";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Aperture, Check, ChevronRight, CircleHelp, Clock3, ShieldCheck, Sparkles, Wind } from "lucide-react";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

import CategoryProductStudio from "@/components/experience/CategoryProductStudio";
type DroneModel = { name: string; brand: string; family: string; note: string; image: string };

const models: DroneModel[] = [
  { name: "DJI Mini 4 Pro", brand: "DJI", family: "Mini", note: "Compact creator drone with advanced obstacle sensing", image: "/images/dji.jpg" },
  { name: "DJI Mini 3 Pro", brand: "DJI", family: "Mini", note: "Lightweight aerial camera", image: "/images/dji2.jpg" },
  { name: "DJI Mini 3", brand: "DJI", family: "Mini", note: "Foldable everyday drone", image: "/images/drones.jpg" },
  { name: "DJI Mini 2 SE", brand: "DJI", family: "Mini", note: "Entry-level compact drone", image: "/images/dji.jpg" },
  { name: "DJI Air 3S", brand: "DJI", family: "Camera", note: "Dual-camera aerial platform", image: "/images/dji2.jpg" },
  { name: "DJI Air 3", brand: "DJI", family: "Camera", note: "Dual-camera creator drone", image: "/images/drones.jpg" },
  { name: "DJI Mavic 3 Pro", brand: "DJI", family: "Professional", note: "Flagship multi-camera drone", image: "/images/dji.jpg" },
  { name: "DJI Mavic 3 Classic", brand: "DJI", family: "Professional", note: "Professional aerial imaging", image: "/images/dji2.jpg" },
  { name: "DJI Avata 2", brand: "DJI", family: "FPV", note: "Immersive FPV flight experience", image: "/images/drones.jpg" },
  { name: "DJI FPV", brand: "DJI", family: "FPV", note: "First-person-view drone", image: "/images/dji.jpg" },
  { name: "Autel EVO Lite+", brand: "Autel", family: "Camera", note: "Aerial photography drone", image: "/images/dji2.jpg" },
  { name: "Autel EVO Nano+", brand: "Autel", family: "Mini", note: "Compact camera drone", image: "/images/drones.jpg" },
  { name: "HoverAir X1", brand: "HoverAir", family: "Self-flying", note: "Pocket-sized self-flying camera", image: "/images/dji.jpg" },
  { name: "Potensic ATOM 4K", brand: "Potensic", family: "Camera", note: "Foldable 4K camera drone", image: "/images/drones.jpg" },
];

const filters = ["All drones", "DJI", "Autel", "HoverAir", "Potensic"];
const Drones = () => {
  const [activeBrand, setActiveBrand] = useState("All drones");
  const [selected, setSelected] = useState("");
  const visibleModels = useMemo(() => activeBrand === "All drones" ? models : models.filter((m) => m.brand === activeBrand), [activeBrand]);
  const chooseModel = (name: string) => openProductPage("drones", name);
  const scrollToModels = () => document.getElementById("drone-models")?.scrollIntoView({ behavior: "smooth" });

  return <>
    <Helmet>
      <title>Sell DJI Drones in Toronto & GTA | Road2Resell</title>
      <meta name="description" content="Request a quote for a used DJI, Autel or other camera drone in Toronto and the GTA. Include model, battery count, controller and condition." />
      <meta name="keywords" content="sell DJI drone, sell drone for cash, sell Autel drone, sell camera drone, sell FPV drone" />
      <link rel="canonical" href="https://road2resell.ca/drones" />
      <meta property="og:title" content="Sell Drones for Cash | Road2Resell" />
      <meta property="og:description" content="Give your drone a new flight. Get a simple quote for your DJI and other drone gear." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://road2resell.ca/drones" />
    </Helmet>
    <div className="min-h-screen bg-white text-[#171b19]"><Header />
        <CategoryProductStudio kind="drone" eyebrow="ROAD2RESELL PRODUCT LAB" title="A new perspective, from every angle." description="Explore a 3D drone illustration and discover official flight footage and product demonstrations." videoSearch="DJI official drone product video Mini 4 Pro Air 3S Mavic official" videoLabel="DJI & drone product films" />
      <section className="relative overflow-hidden bg-[#f3f6f2]">
        <div className="absolute -right-20 -top-28 h-[520px] w-[520px] rounded-full bg-[#d8e6da] blur-3xl opacity-80" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[0.95fr_1.05fr] md:py-24">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7e2d8] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315d40]"><Wind size={14} /> The drone collection</div>
            <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">Sell drones in Toronto<br /><span className="text-[#3f7650]">& the GTA.</span></h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-[#66716a] md:text-lg">Turn your drone, controller and flight accessories into value. Choose your model, tell us its condition and request a straightforward quote—without the hassle of listing it yourself.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3"><button onClick={scrollToModels} className="inline-flex items-center gap-3 rounded-full bg-[#183c29] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#28563a]">Explore drones <ArrowDown size={16} /></button><a href="tel:+19426603737" className="rounded-full border border-[#cbd6cd] bg-white px-7 py-4 text-sm font-semibold text-[#244a31] transition hover:border-[#244a31]">Talk to our team</a></div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#68736c]"><span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> Free quote</span><span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> No obligation</span><span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> Simple handoff</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-2xl"><div className="absolute inset-8 rounded-[2.5rem] bg-[#dce8dd] blur-2xl" /><div className="relative overflow-hidden rounded-[2rem] bg-[#e7ece7] shadow-[0_35px_90px_-45px_rgba(20,48,30,0.45)]"><img src="/images/drones.jpg" alt="Camera drone ready for flight" className="h-[340px] w-full object-cover sm:h-[470px]" /><div className="absolute inset-0 bg-gradient-to-t from-[#101a13]/55 via-transparent to-transparent" /><div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white"><div><p className="text-xs uppercase tracking-[0.2em] text-white/75">Pass it forward</p><p className="mt-1 text-2xl font-semibold tracking-tight">The sky is still the limit.</p></div><div className="rounded-full border border-white/40 bg-white/15 p-3 backdrop-blur"><Aperture size={22} /></div></div></div></div>
        </div>
      </section>

      <section id="drone-models" className="scroll-mt-20 mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#54815f]">Find your aircraft</p><h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">What are you <span className="text-[#3f7650]">flying?</span></h2><p className="mt-4 max-w-xl text-[#68736c]">Choose your drone below to start a quote. Don't see your exact model? Select the closest family and add the details in the form.</p></div><span className="text-sm text-[#7b857e]">{visibleModels.length} models shown</span></div>
        <div className="mt-9 flex flex-wrap gap-2">{filters.map((filter) => <button key={filter} onClick={() => setActiveBrand(filter)} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeBrand === filter ? "bg-[#183c29] text-white" : "border border-[#dce3dd] bg-white text-[#526057] hover:border-[#71917a]"}`}>{filter}</button>)}</div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visibleModels.map((model) => <button key={model.name} onClick={() => chooseModel(model.name)} className={`group overflow-hidden rounded-[1.5rem] border bg-white text-left transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_-35px_rgba(20,48,30,0.45)] ${selected === model.name ? "border-[#3f7650] ring-2 ring-[#3f7650]/20" : "border-[#e7ece7]"}`}><div className="relative h-48 overflow-hidden bg-[#f1f4f0]"><img src={model.image} alt={model.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#315d40]">{model.brand}</div><div className="absolute bottom-3 right-3 rounded-full bg-white/90 p-2 text-[#315d40] shadow-sm"><ArrowRight size={16} /></div></div><div className="p-5"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#829087]">{model.family} series</p><h3 className="mt-2 text-lg font-semibold tracking-tight text-[#202923]">{model.name}</h3><p className="mt-2 min-h-10 text-sm leading-5 text-[#758078]">{model.note}</p><div className="mt-5 flex items-center justify-between border-t border-[#edf0ed] pt-4 text-sm font-semibold text-[#315d40]"><span>{selected === model.name ? "Selected" : "Get a quote"}</span><ChevronRight size={17} /></div></div></button>)}</div>
      </section>

      <section className="bg-[#f5f7f4] py-20"><div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#54815f]">More than the drone</p><h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em]">Include the gear that <span className="text-[#3f7650]">keeps you flying.</span></h2><p className="mt-5 leading-7 text-[#68736c]">Controllers, batteries, charging hubs, carrying cases, propellers and compatible accessories can all help us understand the complete kit you're selling. Add these details when you request your quote.</p><div className="mt-7 grid grid-cols-2 gap-3">{["Remote controllers", "Extra batteries", "Charging hubs", "ND filter sets", "Carrying cases", "Propellers & spares"].map((item) => <div key={item} className="flex items-center gap-2 rounded-xl border border-[#e1e8e1] bg-white px-4 py-3 text-sm font-medium text-[#425047]"><Check size={15} className="shrink-0 text-[#54815f]" />{item}</div>)}</div></div><div className="relative overflow-hidden rounded-[2rem] bg-[#e5ebe5]"><img src="/images/dji2.jpg" alt="Drone and flight equipment" loading="lazy" className="h-[360px] w-full object-cover md:h-[440px]" /><div className="absolute inset-0 bg-gradient-to-t from-[#122017]/45 to-transparent" /><div className="absolute bottom-6 left-6 text-white"><p className="text-xs uppercase tracking-[0.18em] text-white/75">The complete kit</p><p className="mt-1 text-2xl font-semibold">Every part tells the story.</p></div></div></div></section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#54815f]">A smooth landing</p><h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em]">A better way to <span className="text-[#3f7650]">resell.</span></h2></div><div className="mt-12 grid gap-8 md:grid-cols-4">{[{n:"01",title:"Choose your model",desc:"Select your drone and share its condition."},{n:"02",title:"Receive your quote",desc:"Our team reviews the details and follows up."},{n:"03",title:"Arrange handoff",desc:"Confirm the convenient next step with our team."},{n:"04",title:"Get paid",desc:"Payment follows inspection and acceptance."}].map((s) => <div key={s.n} className="border-t border-[#dce5dd] pt-5"><p className="text-3xl font-semibold tracking-tight text-[#5b8966]">{s.n}</p><h3 className="mt-5 text-lg font-semibold">{s.title}</h3><p className="mt-2 text-sm leading-6 text-[#778179]">{s.desc}</p></div>)}</div></section>

      <section className="bg-[#f5f7f4] py-20"><div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#54815f]">Before you sell</p><h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em]">A few things to <span className="text-[#3f7650]">check.</span></h2><p className="mt-4 leading-7 text-[#68736c]">A little preparation makes the handoff easier and helps us assess your drone accurately.</p></div><div className="grid gap-3 sm:grid-cols-2">{[{icon:ShieldCheck,title:"Unbind your account",desc:"Remove device binding and sign out of associated accounts."},{icon:Check,title:"Check the condition",desc:"Mention crashes, repairs, damage or any flight issues."},{icon:Clock3,title:"Gather accessories",desc:"Include controllers, batteries and original chargers."},{icon:Sparkles,title:"Back up your media",desc:"Save footage and remove personal memory cards."}].map((x) => <div key={x.title} className="rounded-2xl border border-[#e2e9e2] bg-white p-5"><x.icon size={20} className="text-[#54815f]"/><h3 className="mt-4 font-semibold">{x.title}</h3><p className="mt-2 text-sm leading-6 text-[#778179]">{x.desc}</p></div>)}</div></div></section>

      <section id="drone-quote" className="scroll-mt-20 mx-auto max-w-5xl px-6 py-20"><div className="mb-8 text-center"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#54815f]">Your next step</p><h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em]">Let's talk <span className="text-[#3f7650]">drone value.</span></h2><p className="mt-3 text-[#758078]">{selected ? `You've selected ${selected}. Complete the form to request your quote.` : "Tell us what you're selling and we'll take it from there."}</p></div><QuoteFormSection selectedConsole={selected} /></section>

      <section className="border-t border-[#edf0ed] py-16"><div className="mx-auto max-w-4xl px-6"><div className="mb-8 text-center"><CircleHelp className="mx-auto text-[#54815f]" size={25}/><h2 className="mt-3 text-3xl font-semibold tracking-tight">A few flight-path FAQs</h2></div><div className="divide-y divide-[#e8ede8]">{[{q:"Do you buy drones that have been used?",a:"Yes. Share the model and an honest description of its condition so our team can review it."},{q:"Can I sell a drone without its original box?",a:"You can still request a quote. Mention which accessories and original items are included."},{q:"Do you accept damaged drones?",a:"Tell us about the damage or fault in your quote request. Acceptance depends on the model and its condition."},{q:"What happens after I submit the form?",a:"The team can review your details and contact you to discuss the next steps and any inspection requirements."}].map((f) => <details key={f.q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-[#29342d]">{f.q}<ChevronRight size={18} className="shrink-0 text-[#54815f] transition group-open:rotate-90"/></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-[#748078]">{f.a}</p></details>)}</div></div></section>
      <LocalSEOSection device="drones" intro={"Request a quote for selected camera drones and other UAV equipment. Include the exact model, battery count, controller, camera or gimbal condition and any crash history."} whatWeReview={["Drone model and flight condition", "Battery health and number of batteries", "Camera, gimbal and sensors", "Controller, charger and case"]} faqs={[["Can I sell a drone with one battery?", "List the number and condition of all included batteries and accessories."], ["Do you accept drones with crash damage?", "You can submit details, but disclose all damage and flight or gimbal issues."], ["Should I unbind my drone account?", "Follow the manufacturer's transfer and account-unbinding steps before handover."], ["Can I include extra propellers and a case?", "Yes. List all accessories included in the sale."]]} />
      <Footer />
    </div>
  </>;
};
export default Drones;
