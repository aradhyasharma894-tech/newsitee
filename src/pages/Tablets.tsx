import { useMemo, useState } from "react";
import { openProductPage } from "@/lib/productNavigation";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Check, ChevronDown, ShieldCheck, Truck, Tablet, PencilLine, BatteryCharging } from "lucide-react";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import CategoryProductStudio from "@/components/experience/CategoryProductStudio";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

type TabletModel = { id: string; brand: string; name: string; family: string; image: string; note: string };
const models: TabletModel[] = [
  { id: "ipad-pro-m4", brand: "Apple", name: "iPad Pro (M4)", family: "Pro", image: "/images/ipadpro.jpg", note: "Ultra-thin pro performance" },
  { id: "ipad-pro-m2-m1", brand: "Apple", name: "iPad Pro (M2 / M1)", family: "Pro", image: "/images/ipadpro.jpg", note: "11-inch and 12.9-inch models" },
  { id: "ipad-air-m3", brand: "Apple", name: "iPad Air (M3)", family: "Air", image: "/images/ipadair.jpg", note: "Lightweight, powerful everyday tablet" },
  { id: "ipad-air-m2-m1", brand: "Apple", name: "iPad Air (M2 / M1)", family: "Air", image: "/images/ipadair.jpg", note: "11-inch and 13-inch generations" },
  { id: "ipad-mini", brand: "Apple", name: "iPad mini", family: "Mini", image: "/images/ipadmini.jpg", note: "Compact tablet with Apple Pencil support" },
  { id: "ipad-standard", brand: "Apple", name: "iPad (10th generation and newer)", family: "iPad", image: "/images/ipad.jpg", note: "Everyday iPad range" },
  { id: "galaxy-tab-s10", brand: "Samsung", name: "Galaxy Tab S10 Ultra / +", family: "Premium", image: "/images/samsungtab.jpg", note: "Large AMOLED display and S Pen" },
  { id: "galaxy-tab-s9", brand: "Samsung", name: "Galaxy Tab S9 series", family: "Premium", image: "/images/samsungtab.jpg", note: "Flagship Galaxy tablets" },
  { id: "galaxy-tab-a", brand: "Samsung", name: "Galaxy Tab A series", family: "Everyday", image: "/images/samsungtab.jpg", note: "Everyday entertainment and browsing" },
  { id: "surface-pro", brand: "Microsoft", name: "Surface Pro", family: "2-in-1", image: "/images/surface.jpg", note: "Detachable laptop-style tablet" },
  { id: "surface-go", brand: "Microsoft", name: "Surface Go", family: "2-in-1", image: "/images/surface.jpg", note: "Compact Windows tablet" },
  { id: "lenovo-tablet", brand: "Other", name: "Lenovo & other tablets", family: "Other", image: "/images/tablets.jpg", note: "Tell us the exact model in your quote" },
];
const brands = ["All tablets", "Apple", "Samsung", "Microsoft", "Other"];
const faqs = [
  ["Can I sell an older iPad?", "Yes. Submit the model and generation you have. We review each enquiry based on its age, condition, functionality and current demand."],
  ["Do you buy Samsung Galaxy Tabs and Surface devices?", "Yes. You can submit selected Samsung Galaxy Tab, Microsoft Surface and other tablet models."],
  ["Can I include an Apple Pencil, keyboard or case?", "Absolutely. Mention any accessories included with the tablet. Accessories can help us understand the complete package."],
  ["What if my tablet has a cracked screen or battery issue?", "Please describe the issue honestly in your quote request. We can review the details and let you know whether we can make an offer."],
  ["Do I need to visit a store?", "No store visit is required to request a quote. Share your details first and our team can coordinate the next steps with you."],
];

export default function Tablets() {
  const [brand, setBrand] = useState("All tablets");
  const [selected, setSelected] = useState("iPad Pro (M4)");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const filtered = useMemo(() => brand === "All tablets" ? models : models.filter((m) => m.brand === brand), [brand]);
  const choose = (name: string) => openProductPage("tablets", name);
  return <>
    <Helmet>
      <title>Sell iPads & Tablets in Toronto & GTA | Road2Resell</title>
      <meta name="description" content="Sell or trade in a used iPad, Samsung Galaxy Tab or Surface tablet in Toronto and the GTA. Request a quote with model, storage and condition." />
      <meta name="keywords" content="sell iPad Toronto, sell tablet Toronto, sell Samsung Galaxy Tab GTA, sell Microsoft Surface Toronto" />
      <link rel="canonical" href="https://road2resell.ca/tablets" />
      <meta property="og:title" content="Sell iPads & Tablets | Road2Resell" />
      <meta property="og:description" content="Give your tablet a new chapter. Choose your model and request a quote from Road2Resell." />
      <meta property="og:url" content="https://road2resell.ca/tablets" />
    </Helmet>
    <div className="min-h-screen bg-white text-[#17231d]">
      <Header />
      <CategoryProductStudio kind="tablet" eyebrow="ROAD2RESELL PRODUCT LAB" title="A bigger view. A fresh start." description="Explore a tablet-inspired 3D product sculpture, then browse the iPad, Galaxy Tab and Surface families we consider." videoSearch="Apple iPad Pro official product film Samsung Galaxy Tab official product video Microsoft Surface official" videoLabel="Apple, Samsung & Surface films" />
      <main>
        <section className="relative isolate overflow-hidden bg-[#f4f6f2]">
          <div className="absolute -right-24 -top-28 h-[34rem] w-[34rem] rounded-full bg-[#dce9df] blur-3xl" />
          <div className="relative mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-16 md:grid-cols-[.95fr_1.05fr] md:px-12 md:py-24">
            <div className="relative z-10 max-w-xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-[#456c53]">Road2Resell · Tablets</p>
              <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-.055em] md:text-7xl">Sell iPads & tablets<br /><span className="text-[#416b4d]">in Toronto & GTA.</span></h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-[#5d665f] md:text-lg">Ready to pass on your iPad, Galaxy Tab or Surface? Tell us which model you own, share its condition and request a considered offer—without starting with a store visit.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#tablet-models" className="inline-flex items-center gap-2 rounded-full bg-[#244c34] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#173a26]">Choose your tablet <ArrowRight size={16}/></a>
                <a href="#tablet-process" className="inline-flex items-center gap-2 rounded-full border border-[#cbd5cd] px-7 py-4 text-sm font-semibold text-[#244c34] transition hover:bg-white">How it works <ArrowDown size={16}/></a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium text-[#68736a]"><span className="flex items-center gap-2"><ShieldCheck size={16}/> No-obligation quote</span><span className="flex items-center gap-2"><Truck size={16}/> Convenient handover</span><span className="flex items-center gap-2"><Check size={16}/> Clear assessment</span></div>
            </div>
            <div className="relative flex min-h-[360px] items-center justify-center md:min-h-[540px]">
              <div className="absolute h-[75%] w-[75%] rounded-full bg-[#e2ebe2] blur-3xl" />
              <div className="tablet-hero relative z-10 flex h-[360px] w-full items-center justify-center md:h-[500px]">
                <div className="tablet-halo" />
                <div className="tablet-device"><div className="tablet-screen"><div className="tablet-wallpaper"><span/><i/><b/></div><div className="tablet-camera"/></div></div>
                <div className="tablet-pencil" />
                <div className="tablet-caption">SPACE TO DO MORE.</div>
              </div>
            </div>
          </div>
          <div className="border-t border-[#e4e9e4] bg-white/70"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs font-semibold uppercase tracking-[.16em] text-[#788078] md:px-12"><span>iPad Pro</span><span>iPad Air</span><span>iPad mini</span><span>Galaxy Tab</span><span>Microsoft Surface</span></div></div>
        </section>

        <section id="tablet-models" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">Find your model</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] md:text-6xl">Which screen are<br className="hidden md:block"/> you ready to pass on?</h2></div><p className="max-w-md text-base leading-7 text-[#667068]">Choose a model to start your quote. If you don't see your exact generation, select the closest family and add the details in your enquiry.</p></div>
          <div className="mt-10 flex flex-wrap gap-2">{brands.map((b) => <button key={b} onClick={() => setBrand(b)} className={`rounded-full px-5 py-3 text-sm font-semibold transition ${brand === b ? "bg-[#244c34] text-white" : "border border-[#dce2dc] text-[#4e5b51] hover:border-[#78917d]"}`}>{b}</button>)}</div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{filtered.map((m) => <button key={m.id} onClick={() => choose(m.name)} className={`group overflow-hidden rounded-[1.4rem] border text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${selected === m.name ? "border-[#477454] ring-2 ring-[#477454]/15" : "border-[#e8ece8]"}`}>
            <div className="relative flex h-60 items-center justify-center overflow-hidden bg-[#f5f7f5] p-7"><img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#58705d]">{m.brand}</span>{selected === m.name && <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-[#244c34] text-white"><Check size={15}/></span>}</div>
            <div className="p-5"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#7b867d]">{m.family}</p><h3 className="mt-2 text-lg font-semibold tracking-tight">{m.name}</h3><p className="mt-2 text-sm text-[#737d75]">{m.note}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315b3d]">Select model <ArrowRight size={15}/></span></div>
          </button>)}</div>
          <p className="mt-5 text-xs text-[#7b857d]">Selected: <strong className="text-[#315b3d]">{selected}</strong></p>
        </section>

        <section id="tablet-process" className="overflow-hidden bg-[#17271d] text-white"><div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"><div><p className="text-xs font-bold uppercase tracking-[.24em] text-[#a9c3ae]">A simpler way to move on</p><h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-.045em] md:text-6xl">Make room for<br/>what's next.</h2><p className="mt-7 max-w-lg leading-7 text-[#c0cbc2]">Share your tablet's model, condition and included accessories. Our team reviews the information and follows up about an offer and the next steps.</p><a href="#tablet-quote" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#203b29] transition hover:bg-[#e9f0ea]">Get a quote <ArrowRight size={16}/></a></div><div className="grid grid-cols-2 gap-3">{[{n:"01",t:"Choose your tablet",d:"Select the closest model or family."},{n:"02",t:"Share its condition",d:"Tell us about wear, faults and accessories."},{n:"03",t:"Review your offer",d:"Our team reviews your enquiry and responds."},{n:"04",t:"Arrange handover",d:"Coordinate a convenient collection or handover."}].map(x=><div key={x.n} className="min-h-44 rounded-2xl border border-white/15 bg-white/[.06] p-5 md:p-7"><span className="text-sm font-semibold text-[#b7d0bc]">{x.n}</span><h3 className="mt-8 text-lg font-semibold">{x.t}</h3><p className="mt-2 text-sm leading-6 text-[#c0cbc2]">{x.d}</p></div>)}</div></div></section>

        <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">Before you send a quote</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] md:text-5xl">A few details make for a better assessment.</h2><p className="mt-6 leading-7 text-[#68736a]">You don't need to know every technical detail. Share what you can about the tablet and its accessories so we can review your enquiry accurately.</p></div><div className="space-y-6">{[{icon:Tablet,t:"Screen & body",d:"Mention cracks, dead pixels, dents, deep scratches or signs of liquid damage."},{icon:BatteryCharging,t:"Power & battery",d:"Tell us whether it powers on, charges and holds battery as expected."},{icon:PencilLine,t:"Accessories",d:"Include details about an Apple Pencil, S Pen, keyboard, case, charger or original box."},{icon:ShieldCheck,t:"Accounts & reset",d:"Back up your data and be ready to sign out of your Apple, Google or Microsoft account before handover."}].map(({icon:Icon,t,d})=><div key={t} className="flex gap-4 border-b border-[#e6ebe6] pb-5"><Icon className="mt-1 shrink-0 text-[#54805e]"/><div><h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm leading-6 text-[#748177]">{d}</p></div></div>)}</div></section>

        <section id="tablet-quote" className="scroll-mt-20 bg-[#f5f7f4] px-6 py-16 md:px-12"><div className="mx-auto max-w-5xl"><div className="mb-6 text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">Your tablet, your quote</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.04em]">Let's get your tablet moving.</h2><p className="mt-3 text-[#6b766d]">Your selected model is ready below. Add its condition and contact details.</p></div><QuoteFormSection selectedConsole={selected}/></div></section>

        <section className="mx-auto max-w-4xl px-6 py-20 md:py-28"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#52765b]">Good to know</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em]">Tablet selling, answered.</h2></div><div className="mt-10">{faqs.map(([q,a],i)=><div key={q} className="border-b border-[#e5eae5]"><button onClick={()=>setOpenFaq(openFaq===i?null:i)} className="flex w-full items-center justify-between gap-5 py-6 text-left font-semibold"><span>{q}</span><ChevronDown size={18} className={`shrink-0 transition ${openFaq===i?"rotate-180":""}`}/></button>{openFaq===i&&<p className="max-w-3xl pb-6 text-sm leading-7 text-[#68736a]">{a}</p>}</div>)}</div></section>
      </main>
      <LocalSEOSection device="tablets" intro={"Submit a quote request for an iPad, Samsung Galaxy Tab, Surface tablet or other supported tablet. Include model generation, storage, connectivity and screen condition."} whatWeReview={["Exact model, generation and storage", "Wi-Fi or cellular configuration", "Display, touch and body condition", "Battery, charging and account lock"]} faqs={[["Can I sell an older iPad?", "Submit the exact generation and condition. The team can review whether it is suitable."], ["Do you accept cellular iPads?", "Yes, include whether it is Wi-Fi only or Wi-Fi + Cellular and provide storage details."], ["What if the screen is cracked?", "Describe the damage and whether touch and display functions work."], ["Should I remove my Apple ID?", "Back up your data, sign out and remove Activation Lock before handover."]]} />
      <Footer />
    </div>
    <style>{`
      .tablet-hero{perspective:1200px;isolation:isolate}.tablet-halo{position:absolute;width:76%;height:28%;bottom:12%;border:1px solid rgba(76,111,83,.2);border-radius:50%;transform:rotateX(68deg);box-shadow:0 25px 60px rgba(44,73,49,.10)}
      .tablet-device{position:relative;width:270px;height:355px;padding:10px;border:1px solid #b8c4ba;border-radius:27px;background:linear-gradient(135deg,#fdfefd,#d8e0d9 55%,#aebbb0);box-shadow:0 38px 55px rgba(34,60,40,.2),inset 0 1px 2px #fff;transform:rotateY(-18deg) rotateX(5deg);animation:tabletFloat 6s ease-in-out infinite;transform-style:preserve-3d}
      .tablet-screen{position:relative;width:100%;height:100%;overflow:hidden;border-radius:19px;background:#10251a}.tablet-wallpaper{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at 70% 25%,#d3e5d5 0%,transparent 34%),linear-gradient(145deg,#1c4830 0%,#6c9874 48%,#dce8dc 100%)}.tablet-wallpaper:before{content:"";position:absolute;width:180%;height:70%;left:-40%;bottom:-16%;border-radius:50%;background:linear-gradient(110deg,#a9c9ac,#406d4c 52%,#1b3e29);transform:rotate(-24deg);filter:blur(1px)}.tablet-wallpaper span{position:absolute;width:65%;height:120%;right:-8%;top:-30%;border-radius:50%;background:linear-gradient(90deg,rgba(255,255,255,.08),rgba(255,255,255,.48),rgba(255,255,255,.03));transform:rotate(24deg);filter:blur(3px)}.tablet-wallpaper i{position:absolute;width:52%;height:75%;left:-16%;top:18%;border-radius:50%;background:linear-gradient(120deg,#dce9dc,#719779 60%,#345d3e);filter:blur(2px)}.tablet-wallpaper b{position:absolute;width:32%;height:70%;right:10%;bottom:-20%;border-radius:50%;background:linear-gradient(90deg,#234a30,#9fbea3);transform:rotate(34deg);filter:blur(2px)}.tablet-camera{position:absolute;top:50%;right:7px;width:5px;height:5px;border-radius:50%;background:#26372a;box-shadow:0 0 0 2px rgba(0,0,0,.12)}
      .tablet-pencil{position:absolute;right:12%;top:22%;height:280px;width:8px;border-radius:8px;background:linear-gradient(90deg,#9eaaa0,#fff 42%,#bbc6bc);box-shadow:0 15px 22px rgba(40,65,44,.18);transform:rotate(17deg);animation:pencilFloat 6s ease-in-out infinite}.tablet-pencil:after{content:"";position:absolute;bottom:-9px;left:1px;border-left:3px solid transparent;border-right:3px solid transparent;border-top:10px solid #aeb9b0}.tablet-caption{position:absolute;bottom:3%;font-size:9px;letter-spacing:.34em;color:#718575;font-weight:700}
      @keyframes tabletFloat{0%,100%{transform:translateY(0) rotateY(-18deg) rotateX(5deg)}50%{transform:translateY(-13px) rotateY(-8deg) rotateX(1deg)}}@keyframes pencilFloat{0%,100%{transform:translateY(0) rotate(17deg)}50%{transform:translateY(-15px) rotate(20deg)}}
      @media(max-width:640px){.tablet-device{width:220px;height:300px}.tablet-pencil{height:220px;right:7%}}
      @media(prefers-reduced-motion:reduce){.tablet-device,.tablet-pencil{animation:none}}
    `}</style>
  </>;
}
