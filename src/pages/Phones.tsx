import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Check, ChevronDown, CircleHelp, ShieldCheck, Truck, Wallet } from "lucide-react";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import { openProductPage } from "@/lib/productNavigation";
import ProductExperience3D from "@/components/experience/ProductExperience3D";
import BrandVideo from "@/components/experience/BrandVideo";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

const phoneFamilies = [
  { id: "iphone", name: "Apple iPhone", note: "Pro, Pro Max, Plus & standard", image: "/images/iphone.jpg", models: ["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 17", "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14", "Earlier iPhone"] },
  { id: "samsung", name: "Samsung Galaxy", note: "Galaxy S, Z Fold, Z Flip & A", image: "/images/samsung.png", models: ["Galaxy S25 Ultra", "Galaxy S25+", "Galaxy S25", "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy Z Fold6", "Galaxy Z Flip6", "Galaxy S23 series", "Earlier Galaxy models"] },
  { id: "pixel", name: "Google Pixel", note: "Pixel, Pro & Fold", image: "/images/google.png", models: ["Pixel 10 Pro XL", "Pixel 10 Pro", "Pixel 10", "Pixel 9 Pro XL", "Pixel 9 Pro", "Pixel 9", "Pixel 8 series", "Pixel Fold", "Earlier Pixel models"] },
  { id: "motorola", name: "Motorola", note: "Razr, Edge & Moto G", image: "/images/motorola.png", models: ["Motorola Razr", "Motorola Razr+", "Motorola Edge", "Moto G series", "Other Motorola models"] },
];

const faqs = [
  ["Which phones do you buy?", "We consider iPhone, Samsung Galaxy, Google Pixel, Motorola and other major smartphone brands. Share the exact model and condition so our team can review it."],
  ["Can I sell a phone with scratches or a cracked screen?", "You can submit details for a phone with cosmetic wear or screen damage. Describe the condition accurately; it may affect the offer."],
  ["What information should I provide?", "The brand, exact model, storage capacity, condition, battery health where available, and whether the phone is unlocked or account-locked."],
  ["Do you offer pickup?", "Doorstep service is available in supported Toronto and GTA locations. Submit your location with the quote request to confirm availability."],
  ["When do I receive payment?", "After the device is collected and inspected, payment is made using the method agreed for the transaction."],
];

const steps = [
  { n: "01", title: "Choose your phone", text: "Select the brand and model so we know exactly what you have." },
  { n: "02", title: "Tell us its condition", text: "Share storage, cosmetic condition and any faults or repairs." },
  { n: "03", title: "Receive your offer", text: "Our team reviews your details and gets back to you." },
  { n: "04", title: "Arrange collection", text: "If you accept, arrange a convenient handover and payment." },
];

const Phones = () => {
  const [selectedBrand, setSelectedBrand] = useState("iphone");
  const [selectedModel, setSelectedModel] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const activeFamily = useMemo(() => phoneFamilies.find((family) => family.id === selectedBrand) ?? phoneFamilies[0], [selectedBrand]);

  const chooseModel = (model: string) => openProductPage("phones", model);

  const faqSchema = faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }));

  return (
    <>
      <Helmet>
        <title>Sell iPhone & Phones in Toronto & GTA | Road2Resell</title>
        <meta name="description" content="Request a quote to sell a used iPhone, Samsung Galaxy, Google Pixel or other smartphone in Toronto and the GTA. Share model, storage and condition for review." />
        <meta name="keywords" content="sell iPhone Toronto, sell Samsung Toronto, sell Google Pixel Toronto, sell phone for cash Toronto, smartphone buyer GTA" />
        <link rel="canonical" href="https://road2resell.ca/phones" />
        <meta property="og:title" content="Sell Your Phone for Cash | Road2Resell" />
        <meta property="og:description" content="Choose your phone, tell us its condition and request a quote from Road2Resell." />
        <meta property="og:url" content="https://road2resell.ca/phones" />
        <meta property="og:image" content="https://road2resell.ca/images/iphone.jpg" />
      </Helmet>
      <div className="min-h-screen bg-white text-[#17211b]">
        <Header />

        {/* HERO: intentionally replaces the previous generic two-column SEO banner */}
        <section className="relative isolate overflow-hidden bg-[#f5f7f3]">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 pb-16 pt-14 md:grid-cols-[0.92fr_1.08fr] md:px-12 md:pb-24 md:pt-20 lg:px-20">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d8e2d8] bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#315c43]">
                <span className="h-2 w-2 rounded-full bg-[#315c43]" /> Phone trade-in · Toronto & GTA
              </div>
              <h1 className="text-[clamp(3.4rem,7vw,6.8rem)] font-semibold leading-[0.92] tracking-[-0.075em] text-[#17211b]">
                Sell iPhones & phones<br /><span className="text-[#315c43]">in Toronto & GTA.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-[#657168] md:text-xl">
                Turn the smartphone you no longer use into something valuable. Choose your device, tell us a little about it and request a no-obligation quote.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#choose-phone" className="inline-flex min-h-14 items-center gap-3 rounded-full bg-[#214b35] px-7 text-sm font-semibold text-white transition hover:bg-[#173b29]">Choose your phone <ArrowRight size={17} /></a>
                <a href="#how-it-works" className="inline-flex min-h-14 items-center gap-2 px-3 text-sm font-semibold text-[#315c43]">How it works <ArrowDown size={15} /></a>
              </div>
              <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#dce3dc] pt-6 text-xs font-medium text-[#69756d]">
                <span className="flex items-center gap-2"><ShieldCheck size={16} /> No-obligation quote</span>
                <span className="flex items-center gap-2"><Truck size={16} /> Supported GTA pickup</span>
                <span className="flex items-center gap-2"><Wallet size={16} /> Agreed payment</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[760px]">
              <div className="absolute inset-[12%] rounded-full bg-[#dfe8dd] blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-[0_35px_90px_rgba(33,75,53,0.13)]">
                <img src="/images/iphone.jpg" alt="Premium smartphone product photography" className="aspect-[1.18/1] w-full object-cover" fetchPriority="high" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/55 to-transparent p-7 text-white md:p-9">
                  <div><p className="text-[10px] uppercase tracking-[0.24em] text-white/75">Make room for what's next</p><p className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Pass it forward.</p></div>
                  <span className="rounded-full border border-white/50 px-4 py-2 text-xs">Road2Resell</span>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 rounded-2xl border border-[#e4e9e3] bg-white px-5 py-4 shadow-xl md:-left-8"><p className="text-[10px] uppercase tracking-[0.18em] text-[#839087]">A simpler way to sell</p><p className="mt-1 text-sm font-semibold text-[#214b35]">From device to quote</p></div>
            </div>
          </div>
        </section>

        <ProductExperience3D kind="phone" eyebrow="THE PRODUCT LAB / 01" title="A closer look. From every angle." description="Explore a real-time 3D smartphone concept. Drag to rotate it, inspect the camera layout and see the device in a clean studio environment." />
        <BrandVideo eyebrow="THE IPHONE FILM" title="Made to be seen. Built to move forward." description="Explore Apple's official iPhone 17 Pro product film, then choose your own device below to request a quote." videoId="_-AS5DtDeqs" label="Introducing iPhone 17 Pro — Apple" />

        {/* BRAND PICKER */}
        <section id="choose-phone" className="scroll-mt-24 px-6 py-20 md:px-12 md:py-28 lg:px-20">
          <div className="mx-auto max-w-[1320px]">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#52745c]">Find your device</p><h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.055em] md:text-6xl">Start with the <span className="text-[#315c43]">brand.</span></h2></div>
              <p className="max-w-md text-base leading-7 text-[#778179]">Choose a manufacturer to see popular models. Every model is selectable and will carry through to your quote request.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {phoneFamilies.map((family) => {
                const active = selectedBrand === family.id;
                return <button key={family.id} type="button" onClick={() => { setSelectedBrand(family.id); setSelectedModel(""); }} className={`group relative overflow-hidden rounded-[1.5rem] border p-4 text-left transition duration-300 md:p-6 ${active ? "border-[#315c43] bg-[#f1f5ef] ring-1 ring-[#315c43]" : "border-[#e7ebe6] bg-white hover:-translate-y-1 hover:border-[#aebdaf] hover:shadow-lg"}`} aria-pressed={active}>
                  <div className="flex h-28 items-center justify-center md:h-36"><img src={family.image} alt={`${family.name} devices`} className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105" loading="lazy" /></div>
                  <div className="mt-4 flex items-center justify-between gap-2"><span className="text-base font-semibold tracking-tight md:text-lg">{family.name}</span><span className={`flex h-7 w-7 items-center justify-center rounded-full ${active ? "bg-[#315c43] text-white" : "bg-[#f1f3ef] text-[#526458]"}`}>{active ? <Check size={14} /> : <ArrowRight size={14} />}</span></div>
                  <p className="mt-1 text-xs leading-5 text-[#859087]">{family.note}</p>
                </button>;
              })}
            </div>

            <div className="mt-8 overflow-hidden rounded-[1.75rem] bg-[#f5f7f3] p-6 md:p-10">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#52745c]">Popular models</p><h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{activeFamily.name}</h3></div><p className="text-sm text-[#778179]">Select your exact model to continue.</p></div>
              <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {activeFamily.models.map((model) => <button key={model} type="button" onClick={() => chooseModel(model)} className={`min-h-14 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${selectedModel === model ? "border-[#315c43] bg-[#214b35] text-white" : "border-[#e0e6de] bg-white text-[#344139] hover:border-[#315c43] hover:bg-[#edf3ec]"}`}>{model}</button>)}
              </div>
              <p className="mt-5 flex items-center gap-2 text-xs text-[#7b867d]"><CircleHelp size={14} /> Don't see your exact model? Choose the closest generation or include the details in your quote.</p>
            </div>
          </div>
        </section>

        {/* CINEMATIC EDITORIAL STRIP */}
        <section className="overflow-hidden bg-[#183b2a] text-white">
          <div className="mx-auto grid max-w-[1440px] items-center md:grid-cols-2">
            <div className="px-7 py-16 md:px-14 md:py-24 lg:px-20"><p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#b7cbb9]">Better than leaving it in a drawer</p><h2 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-[-0.06em] md:text-6xl">Good technology deserves another chapter.</h2><p className="mt-7 max-w-lg text-base leading-8 text-[#d0ddd2]">Your old phone may still have plenty of life left. Give it a chance to be used again, while making space for what comes next.</p><a href="#choose-phone" className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-white">Find your phone <ArrowRight size={17} /></a></div>
            <div className="relative h-full min-h-[340px] md:min-h-[560px]"><img src="/images/phones.jpg" alt="A collection of smartphones ready for a new owner" className="absolute inset-0 h-full w-full object-cover opacity-90" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-r from-[#183b2a] via-transparent to-transparent md:bg-gradient-to-r" /></div>
          </div>
        </section>

        {/* WHY / HOW */}
        <section id="how-it-works" className="scroll-mt-20 bg-[#fafbf9] px-6 py-20 md:px-12 md:py-28 lg:px-20">
          <div className="mx-auto max-w-[1320px]"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#52745c]">A clear process</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.055em] md:text-6xl">Four steps.<br /><span className="text-[#315c43]">No guesswork.</span></h2></div>
            <div className="mt-14 grid gap-8 border-t border-[#e3e8e1] pt-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step) => <div key={step.n}><p className="text-sm font-semibold text-[#719078]">{step.n}</p><h3 className="mt-7 text-xl font-semibold tracking-tight">{step.title}</h3><p className="mt-3 text-sm leading-7 text-[#778179]">{step.text}</p></div>)}</div>
          </div>
        </section>

        {/* VALUE FACTORS */}
        <section className="px-6 py-20 md:px-12 md:py-24 lg:px-20"><div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#52745c]">A fair review starts with the details</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.055em] md:text-5xl">What helps us understand your phone?</h2><p className="mt-6 leading-8 text-[#778179]">A few accurate details help our team review your device and prepare an appropriate offer.</p></div><div className="grid gap-3 sm:grid-cols-2">{[{ title: "Exact model", text: "Brand, generation and model name." }, { title: "Storage", text: "Capacity such as 128GB, 256GB or 512GB." }, { title: "Condition", text: "Screen, frame, cameras and signs of wear." }, { title: "Functionality", text: "Battery, charging, buttons and connectivity." }].map((item) => <div key={item.title} className="rounded-2xl border border-[#e7ebe6] p-6"><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#7b867d]">{item.text}</p></div>)}</div></div></section>

        {/* QUOTE FORM */}
        <section id="phone-quote" className="scroll-mt-20 bg-[#f4f6f2] px-5 py-20 md:px-10 md:py-28"><div className="mx-auto max-w-[1100px]"><div className="mx-auto mb-10 max-w-2xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#52745c]">Your next step</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.055em] md:text-6xl">Let's find your phone a <span className="text-[#315c43]">new home.</span></h2><p className="mt-5 text-[#778179]">Share a few details and our team will review your request. No obligation to accept an offer.</p>{selectedModel && <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#cad8ca] bg-white px-4 py-2 text-sm font-semibold text-[#315c43]">Selected: {selectedModel}</p>}</div><div className="rounded-[1.75rem] bg-white p-3 shadow-[0_20px_70px_rgba(23,48,31,0.08)] md:p-8"><QuoteFormSection selectedConsole={selectedModel} /></div></div></section>

        {/* FAQ */}
        <section className="px-6 py-20 md:px-12 md:py-28 lg:px-20"><div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[0.7fr_1.3fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#52745c]">Good to know</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.055em] md:text-5xl">Questions, answered.</h2></div><div className="divide-y divide-[#e5e9e3] border-y border-[#e5e9e3]">{faqs.map(([q, a], index) => <div key={q}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold"><span>{q}</span><ChevronDown size={18} className={`shrink-0 text-[#52745c] transition-transform ${openFaq === index ? "rotate-180" : ""}`} /></button>{openFaq === index && <p className="max-w-2xl pb-6 pr-8 text-sm leading-7 text-[#778179]">{a}</p>}</div>)}</div></div></section>

        <section className="bg-[#f5f7f3] px-6 py-16 text-center md:py-20"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#52745c]">Ready when you are</p><h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.055em] md:text-5xl">Make your next move a little easier.</h2><a href="#choose-phone" className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#214b35] px-8 text-sm font-semibold text-white transition hover:bg-[#173b29]">Choose your phone <ArrowRight size={17} /></a></section>
        <LocalSEOSection device="phones" intro={"Road2Resell helps customers request quotes for used iPhones and other smartphones in Toronto and the GTA. Share the exact model, storage, battery health and any damage so the team can review the device."} whatWeReview={["Exact model and storage capacity", "Screen, back glass and frame condition", "Battery health, charging and buttons", "Account lock, network status and repair history"]} faqs={[["Can I sell a cracked iPhone?", "You can submit a request for a phone with a cracked screen or back glass. Describe the damage and whether touch, cameras and charging still work."], ["Do you buy older iPhone models?", "Submit the model you have, including older iPhone generations. The team will review its condition and current demand."], ["Should I remove Find My iPhone?", "Before handover, back up your data, sign out of your Apple Account and remove activation locks using Apple's instructions. Never share your password."], ["Can I sell a Samsung or Google Pixel?", "Yes. The page includes supported Samsung Galaxy, Google Pixel and other smartphone quote requests."]]} />
      <Footer />
      </div>
    </>
  );
};

export default Phones;
