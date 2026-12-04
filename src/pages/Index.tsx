import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, ShieldCheck, Truck, Wallet, X } from "lucide-react";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import { SellHandoverScene } from "@/components/SellHandoverScene";

const categories = [
  { name: "Phones", detail: "iPhone, Samsung & more", image: "/images/phones.jpg", path: "/phones", number: "01" },
  { name: "Laptops", detail: "MacBook, Surface & PC", image: "/images/macbook.jpg", path: "/laptops", number: "02" },
  { name: "Tablets", detail: "iPad and Android tablets", image: "/images/ipads.jpg", path: "/tablets", number: "03" },
  { name: "Gaming", detail: "PlayStation, Xbox & more", image: "/images/ps5.jpg", path: "/gaming-consoles", number: "04" },
  { name: "Cameras", detail: "DSLR and mirrorless", image: "/images/cameras.jpg", path: "/cameras", number: "05" },
  { name: "Drones", detail: "DJI, Autel and more", image: "/images/dji.jpg", path: "/drones", number: "06" },
  { name: "Wearables", detail: "Apple Watch & Galaxy Watch", image: "/images/watches.jpg", path: "/smart-watches", number: "07" },
  { name: "Headphones", detail: "AirPods Max, Sony, Bose & more", image: "/images/amax.jpg", path: "/headphones", number: "08" },
  { name: "Camera lenses", detail: "Sony, Canon, Nikon & more", image: "/images/dslr2.jpg", path: "/camera-lenses", number: "09" },
  { name: "AI glasses", detail: "Ray-Ban Meta & smart glasses", image: "/images/others.jpg", path: "/ai-glasses", number: "10" },
  { name: "VR headsets", detail: "Meta Quest, PS VR2 & more", image: "/images/gaming.jpg", path: "/vr-headsets", number: "11" },
  { name: "Speakers", detail: "Sonos, Bose, JBL & more", image: "/images/spk.jpg", path: "/speakers", number: "12" },
  { name: "Gaming PCs", detail: "Custom builds and gaming desktops", image: "/images/gamingpc.jpg", path: "/gaming-pc", number: "13" },
];

const highlights = [
  { icon: Wallet, title: "A fair offer", copy: "Clear, competitive quotes based on your device and its condition." },
  { icon: Truck, title: "Doorstep convenience", copy: "Arrange a convenient pickup without making a trip across town." },
  { icon: ShieldCheck, title: "A straightforward process", copy: "Know what happens next, from your first quote to final payment." },
];

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [brandFilmOpen, setBrandFilmOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("rr-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".rr-reveal").forEach((el) => observer.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const scrollTo = (id: string) => { closeMenu(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      <Helmet>
        <title>Sell Electronics for Cash in Toronto & GTA | Road2Resell</title>
        <meta name="description" content="Sell used electronics for cash in Toronto and the GTA. Get a free quote for your iPhone, MacBook, iPad, camera, gaming PC, console, drone, AirPods Max and more with Road2Resell." />
        <meta name="keywords" content="sell used electronics Toronto, sell electronics for cash Toronto, sell iPhone Toronto, sell MacBook Toronto, sell iPad Toronto, sell gaming PC GTA, sell camera Toronto, sell AirPods Max Toronto" />
        <link rel="canonical" href="https://road2resell.ca/" />
        <meta property="og:title" content="Sell Used Electronics for Cash in Toronto & GTA | Road2Resell" />
        <meta property="og:description" content="We buy selected used electronics across Toronto and the GTA. Request a no-obligation cash offer for phones, laptops, cameras, gaming gear and more." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://road2resell.ca/" />
        <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "LocalBusiness", name: "Road2Resell", image: "https://road2resell.ca/logo2.png", url: "https://road2resell.ca", telephone: "+1-942-660-3737", areaServed: ["Toronto", "Brampton", "North York", "Scarborough", "Etobicoke", "Mississauga", "Vaughan", "Markham", "Richmond Hill", "Pickering"], description: "Road2Resell buys electronics across Toronto and the Greater Toronto Area with convenient pickup." })}</script>
      </Helmet>

      <div className="rr-site">
        <div className="rr-topline">WE BUY SELECT USED ELECTRONICS FOR CASH <span>Serving Toronto & the Greater Toronto Area</span></div>
        <header className={`rr-header ${scrolled ? "rr-header-scrolled" : ""}`}>
          <Link to="/" className="rr-brand" aria-label="Road2Resell home" onClick={closeMenu}>
            <img src="/logo2.png" alt="" />
            <span>road<span>2</span>resell</span>
          </Link>
          <nav className={`rr-nav ${menuOpen ? "rr-nav-open" : ""}`}>
            <button onClick={() => scrollTo("devices")}>Sell a device</button>
            <button onClick={() => scrollTo("how-it-works")}>How it works</button>
            <Link to="/shop" onClick={closeMenu}>Shop electronics</Link>
            <button onClick={() => scrollTo("why-road2resell")}>Why Road2Resell</button>
            <button className="rr-mobile-quote" onClick={() => scrollTo("get-quote")}>Get a quote <ArrowUpRight size={16} /></button>
          </nav>
          <div className="rr-header-actions">
            <a href="tel:+19426603737" className="rr-call">Call us</a>
            <button className="rr-cta rr-header-cta" onClick={() => scrollTo("get-quote")}>Get a quote <ArrowUpRight size={16} /></button>
            <button className="rr-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </header>

        <main>
          <section className="rr-hero" id="home">
            <div className="rr-hero-copy">
              <div className="rr-eyebrow"><span className="rr-eyebrow-dot" /> SELL USED ELECTRONICS FOR CASH IN TORONTO & THE GTA</div>
              <h1>Sell your used electronics<br />for <em>cash in Toronto & the GTA.</em></h1>
              <p className="rr-hero-intro">Have an old iPhone, MacBook, iPad, camera, gaming console or PC collecting dust? Road2Resell buys selected used electronics across Toronto and the GTA. Tell us what you want to sell, share its condition and request a no-obligation cash offer. If the offer works for you, we will confirm the handover and payment details.</p>
              <div className="rr-hero-actions">
                <button className="rr-cta rr-cta-large" onClick={() => scrollTo("get-quote")}>Get a cash offer <ArrowUpRight size={18} /></button>
                <button className="rr-text-link" onClick={() => scrollTo("devices")}>See what we buy <ArrowDownRight size={17} /></button>
              </div>
              <div className="rr-hero-proof"><div className="rr-proof-check"><Check size={15} /></div><span>Free quote request</span><i /> <span>No obligation</span><i /> <span>GTA handover options</span></div>
            </div>
            <div className="rr-hero-visual">
              <div className="rr-hero-orbit rr-orbit-one" /><div className="rr-hero-orbit rr-orbit-two" />
              <div className="rr-hero-image-wrap"><img className="rr-hero-device" src="/images/iphone.jpg" alt="A collection of modern smartphones" /></div>
              <div className="rr-hero-float rr-float-top"><span className="rr-float-kicker">YOUR OLD TECH STILL HAS VALUE</span><strong>Your old tech<br />still has value.</strong></div>
              <div className="rr-hero-float rr-float-bottom"><span className="rr-float-icon"><Check size={16} /></span><span><strong>Start with a free quote</strong><small>Tell us what you want to sell</small></span></div>
              <div className="rr-hero-index">01 <span>/</span> 04</div>
            </div>
            <div className="rr-hero-bottom"><span>GOOD TECH DESERVES A SECOND LIFE</span><span>SCROLL TO EXPLORE <ChevronDown size={14} /></span></div>
          </section>

          <section className="rr-intro-strip rr-reveal">
            <p>SELL YOUR USED TECH. SKIP THE GUESSWORK.</p><h2>Less hassle. A clear cash offer.<br /><span>More value from tech you no longer use.</span></h2>
            <div className="rr-intro-note">Looking to sell electronics for cash in Toronto or the GTA? Start with Road2Resell. Share the make, model and condition of your device, review the offer, and decide whether you want to go ahead. No pressure and no obligation to accept.</div>
          </section>

          <section className="rr-categories" id="devices">
            <div className="rr-section-heading rr-reveal"><div><div className="rr-eyebrow">WHAT WE BUY</div><h2>What used tech<br /><em>are you selling?</em></h2></div><p>We buy selected used iPhones, Samsung phones, MacBooks, laptops, iPads, cameras, lenses, gaming consoles, gaming PCs, drones, smartwatches, AirPods Max, headphones, VR headsets and speakers. Choose your device to request a quote.</p></div>
            <div className="rr-category-grid">
              {categories.map((item) => <Link to={item.path} className="rr-category-card rr-reveal" key={item.name}>
                <div className="rr-category-photo"><img src={item.image} alt={item.name} loading="lazy" /><span className="rr-category-number">{item.number}</span><span className="rr-category-arrow"><ArrowUpRight size={20} /></span></div>
                <div className="rr-category-meta"><div><h3>{item.name}</h3><p>{item.detail}</p></div><ArrowRight size={18} /></div>
              </Link>)}
            </div>
            <div className="rr-category-footer"><span>Not seeing your device?</span><Link to="/other-devices">Explore other electronics <ArrowUpRight size={15} /></Link><Link to="/shop">Shop electronics <ArrowUpRight size={15} /></Link></div>
            <div className="rr-sell-seo-copy rr-reveal">
              <div className="rr-eyebrow">SELL YOUR DEVICE IN TORONTO</div>
              <h2>Looking to sell your used electronics for cash?</h2>
              <p>Road2Resell is a Toronto and GTA electronics buyer for selected pre-owned technology. Start here if you want to <Link to="/phones">sell an iPhone or Samsung phone</Link>, <Link to="/laptops">sell a MacBook or laptop</Link>, <Link to="/tablets">sell an iPad</Link>, or <Link to="/gaming-consoles">sell a PlayStation or Xbox</Link>. We also review <Link to="/cameras">used cameras</Link>, <Link to="/camera-lenses">camera lenses</Link>, <Link to="/gaming-pc">gaming PCs</Link>, <Link to="/drones">DJI drones</Link>, <Link to="/smart-watches">Apple Watches</Link>, <Link to="/headphones">AirPods Max and selected headphones</Link>, <Link to="/vr-headsets">VR headsets</Link>, <Link to="/ai-glasses">AI glasses</Link> and <Link to="/speakers">speakers</Link>.</p>
              <p>To sell electronics in Toronto, Mississauga, Brampton, Vaughan, Markham, Richmond Hill, North York, Scarborough or Etobicoke, submit your device details and postal code. We will confirm whether the model is eligible and what handover options are available in your area.</p>
            </div>
          </section>

          <section className="rr-feature-story">
            <div className="rr-feature-image"><img src="/images/macbook.jpg" alt="MacBook laptop product" loading="lazy" /><div className="rr-feature-image-label">TECH MOVES ON. VALUE DOESN'T HAVE TO.</div></div>
            <div className="rr-feature-copy rr-reveal"><div className="rr-eyebrow rr-eyebrow-light">A MORE THOUGHTFUL UPGRADE</div><h2>Make room for<br />what's <em>next.</em></h2><p>Your old device could be exactly what someone else is looking for. Reselling helps keep useful technology in circulation while putting value back in your hands.</p><button className="rr-light-link" onClick={() => scrollTo("how-it-works")}>Discover how it works <ArrowUpRight size={17} /></button><div className="rr-feature-caption">A fresh start for your tech — and for you.</div></div>
          </section>

          <section className="rr-brand-film rr-reveal" aria-labelledby="rr-film-title">
            <div className="rr-film-copy">
              <div className="rr-eyebrow rr-eyebrow-light">THE ROAD2RESELL STORY</div>
              <h2 id="rr-film-title">Good tech deserves<br /><em>a next chapter.</em></h2>
              <p>See how Road2Resell makes it easier to move on from the devices you no longer need.</p>
              <span className="rr-film-meta">A SHORT FILM · ROAD2RESELL</span>
            </div>
            <div className={`rr-film-player ${brandFilmOpen ? "rr-film-playing" : ""}`}>
              {brandFilmOpen ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/JPQ2tL2R3GU?autoplay=1&rel=0"
                  title="Sell Electronics in Toronto GTA — Road2Resell"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button className="rr-film-poster" onClick={() => setBrandFilmOpen(true)} aria-label="Play the Road2Resell brand video">
                  <img src="https://img.youtube.com/vi/JPQ2tL2R3GU/hqdefault.jpg" alt="Road2Resell video preview" loading="lazy" />
                  <span className="rr-film-play"><span>▶</span></span>
                  <span className="rr-film-poster-caption">PLAY THE FILM <ArrowUpRight size={15} /></span>
                </button>
              )}
            </div>
          </section>

          <section className="rr-process" id="how-it-works">
            <div className="rr-section-heading rr-reveal"><div><div className="rr-eyebrow">THREE SIMPLE STEPS</div><h2>Easy does <em>it.</em></h2></div><p>Selling your electronics shouldn't feel like another project. We've kept the process clear and convenient.</p></div>
            <div className="rr-process-grid">
              {[{n:"01",title:"Tell us what you have",copy:"Choose your device, share its condition and send us a few details."},{n:"02",title:"Get your offer",copy:"Our team reviews the information and gets back to you with a quote."},{n:"03",title:"Meet, hand over & get paid",copy:"Arrange the next step with our team and complete your sale."}].map((step) => <div className="rr-process-card rr-reveal" key={step.n}><span>{step.n}</span><div className="rr-process-line" /><h3>{step.title}</h3><p>{step.copy}</p></div>)}
            </div>
          </section>

          <SellHandoverScene productName="your used device" productImage="/images/iphone.jpg" />

          <section className="rr-benefits" id="why-road2resell">
            <div className="rr-benefits-head rr-reveal"><div className="rr-eyebrow rr-eyebrow-light">THE ROAD2RESELL DIFFERENCE</div><h2>Good tech. Good people.<br /><em>Good experience.</em></h2><p>We aim to make selling used electronics clear: share accurate device details, review the offer and decide whether it works for you. No pressure to accept.</p></div>
            <div className="rr-benefit-list">{highlights.map(({ icon: Icon, title, copy }, i) => <div className="rr-benefit-row rr-reveal" key={title}><span className="rr-benefit-num">0{i + 1}</span><span className="rr-benefit-icon"><Icon size={22} strokeWidth={1.5} /></span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight className="rr-benefit-arrow" size={20} /></div>)}</div>
          </section>

          <section className="rr-quote-intro rr-reveal"><div className="rr-eyebrow">YOUR NEXT STEP IS A SIMPLE ONE</div><h2>Ready to sell your<br />used tech for <em>cash?</em></h2><p>Tell us what you have, where you are in the GTA and what condition it is in. Start your free quote request today.</p></section>
          <div className="rr-quote-shell" id="get-quote"><QuoteFormSection /></div>

          <section id="locations" className="bg-[#f5f7f3] px-6 py-16 md:px-12 md:py-24"><div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[.8fr_1.2fr]"><div><div className="rr-eyebrow">TORONTO & GREATER TORONTO AREA</div><h2 className="mt-4 text-4xl font-semibold tracking-tight">Sell used electronics for cash across Toronto & the GTA.</h2><p className="mt-5 text-sm leading-7 text-[#68766c]">Want to sell used electronics in Toronto, Mississauga, Brampton or elsewhere in the GTA? Road2Resell reviews quote requests for selected devices and confirms pickup or handover options by postal code. These are service areas, not a list of retail storefronts.</p><a href="#get-quote" className="mt-6 inline-flex rounded-full bg-[#214b35] px-6 py-3 text-sm font-semibold text-white">Check service availability</a></div><div><h3 className="text-xl font-semibold">Service areas</h3><p className="mt-3 text-sm leading-7 text-[#758078]">Toronto, North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan, Markham, Richmond Hill and Pickering. Availability is confirmed by location.</p><h3 className="mt-8 text-xl font-semibold">Frequently asked questions</h3><div className="mt-4 divide-y divide-[#dfe7de] border-y border-[#dfe7de]"><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">What used electronics does Road2Resell buy?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">We buy selected used phones, laptops, tablets, gaming consoles, gaming PCs, cameras, camera lenses, drones, smartwatches, AirPods Max, selected headphones, speakers, VR headsets, AI glasses and other electronics. We do not buy standard AirPods or AirPods Pro earbuds. Acceptance depends on model and condition.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">How do I get a quote?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">Choose the closest device category, provide its brand and model, describe its condition and submit your contact details. The team will review the information and follow up about an offer.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">Will Road2Resell offer more than a store trade-in?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">Our offers depend on the device, condition and current resale demand. Request a quote and compare it with retailer trade-in and marketplace offers. We aim to make a competitive offer, but we do not claim to beat every store price.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">Is pickup available everywhere in the GTA?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">Pickup is subject to location and scheduling. Share your postal code when requesting a quote and the team can confirm available arrangements.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">When will I be paid?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">Payment timing and method are confirmed for the transaction. Payment follows the agreed handover and any required device inspection; it is not guaranteed instantly before assessment.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">Do I have to accept the quote?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">No. A quote request is a way to start a conversation. Review the offer and terms, and proceed only if you are comfortable.</p></details></div></div></div></section>

          <section className="rr-final-cta"><div><div className="rr-eyebrow rr-eyebrow-light">ROAD2RESELL</div><h2>Sell your tech.<br /><em>Get a fresh start.</em></h2></div><button className="rr-final-button" onClick={() => scrollTo("get-quote")}>Start your quote <ArrowUpRight size={19} /></button><div className="rr-final-watermark">R2R</div></section>
        </main>

        <footer className="rr-footer"><div className="rr-footer-main"><Link to="/" className="rr-brand rr-footer-brand"><img src="/logo2.png" alt="" /><span>road<span>2</span>resell</span></Link><p>We buy selected used electronics across Toronto and the GTA. Request a quote for your device.</p><div className="rr-footer-links"><Link to="/accepted-devices">Accepted devices</Link><Link to="/shop">Shop</Link><a href="tel:+19426603737">Call us</a><a href="mailto:info@road2resell.ca">Email us</a></div></div><div className="rr-footer-bottom"><span>© {new Date().getFullYear()} Road2Resell. All rights reserved.</span><span>Serving Toronto & the Greater Toronto Area</span><a href="/sitemap.xml">Sitemap <ArrowUpRight size={12} /></a></div></footer>
      </div>
    </>
  );
};

export default Index;
