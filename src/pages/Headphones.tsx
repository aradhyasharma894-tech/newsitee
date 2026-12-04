import { useMemo, useState } from "react";
import { openProductPage } from "@/lib/productNavigation";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Check, ChevronDown, ShieldCheck, Truck } from "lucide-react";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

import CategoryProductStudio from "@/components/experience/CategoryProductStudio";
const models = [
  { id: "airpods-max", brand: "Apple", name: "AirPods Max", type: "Over-ear", image: "/images/amax.jpg", note: "Apple over-ear headphones · Premium audio" },
  { id: "sony-wh1000xm5", brand: "Sony", name: "WH-1000XM5", type: "Over-ear", image: "/images/sony.jpg", note: "Wireless noise-cancelling headphones" },
  { id: "bose-qc-ultra", brand: "Bose", name: "QuietComfort Ultra", type: "Over-ear", image: "/images/bose.jpg", note: "Immersive over-ear audio" },
  { id: "sennheiser-momentum-4", brand: "Sennheiser", name: "Momentum 4", type: "Over-ear", image: "/images/sh.jpg", note: "Wireless over-ear headphones" },
];

const faqs = [
  ["Which Apple headphones does Road2Resell buy?", "For Apple headphones, Road2Resell currently accepts AirPods Max only. Standard AirPods, AirPods Pro and other in-ear AirPods models are not accepted."],
  ["Do you buy Sony, Bose and Sennheiser headphones?", "We review selected over-ear headphone models from brands such as Sony, Bose and Sennheiser. Submit the exact model and condition for confirmation."],
  ["Can I sell headphones without the original box?", "Yes. Tell us which accessories are included, such as the charging cable, case or audio cable. The original box is not required to request a quote."],
  ["How is my headphone quote determined?", "The model, working condition, battery performance, cosmetic condition, ear cushions and included accessories can all affect the offer."],
  ["Do you buy damaged headphones?", "You can describe the issue in your quote request. Acceptance depends on the model and the fault, and is confirmed by the team after review."],
];

export default function Headphones() {
  const [selected, setSelected] = useState(models[0].name);
  const [brand, setBrand] = useState("All audio");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const filtered = useMemo(() => brand === "All audio" ? models : models.filter((m) => m.brand === brand), [brand]);
  const choose = (name: string) => openProductPage("audio", name);
  return <>
    <Helmet>
      <title>Sell AirPods Max & Used Headphones in Toronto & GTA | Road2Resell</title>
      <meta name="description" content="Sell AirPods Max, Sony, Bose and selected over-ear headphones in Toronto and the GTA. Request a no-obligation quote and share the model and condition." />
      <meta name="keywords" content="sell AirPods Max Toronto, sell used headphones Toronto, sell Sony headphones GTA, sell Bose headphones Toronto, sell Sennheiser headphones GTA" />
      <link rel="canonical" href="https://road2resell.ca/headphones" />
    </Helmet>
    <div className="min-h-screen bg-white text-[#171b18]">
      <Header />
        <CategoryProductStudio kind="audio" eyebrow="ROAD2RESELL PRODUCT LAB" title="Sell AirPods Max & premium headphones." description="Request a quote for AirPods Max and selected Sony, Bose and Sennheiser over-ear headphones in Toronto and the GTA." videoSearch="Apple AirPods Max official product video Sony WH-1000XM5 official Bose QuietComfort Ultra official" videoLabel="AirPods Max, Sony, Bose & headphone films" />
      <main>
        <section className="relative isolate overflow-hidden bg-[#f5f7f4]">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-12 md:py-24">
            <div className="relative z-10 max-w-xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-[#456c53]">Road2Resell · Audio</p>
              <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-.055em] md:text-7xl">Sell AirPods Max &<br /><span className="text-[#416b4d]">headphones in Toronto.</span></h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-[#5d665f] md:text-lg">Ready to sell your AirPods Max or premium over-ear headphones? Road2Resell buys AirPods Max and reviews selected Sony, Bose and Sennheiser models. Share the model and condition to request a no-obligation quote. We do not buy standard AirPods or AirPods Pro earbuds.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#audio-models" className="inline-flex items-center gap-2 rounded-full bg-[#244c34] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#173a26]">Choose your device <ArrowRight size={16}/></a>
                <a href="#how-it-works" className="inline-flex items-center gap-2 rounded-full border border-[#cbd5cd] px-7 py-4 text-sm font-semibold text-[#244c34] transition hover:bg-white">How it works <ArrowDown size={16}/></a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium text-[#68736a]"><span className="flex items-center gap-2"><ShieldCheck size={16}/> No-obligation quote</span><span className="flex items-center gap-2"><Truck size={16}/> Convenient pickup</span><span className="flex items-center gap-2"><Check size={16}/> Clear assessment</span></div>
            </div>
            <div className="relative flex min-h-[360px] items-center justify-center md:min-h-[560px]">
              <div className="absolute h-[75%] w-[75%] rounded-full bg-[#e4ebe4] blur-3xl" />
              <div className="audio-stage relative z-10 flex h-[360px] w-full items-center justify-center md:h-[520px]" aria-label="Animated AirPods Max-inspired over-ear headphone illustration">
                <div className="audio-orbit" />
                <div className="audio-headphones">
                  <div className="audio-headband" />
                  <div className="audio-cup audio-cup-left"><span /></div>
                  <div className="audio-cup audio-cup-right"><span /></div>
                </div>
                <div className="audio-caption">PREMIUM AUDIO, PASSED ON.</div>
              </div>
            </div>
          </div>
          <div className="border-t border-[#e4e9e4] bg-white/70"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs font-semibold uppercase tracking-[.16em] text-[#788078] md:px-12"><span>AirPods Max</span><span>Sony</span><span>Bose</span><span>Sennheiser</span><span>Selected over-ear headphones</span></div></div>
        </section>

        <section id="audio-models" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">Find your model</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] md:text-6xl">What are you<br className="hidden md:block"/> ready to pass on?</h2></div><p className="max-w-md text-base leading-7 text-[#667068]">Choose an eligible over-ear headphone model below to start a quote request. For Apple, we accept AirPods Max only. We do not buy standard AirPods or AirPods Pro earbuds.</p></div>
          <div className="mt-10 flex flex-wrap gap-2">{["All audio", "Apple", "Sony", "Bose", "Sennheiser"].map((b) => <button key={b} onClick={() => setBrand(b)} className={`rounded-full px-5 py-3 text-sm font-semibold transition ${brand === b ? "bg-[#244c34] text-white" : "border border-[#dce2dc] text-[#4e5b51] hover:border-[#78917d]"}`}>{b}</button>)}</div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{filtered.map((m) => <button key={m.id} onClick={() => choose(m.name)} className={`group overflow-hidden rounded-[1.4rem] border text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${selected === m.name ? "border-[#477454] ring-2 ring-[#477454]/15" : "border-[#e8ece8]"}`}>
            <div className="relative flex h-60 items-center justify-center overflow-hidden bg-[#f5f7f5] p-7"><img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#58705d]">{m.brand}</span>{selected === m.name && <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-[#244c34] text-white"><Check size={15}/></span>}</div>
            <div className="p-5"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#7b867d]">{m.type}</p><h3 className="mt-2 text-lg font-semibold tracking-tight">{m.name}</h3><p className="mt-2 text-sm text-[#737d75]">{m.note}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315b3d]">Select model <ArrowRight size={15}/></span></div>
          </button>)}</div>
          <p className="mt-5 text-xs text-[#7b857d]">Selected: <strong className="text-[#315b3d]">{selected}</strong></p>
        </section>

        <section className="overflow-hidden bg-[#17271d] text-white"><div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"><div><p className="text-xs font-bold uppercase tracking-[.24em] text-[#a9c3ae]">SELL YOUR USED HEADPHONES IN TORONTO & GTA</p><h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-.045em] md:text-6xl">Your next upgrade<br/>starts with a simple<br/><span className="text-[#b8d1bc]">handover.</span></h2><p className="mt-7 max-w-lg leading-7 text-[#c0cbc2]">Looking to sell used headphones in Toronto or the GTA? Tell us the model, working condition and included accessories. Our team will review your request and confirm whether we can make an offer.</p><a href="#audio-quote" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#203b29] transition hover:bg-[#e9f0ea]">Get a quote <ArrowRight size={16}/></a></div><div className="grid grid-cols-2 gap-3">{[{n:"01",t:"Tell us what you own",d:"Choose the model and share its condition."},{n:"02",t:"Receive an offer",d:"We review your details and respond."},{n:"03",t:"Arrange handover",d:"Coordinate a convenient pickup."},{n:"04",t:"Get paid",d:"Payment follows verification and agreement."}].map(x=><div key={x.n} className="min-h-44 rounded-2xl border border-white/15 bg-white/[.06] p-5 md:p-7"><span className="text-sm font-semibold text-[#b7d0bc]">{x.n}</span><h3 className="mt-8 text-lg font-semibold">{x.t}</h3><p className="mt-2 text-sm leading-6 text-[#c0cbc2]">{x.d}</p></div>)}</div></div></section>

        <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">What to tell us</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] md:text-5xl">A few details help us assess your audio gear.</h2><p className="mt-6 leading-7 text-[#68736a]">Before sending your quote request, check the basics. You don't need to know every technical detail—just share what you can.</p></div><div className="space-y-4">{[{t:"Working condition",d:"Do both earcups play audio? Do the controls, Bluetooth and noise cancellation work as expected?"},{t:"Battery & charging",d:"Does the headset charge and hold battery power as expected?"},{t:"Cosmetic condition",d:"Mention scratches, dents, worn cushions, cracks or other visible wear."},{t:"What's included",d:"Tell us whether you have the carry case, charging cable, audio cable, box or accessories."}].map((x)=><div key={x.t} className="border-b border-[#e6ebe6] pb-5"><h3 className="font-semibold">{x.t}</h3><p className="mt-2 text-sm leading-6 text-[#6b766d]">{x.d}</p></div>)}</div></section>

        <section id="audio-quote" className="scroll-mt-20 bg-[#f5f7f4] px-6 py-16 md:px-12"><div className="mx-auto max-w-5xl"><div className="mb-6 text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">Your device, your quote</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.04em]">Let's get your audio gear moving.</h2><p className="mt-3 text-[#6b766d]">Your selected headphone model is ready below. Add its condition and contact details to request a quote.</p></div><QuoteFormSection selectedConsole={selected} /></div></section>

        <section className="mx-auto max-w-4xl px-6 py-20 md:py-28"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">Good to know</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em]">Audio selling, answered.</h2></div><div className="mt-10">{faqs.map(([q,a],i)=><div key={q} className="border-b border-[#e5eae5]"><button onClick={()=>setOpenFaq(openFaq===i?null:i)} className="flex w-full items-center justify-between gap-5 py-6 text-left font-semibold"><span>{q}</span><ChevronDown size={18} className={`shrink-0 transition ${openFaq===i?"rotate-180":""}`}/></button>{openFaq===i&&<p className="max-w-3xl pb-6 text-sm leading-7 text-[#68736a]">{a}</p>}</div>)}</div></section>
      </main>
      <LocalSEOSection device="AirPods Max and selected over-ear headphones" intro={"Submit a quote request for AirPods Max and selected over-ear headphones from Sony, Bose and Sennheiser. Road2Resell does not buy standard AirPods, AirPods Pro or other in-ear AirPods models. Include the exact model, battery behaviour, ear cushion condition and any sound or microphone faults."} whatWeReview={["Brand, model and generation", "Battery and charging performance", "Speakers, microphones and ANC", "Ear cushions, cables and accessories"]} faqs={[["Which Apple headphones do you buy?", "AirPods Max only. We do not buy standard AirPods or AirPods Pro earbuds."], ["Which other headphones can I sell?", "We review selected over-ear models from Sony, Bose and Sennheiser."], ["Can I sell headphones without the box?", "Yes. Tell us which cables, carry case and accessories are included."], ["Do you buy damaged headphones?", "Describe the fault in your request. Acceptance depends on the model and issue."]]} />
      <Footer />
    </div>
    <style>{`
      .audio-stage{perspective:1100px;isolation:isolate}.audio-orbit{position:absolute;width:76%;height:28%;bottom:13%;border:1px solid rgba(76,111,83,.22);border-radius:50%;transform:rotateX(68deg);box-shadow:0 25px 60px rgba(44,73,49,.10)}
      .audio-headphones{position:relative;width:300px;height:300px;transform-style:preserve-3d;animation:headphoneFloat 6s ease-in-out infinite;filter:drop-shadow(0 30px 24px rgba(36,62,42,.18))}
      .audio-headband{position:absolute;left:50%;top:18px;width:220px;height:220px;border:24px solid #cbd4cd;border-bottom-color:transparent;border-radius:50%;transform:translateX(-50%) rotateX(9deg);background:transparent;box-shadow:inset 5px 5px 12px rgba(255,255,255,.8),0 -3px 7px rgba(33,54,38,.12)}
      .audio-cup{position:absolute;top:166px;width:72px;height:112px;border:1px solid #c5d0c7;border-radius:27px 27px 31px 31px;background:linear-gradient(110deg,#aebbb1 0%,#f7f9f7 43%,#c6d0c8 100%);box-shadow:inset 5px 0 9px rgba(255,255,255,.8),0 14px 20px rgba(36,62,42,.15)}
      .audio-cup:before{content:"";position:absolute;inset:10px 8px;border-radius:20px;background:linear-gradient(90deg,#d7dfd8,#f9faf9 50%,#b9c5bb);border:1px solid rgba(117,137,120,.25)}
      .audio-cup span{position:absolute;z-index:1;left:50%;top:50%;width:22px;height:22px;border-radius:50%;border:1px solid rgba(96,119,100,.3);transform:translate(-50%,-50%);background:radial-gradient(circle,#e9eee9,#c3cec5)}
      .audio-cup-left{left:18px;transform:rotate(-8deg)}.audio-cup-right{right:18px;transform:rotate(8deg)}.audio-caption{position:absolute;bottom:4%;font-size:9px;letter-spacing:.34em;color:#718575;font-weight:700}
      @keyframes headphoneFloat{0%,100%{transform:translateY(0) rotateY(-10deg) rotateX(2deg)}50%{transform:translateY(-12px) rotateY(10deg) rotateX(-2deg)}}
      @media(prefers-reduced-motion:reduce){.audio-headphones{animation:none}}
    `}</style>
  </>;
}
