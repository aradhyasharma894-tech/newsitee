import { useMemo, useState } from "react";
import { openProductPage } from "@/lib/productNavigation";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

import CategoryProductStudio from "@/components/experience/CategoryProductStudio";
type Device = { name: string; family: "PlayStation" | "Xbox" | "Nintendo" | "Handheld"; detail: string; image: string; tag?: string };

const devices: Device[] = [
  { name: "PlayStation 5 Disc Edition", family: "PlayStation", detail: "PS5 with disc drive", image: "/images/ps5.jpg", tag: "Popular" },
  { name: "PlayStation 5 Digital Edition", family: "PlayStation", detail: "Digital-only PS5", image: "/images/ps55.jpg" },
  { name: "PlayStation 5 Slim", family: "PlayStation", detail: "Slim Disc or Digital model", image: "/images/ps5.jpg" },
  { name: "PlayStation 4 / PS4 Pro", family: "PlayStation", detail: "PS4, Slim or Pro", image: "/images/ps55.jpg" },
  { name: "Xbox Series X", family: "Xbox", detail: "Series X console", image: "/images/xbox.jpg", tag: "Popular" },
  { name: "Xbox Series S", family: "Xbox", detail: "Series S console", image: "/images/xbox.jpg" },
  { name: "Xbox One / One X", family: "Xbox", detail: "Xbox One family", image: "/images/xbox.jpg" },
  { name: "Nintendo Switch OLED", family: "Nintendo", detail: "OLED model", image: "/images/nintendo.jpg", tag: "Popular" },
  { name: "Nintendo Switch", family: "Nintendo", detail: "Standard model", image: "/images/nintendo.jpg" },
  { name: "Nintendo Switch Lite", family: "Nintendo", detail: "Handheld-only model", image: "/images/nintendo.jpg" },
  { name: "Steam Deck", family: "Handheld", detail: "LCD or OLED model", image: "/images/hg.jpg" },
  { name: "ROG Ally / Other Handheld", family: "Handheld", detail: "Tell us the exact model", image: "/images/hg.jpg" },
];

const filters = ["All systems", "PlayStation", "Xbox", "Nintendo", "Handheld"] as const;

const GamingConsoles = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All systems");
  const [selected, setSelected] = useState("");
  const [condition, setCondition] = useState("Good — fully functional");
  const filteredDevices = useMemo(
    () => activeFilter === "All systems" ? devices : devices.filter((device) => device.family === activeFilter),
    [activeFilter],
  );

  const scrollToForm = (model?: string) => {
    if (model) setSelected(model);
    window.setTimeout(() => document.getElementById("gaming-quote")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  return (
    <>
      <Helmet>
        <title>Sell PS5, Xbox & Nintendo Consoles in Toronto & GTA | Road2Resell</title>
        <meta name="description" content="Request a quote for used PlayStation, Xbox and Nintendo consoles in Toronto and the GTA. Include edition, condition and accessories." />
        <link rel="canonical" href="https://road2resell.ca/gaming-consoles" />
        <meta property="og:title" content="Sell Gaming Consoles | Road2Resell" />
        <meta property="og:description" content="Choose your console, share its condition and request a free quote." />
        <meta property="og:image" content="https://road2resell.ca/images/ps5.jpg" />
      </Helmet>
      <div className="min-h-screen bg-white text-[#171a18]">
        <Header />
        <CategoryProductStudio kind="gaming" eyebrow="ROAD2RESELL PRODUCT LAB" title="Built for play. Ready for the next level." description="Rotate an interactive gaming setup and explore console product films from the makers." videoSearch="PlayStation 5 official console reveal Xbox Series X official product video Nintendo Switch official trailer" videoLabel="PlayStation, Xbox & Nintendo films" />

        <section className="relative overflow-hidden bg-[#101713] text-white">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 75% 40%, #77c69a 0, transparent 32%), radial-gradient(circle at 15% 100%, #315c43 0, transparent 38%)" }} />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[1.05fr_.95fr] md:py-24">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-[#b8e4c7]">Road2Resell · Gaming</p>
              <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Sell gaming consoles in <span className="text-[#9bd4ad]">Toronto & GTA.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">Ready to part with a console you no longer play? Select your system, tell us its condition and request a no-obligation quote. We serve Toronto and the GTA.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => scrollToForm()} className="rounded-full bg-[#a7d9b6] px-7 py-3.5 text-sm font-bold text-[#102017] transition hover:bg-white">Get a free quote <span aria-hidden>↗</span></button>
                <a href="#systems" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">Explore systems</a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-xs font-medium text-white/55"><span>01 / Choose your model</span><span>02 / Share its condition</span><span>03 / Get your quote</span></div>
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-8 rounded-full bg-[#a7d9b6]/10 blur-3xl" />
              <img src="/images/ps5.jpg" alt="PlayStation gaming console" className="relative aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl shadow-black/40" />
              <div className="absolute -bottom-4 left-5 rounded-2xl border border-white/10 bg-[#202a23]/90 px-5 py-4 shadow-xl backdrop-blur"><p className="text-[10px] uppercase tracking-[.2em] text-[#a7d9b6]">Trade your console</p><p className="mt-1 text-sm font-semibold">Make room for what’s next.</p></div>
            </div>
          </div>
        </section>

        <section id="systems" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#528568]">Find your system</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">What are you selling?</h2><p className="mt-4 max-w-xl text-base leading-7 text-gray-500">Choose the closest match below. Selecting a model will carry it into your quote request.</p></div>
            <span className="text-sm text-gray-400">12 model options · 4 categories</span>
          </div>
          <div className="mt-10 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter gaming systems">
            {filters.map((filter) => <button key={filter} role="tab" aria-selected={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeFilter === filter ? "bg-[#183c29] text-white" : "bg-[#f3f5f3] text-gray-600 hover:bg-[#e8eee9]"}`}>{filter}</button>)}
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDevices.map((device, index) => (
              <button key={device.name} onClick={() => openProductPage("gaming", device.name)} className="group overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white text-left transition duration-300 hover:-translate-y-1 hover:border-[#9bc8a8] hover:shadow-xl hover:shadow-[#183c29]/[.08]">
                <div className="relative overflow-hidden bg-[#f2f4f2]"><img src={device.image} alt={device.name} loading={index < 3 ? "eager" : "lazy"} className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.04]" />{device.tag && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#28573a] backdrop-blur">{device.tag}</span>}<span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-lg text-[#183c29] shadow transition group-hover:bg-[#183c29] group-hover:text-white">↗</span></div>
                <div className="p-6"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#64816d]">{device.family}</p><h3 className="mt-2 text-lg font-semibold tracking-tight">{device.name}</h3><p className="mt-1 text-sm text-gray-500">{device.detail}</p><p className="mt-5 text-sm font-bold text-[#28573a]">Select this model <span className="ml-1 transition group-hover:ml-2">→</span></p></div>
              </button>
            ))}
          </div>
        </section>

        <section className="bg-[#f4f6f4] py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
            <div className="overflow-hidden rounded-[2rem]"><img src="/images/xbox.jpg" alt="Xbox gaming console" loading="lazy" className="aspect-[5/4] w-full object-cover" /></div>
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#528568]">A straightforward process</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Three steps. No guesswork.</h2><div className="mt-9 space-y-7">{[{ n: "01", title: "Tell us what you have", body: "Choose your console and share its model, condition and included accessories." }, { n: "02", title: "We review your details", body: "Our team reviews the information and follows up with your quote." }, { n: "03", title: "Arrange the handoff", body: "If you accept the offer, we coordinate the next steps and verify the console." }].map((step) => <div key={step.n} className="flex gap-5"><span className="pt-1 text-sm font-bold text-[#528568]">{step.n}</span><div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 max-w-md text-sm leading-6 text-gray-500">{step.body}</p></div></div>)}</div></div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20 text-center md:py-24"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#528568]">Before you request a quote</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A few details help us get it right.</h2><div className="mt-10 grid gap-4 text-left sm:grid-cols-3">{[{ title: "Console condition", body: "Let us know about scratches, faults, repairs or anything that affects performance." }, { title: "What’s included", body: "Mention controllers, power cables, docks, games and original packaging." }, { title: "Account & device status", body: "Sign out of accounts and remove activation locks before completing a sale." }].map((item) => <div key={item.title} className="rounded-2xl border border-gray-200 p-6"><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-gray-500">{item.body}</p></div>)}</div></section>

        <section id="gaming-quote" className="scroll-mt-20 bg-[#f4f6f4] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 rounded-2xl border border-[#d9e5dc] bg-white p-5 sm:flex sm:items-center sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#528568]">Your selected device</p><p className="mt-1 text-lg font-semibold">{selected || "Choose a model above"}</p></div>{selected && <button onClick={() => setSelected("")} className="mt-3 text-sm font-semibold text-[#28573a] underline underline-offset-4 sm:mt-0">Change selection</button>}</div>
            <div className="mb-6"><label htmlFor="gaming-condition" className="mb-2 block text-sm font-semibold">How would you describe its condition?</label><select id="gaming-condition" value={condition} onChange={(event) => setCondition(event.target.value)} className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#528568] sm:max-w-sm"><option>Good — fully functional</option><option>Like new — minimal signs of use</option><option>Fair — visible wear, works properly</option><option>Damaged / not fully functional</option><option>Not sure</option></select></div>
            <QuoteFormSection selectedConsole={selected} selectedCondition={condition} />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16"><h2 className="text-2xl font-semibold tracking-tight">Gaming console trade-in FAQs</h2><div className="mt-6 divide-y divide-gray-200">{[{ q: "Do you buy consoles that have cosmetic damage?", a: "You can still submit a request. Describe the damage accurately so the team can review the console." }, { q: "Do I need the original box?", a: "Include the box if you have it, but tell us which accessories are included. The exact bundle can affect the evaluation." }, { q: "Do you buy older PlayStation and Xbox models?", a: "Submit the exact model and condition. The team will confirm whether it can be considered." }, { q: "How is the final offer decided?", a: "The quote is based on the model, condition, functionality and included accessories, and is subject to inspection." }].map((faq) => <details key={faq.q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{faq.q}<span className="text-xl text-[#528568] transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-sm leading-6 text-gray-500">{faq.a}</p></details>)}</div></section>
        <LocalSEOSection device="gaming consoles" intro={"Request a quote for PlayStation, Xbox and Nintendo consoles in Toronto and the GTA. Tell us the exact generation, edition, storage and what accessories are included."} whatWeReview={["Console model and storage", "Controller and cable condition", "Disc drive, ports and connectivity", "Included games, controllers and accessories"]} faqs={[["Can I sell a console without a controller?", "Submit the console details and list any missing accessories. The team will review the bundle."], ["Do you accept older consoles?", "Submit the exact model and condition for review."], ["Can I include games?", "List physical games and accessories separately in your request."], ["Should I factory reset my console?", "Back up any data you need, remove personal accounts and follow the manufacturer's reset instructions."]]} />
      <Footer />
      </div>
    </>
  );
};

export default GamingConsoles;
