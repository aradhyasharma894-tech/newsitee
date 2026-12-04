import { useMemo, useState } from "react";
import { openProductPage } from "@/lib/productNavigation";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Camera, Check, ChevronRight, CircleHelp, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

import CategoryProductStudio from "@/components/experience/CategoryProductStudio";
type CameraModel = { name: string; brand: string; type: string; note: string; image: string };

const models: CameraModel[] = [
  { name: "Sony A7 IV", brand: "Sony", type: "Mirrorless", note: "Full-frame hybrid camera", image: "/images/sony.jpg" },
  { name: "Sony A7 III", brand: "Sony", type: "Mirrorless", note: "Full-frame mirrorless", image: "/images/mc.jpg" },
  { name: "Sony A6700", brand: "Sony", type: "Mirrorless", note: "APS-C creator camera", image: "/images/sony.jpg" },
  { name: "Canon EOS R6 Mark II", brand: "Canon", type: "Mirrorless", note: "Full-frame photo & video", image: "/images/cameras.jpg" },
  { name: "Canon EOS R5", brand: "Canon", type: "Mirrorless", note: "High-resolution full-frame", image: "/images/mc.jpg" },
  { name: "Canon EOS 5D Mark IV", brand: "Canon", type: "DSLR", note: "Professional DSLR body", image: "/images/dslr.jpg" },
  { name: "Nikon Z6 III", brand: "Nikon", type: "Mirrorless", note: "Full-frame hybrid camera", image: "/images/cameras.jpg" },
  { name: "Nikon Z8", brand: "Nikon", type: "Mirrorless", note: "High-performance mirrorless", image: "/images/mc.jpg" },
  { name: "Nikon D850", brand: "Nikon", type: "DSLR", note: "High-resolution DSLR", image: "/images/dslr2.jpg" },
  { name: "Fujifilm X-T5", brand: "Fujifilm", type: "Mirrorless", note: "APS-C stills camera", image: "/images/cameras.jpg" },
  { name: "Fujifilm X100VI", brand: "Fujifilm", type: "Compact", note: "Premium fixed-lens compact", image: "/images/pc.jpg" },
  { name: "GoPro HERO12 Black", brand: "GoPro", type: "Action", note: "Action camera", image: "/images/pc.jpg" },
];

const brands = ["All cameras", "Sony", "Canon", "Nikon", "Fujifilm", "GoPro"];

const Cameras = () => {
  const [activeBrand, setActiveBrand] = useState("All cameras");
  const [selected, setSelected] = useState("");
  const visibleModels = useMemo(
    () => activeBrand === "All cameras" ? models : models.filter((model) => model.brand === activeBrand),
    [activeBrand]
  );

  const chooseModel = (name: string) => openProductPage("cameras", name);

  const scrollToModels = () => document.getElementById("camera-models")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Helmet>
        <title>Sell Cameras in Toronto & GTA | DSLR and Mirrorless | Road2Resell</title>
        <meta name="description" content="Request a quote for a used DSLR, mirrorless or action camera in Toronto and the GTA. Include camera model, condition, lens bundle and accessories." />
        <meta name="keywords" content="sell camera, sell DSLR, sell mirrorless camera, sell camera lens, Sony camera buyer, Canon camera buyer" />
        <link rel="canonical" href="https://road2resell.ca/cameras" />
        <meta property="og:title" content="Sell Cameras & Lenses | Road2Resell" />
        <meta property="og:description" content="Turn your camera gear into cash with a simple, convenient quote process." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://road2resell.ca/cameras" />
      </Helmet>

      <div className="min-h-screen bg-white text-[#171b19]">
        <Header />
        <CategoryProductStudio kind="camera" eyebrow="ROAD2RESELL PRODUCT LAB" title="Precision you can see." description="Explore a sculpted camera model in 3D, then discover official camera product films and demonstrations." videoSearch="Sony Alpha camera official product video Canon EOS R official product video Nikon Z official product film Fujifilm X official" videoLabel="Sony, Canon, Nikon & Fujifilm films" />

        {/* Editorial hero */}
        <section className="relative overflow-hidden bg-[#f5f7f4]">
          <div className="absolute -right-24 -top-28 h-[520px] w-[520px] rounded-full bg-[#dce9df] blur-3xl opacity-70" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[0.95fr_1.05fr] md:py-24">
            <div className="max-w-xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7e2d8] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315d40]">
                <Camera size={14} /> The camera collection
              </div>
              <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Sell cameras in Toronto<br /><span className="text-[#3f7650]">& the GTA.</span>
              </h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-[#66716a] md:text-lg">
                Ready to part with your camera gear? Turn your DSLR, mirrorless body, lenses and accessories into value—with a straightforward quote and a convenient handoff.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button onClick={scrollToModels} className="inline-flex items-center gap-3 rounded-full bg-[#183c29] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#28563a]">
                  Explore cameras <ArrowDown size={16} />
                </button>
                <a href="tel:+19426603737" className="rounded-full border border-[#cbd6cd] bg-white px-7 py-4 text-sm font-semibold text-[#244a31] transition hover:border-[#244a31]">Talk to our team</a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#68736c]">
                <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> Free quote</span>
                <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> No obligation</span>
                <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> Simple process</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-2xl">
              <div className="absolute inset-8 rounded-[2.5rem] bg-[#dce8dd] blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] bg-[#e7ece7] shadow-[0_35px_90px_-45px_rgba(20,48,30,0.45)]">
                <img src="/images/cameras.jpg" alt="Camera equipment and photography gear" className="h-[340px] w-full object-cover sm:h-[470px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101a13]/50 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div><p className="text-xs uppercase tracking-[0.2em] text-white/75">Make room for</p><p className="mt-1 text-2xl font-semibold tracking-tight">What’s next.</p></div>
                  <div className="rounded-full border border-white/40 bg-white/15 p-3 backdrop-blur"><Camera size={22} /></div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white bg-white px-5 py-4 shadow-xl sm:block">
                <p className="text-xs font-medium text-[#778078]">A better way to sell</p><p className="mt-1 text-sm font-semibold text-[#244a31]">Camera bodies · Lenses · Gear</p>
              </div>
            </div>
          </div>
        </section>

        {/* Brand strip */}
        <section className="border-b border-[#edf0ed] bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-7 text-sm text-[#8a938c]">
            <span className="text-xs font-bold uppercase tracking-[0.18em]">We’re interested in gear from</span>
            {['SONY', 'Canon', 'Nikon', 'FUJIFILM', 'GoPro'].map((brand) => <span key={brand} className="text-lg font-semibold tracking-tight text-[#59635c]">{brand}</span>)}
          </div>
        </section>

        {/* Model browser */}
        <section id="camera-models" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#4d805b]">Find your camera</p>
                <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">Good gear deserves<br className="hidden sm:block" /> a good next home.</h2>
                <p className="mt-4 max-w-xl text-[#748078]">Choose a brand and select your model to start a quote. Don’t see yours? You can still tell us what you have.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => <button key={brand} onClick={() => setActiveBrand(brand)} className={`rounded-full px-4 py-2.5 text-xs font-semibold transition ${activeBrand === brand ? 'bg-[#183c29] text-white' : 'border border-[#e0e6e0] bg-white text-[#68736b] hover:border-[#8ba991]'}`}>{brand}</button>)}
              </div>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleModels.map((model) => (
                <button key={model.name} onClick={() => chooseModel(model.name)} className={`group overflow-hidden rounded-[1.5rem] border bg-white text-left transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_-35px_rgba(20,48,30,0.45)] ${selected === model.name ? 'border-[#477d55] ring-2 ring-[#d9e8dc]' : 'border-[#e9ede9] hover:border-[#c8d8cb]'}`}>
                  <div className="relative h-48 overflow-hidden bg-[#f2f4f1]">
                    <img src={model.image} alt={`${model.brand} ${model.type} camera`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-[#48634e] backdrop-blur">{model.type}</span>
                    {selected === model.name && <span className="absolute right-4 top-4 rounded-full bg-[#28563a] p-2 text-white"><Check size={14} /></span>}
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#829087]">{model.brand}</p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#202923]">{model.name}</h3>
                    <p className="mt-1 text-sm text-[#89938c]">{model.note}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#edf0ed] pt-4 text-sm font-semibold text-[#356344]">
                      Get a quote <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-[#f5f7f4] px-6 py-5 text-sm text-[#68746b]">
              <span className="font-semibold text-[#2e4e36]">Have a different model?</span> Select “Other camera or photography gear” in the quote form and share its details.
            </div>
          </div>
        </section>

        {/* Lenses and extras */}
        <section className="bg-[#172c20] py-20 text-white md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
            <div className="order-2 overflow-hidden rounded-[1.75rem] bg-[#253d2e] md:order-1">
              <img src="/images/dslr2.jpg" alt="Camera and lens equipment" loading="lazy" className="h-[300px] w-full object-cover md:h-[430px]" />
            </div>
            <div className="order-1 md:order-2">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a7c8ae]">More than camera bodies</p>
              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">The kit can go<br />with the camera.</h2>
              <p className="mt-6 max-w-lg leading-7 text-white/65">Have lenses or accessories you no longer use? Include them in your request. We can review complete kits as well as individual pieces.</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {['Camera lenses', 'Flash & lighting', 'Gimbals & stabilisers', 'Batteries & accessories', 'Camera bags', 'Action cameras'].map((item) => <div key={item} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/85"><Check size={14} className="shrink-0 text-[#a7c8ae]" />{item}</div>)}
              </div>
              <button onClick={() => chooseModel("Camera lens or photography accessories")} className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#183c29] transition hover:bg-[#e8f0e9]">Get a gear quote <ArrowRight size={16} /></button>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#4d805b]">Easy from start to finish</p>
              <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">A few details.<br />Then we take it from there.</h2>
            </div>
            <div className="mt-14 grid gap-8 md:grid-cols-4">
              {[
                { n: '01', title: 'Choose your gear', desc: 'Select your camera model or tell us about your kit.', icon: Camera },
                { n: '02', title: 'Request a quote', desc: 'Share its condition and a few useful details.', icon: Sparkles },
                { n: '03', title: 'Arrange handoff', desc: 'Our team will coordinate the next steps with you.', icon: Clock3 },
                { n: '04', title: 'Get paid', desc: 'After inspection and agreement, receive payment.', icon: ShieldCheck },
              ].map((step) => <div key={step.n} className="relative rounded-2xl border border-[#e9ede9] p-7">
                <div className="flex items-center justify-between"><span className="text-sm font-bold tracking-[0.15em] text-[#8ca392]">{step.n}</span><step.icon size={21} className="text-[#477d55]" /></div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#7c877f]">{step.desc}</p>
              </div>)}
            </div>
          </div>
        </section>

        {/* Condition + FAQ */}
        <section className="bg-[#f5f7f4] py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#4d805b]">Before you send it in</p>
              <h2 className="text-4xl font-semibold tracking-[-0.045em]">A little detail<br />goes a long way.</h2>
              <p className="mt-5 leading-7 text-[#778279]">Be as accurate as you can when describing the condition. Cosmetic wear doesn’t automatically mean we can’t review your gear.</p>
              <ul className="mt-7 space-y-4 text-sm text-[#536057]">
                {['Mention any scratches, dents or wear.', 'Tell us if buttons, dials and ports work.', 'Disclose lens fungus, haze or focus issues.', 'Include batteries, chargers and original accessories if available.'].map((line) => <li key={line} className="flex gap-3"><Check size={17} className="mt-0.5 shrink-0 text-[#477d55]" />{line}</li>)}
              </ul>
            </div>
            <div className="space-y-3">
              {[
                ['Do you buy both DSLR and mirrorless cameras?', 'Yes. Share the brand and model of your DSLR or mirrorless camera and our team can review it.'],
                ['Can I sell lenses separately?', 'Yes. Include the lens brand, model and mount in your quote request.'],
                ['What if my camera has cosmetic damage?', 'Tell us about the damage and include clear photos. We can review the details before confirming whether we can make an offer.'],
                ['Do I need the original box?', 'Not necessarily. Include any accessories you still have and mention what is missing.'],
              ].map(([q, a]) => <details key={q} className="group rounded-2xl border border-[#e4eae4] bg-white p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#26352a]">{q}<ChevronRight size={18} className="shrink-0 text-[#62806a] transition group-open:rotate-90" /></summary>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-[#778279]">{a}</p>
              </details>)}
            </div>
          </div>
        </section>

        {/* Quote */}
        <section id="camera-quote" className="scroll-mt-16 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8 rounded-[1.75rem] bg-[#183c29] px-7 py-9 text-white md:flex md:items-center md:justify-between md:px-10">
              <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b8d2bd]">Ready when you are</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Let’s find your gear a new home.</h2><p className="mt-2 text-sm text-white/65">A free quote is the first step. No pressure to proceed.</p></div>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#d5e6d8] md:mt-0"><CircleHelp size={18} /> Questions? Call <a className="underline underline-offset-4" href="tel:+19426603737">our team</a></div>
            </div>
            {selected && <div className="mb-5 flex items-center justify-between rounded-xl border border-[#d8e6da] bg-[#f4f8f4] px-5 py-4 text-sm"><span className="text-[#526458]">Selected item: <strong className="text-[#244a31]">{selected}</strong></span><button onClick={() => setSelected("")} className="font-semibold text-[#477d55]">Clear</button></div>}
            <QuoteFormSection selectedConsole={selected} />
          </div>
        </section>

        <LocalSEOSection device="cameras" intro={"Road2Resell accepts quote requests for selected DSLR, mirrorless and action cameras. Include the exact body model, shutter count if available, lens bundle and any sensor or autofocus issues."} whatWeReview={["Camera body model and shutter count if known", "Sensor, screen, buttons and ports", "Autofocus, stabilisation and recording", "Battery, charger, lens and accessories"]} faqs={[["Can I sell a camera body without a lens?", "Yes. Submit the camera body separately and list any accessories included."], ["Does shutter count matter?", "It can help describe camera usage. Include it if you know it, but do not guess."], ["Can I sell a camera with a lens kit?", "Yes. List the body and each included lens with its exact model."], ["Should I remove my memory card?", "Yes. Back up your files and remove memory cards before handover."]]} />
      <Footer />
      </div>
    </>
  );
};

export default Cameras;
