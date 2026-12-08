import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, ShieldCheck, Truck, Wallet, X } from "lucide-react";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import { SellHandoverScene } from "@/components/SellHandoverScene";

const categories = [
  { name: "iPhone", detail: "Sell used iPhone for cash", image: "/images/iphone.jpg", path: "/iphone", number: "01" },
  { name: "Smartphones", detail: "Samsung, Google Pixel & more", image: "/images/smartphones-homepage.webp", path: "/phones", number: "02" },
  { name: "MacBook", detail: "Sell MacBook Air & Pro for cash", image: "/images/macbook.jpg", path: "/macbook", number: "03" },
  { name: "Laptops and Gaming Laptops", detail: "Dell, HP, Lenovo, ASUS & more", image: "/images/laptops.jpg", path: "/laptops", number: "04" },
  { name: "Gaming Consoles", detail: "PlayStation, Xbox & Nintendo", image: "/images/rr-gaming-consoles.jpg", path: "/gaming-consoles", number: "05" },
  { name: "iPads", detail: "Sell used iPad for cash", image: "/images/ipad.jpg", path: "/ipad", number: "06" },
  { name: "Tablets", detail: "Samsung, Surface & Android tablets", image: "/images/ipads.jpg", path: "/tablets", number: "07" },
  { name: "Drones", detail: "DJI drones only", image: "/images/dji.jpg", path: "/drones", number: "08" },
  { name: "AI Glasses", detail: "Ray-Ban Meta & smart glasses", image: "/images/rr-ai-glasses.jpg", path: "/ai-glasses", number: "09" },
  { name: "Cameras", detail: "DSLR and mirrorless", image: "/images/cameras.jpg", path: "/cameras", number: "10" },
  { name: "Camera Lenses", detail: "Sony, Canon, Nikon & more", image: "/images/rr-camera-lenses.jpg", path: "/camera-lenses", number: "11" },
  { name: "Headphones", detail: "AirPods Max, Sony, Bose & more", image: "/images/amax.jpg", path: "/headphones", number: "12" },
  { name: "Smart Watches", detail: "Apple Watch, Galaxy Watch & more", image: "/images/watches.jpg", path: "/smart-watches", number: "13" },
  { name: "VR Headsets", detail: "Meta Quest, PS VR2 & more", image: "/images/rr-vr-headset.webp", path: "/vr-headsets", number: "14" },
  { name: "Gaming PC", detail: "Custom builds and gaming desktops", image: "/images/gamingpc.jpg", path: "/gaming-pc", number: "15" },
  { name: "Speakers", detail: "Sonos, Bose, JBL & more", image: "/images/rr-speakers.webp", path: "/speakers", number: "16" },
];

const highlights = [
  { icon: Wallet, title: "A fair offer", copy: "Get a free cash quote for the device you want to sell." },
  { icon: Truck, title: "Doorstep convenience", copy: "We provide free doorstep pickup throughout the GTA." },
  { icon: ShieldCheck, title: "A straightforward process", copy: "Once the sale is agreed, we pay cash on the spot." },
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
  const scrollTo = (id: string) => {
    closeMenu();
    const section = document.getElementById(id);
    const target = id === "get-quote" ? (section?.querySelector(".rr-early-quote-form") as HTMLElement | null) ?? section : section;
    if (target) {
      const header = document.querySelector(".rr-header") as HTMLElement | null;
      const offset = (header?.getBoundingClientRect().height ?? 0) + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <Helmet>
        <title>Sell Electronics for Cash in Toronto & GTA | Road2Resell</title>
        <meta name="description" content="Sell used electronics for cash in Toronto and the GTA. Get a free quote for your iPhone, MacBook, iPad, camera, gaming PC, console, DJI drone, AirPods Max and more with Road2Resell." />
        <meta name="keywords" content="sell used electronics Toronto, sell electronics for cash Toronto, sell iPhone Toronto, sell MacBook Toronto, sell iPad Toronto, sell gaming PC GTA, sell camera Toronto, sell AirPods Max Toronto" />
        <link rel="canonical" href="https://road2resell.ca/" />
        <meta property="og:title" content="Sell Used Electronics for Cash in Toronto & GTA | Road2Resell" />
        <meta property="og:description" content="We buy used electronics across Toronto and the GTA with free doorstep pickup and cash paid on the spot. Request a no-obligation cash offer for phones, laptops, cameras, gaming gear and more." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://road2resell.ca/" />
        <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "LocalBusiness", name: "Road2Resell", image: "https://road2resell.ca/logo2.png", url: "https://road2resell.ca", telephone: "+1-942-660-3737", areaServed: ["Toronto", "Brampton", "North York", "Scarborough", "Etobicoke", "Mississauga", "Vaughan", "Markham", "Richmond Hill", "Pickering"], description: "Road2Resell buys used electronics in Toronto and throughout the GTA, with free doorstep pickup and cash payment on the spot." })}</script>
      </Helmet>

      <div className="rr-site">
        <div className="rr-topline">WE BUY USED ELECTRONICS FOR CASH <span>Serving Toronto & the Greater Toronto Area</span></div>
        <header className={`rr-header ${scrolled ? "rr-header-scrolled" : ""}`}>
          <Link to="/" className="rr-brand" aria-label="Road2Resell home" onClick={closeMenu}>
        <span className="rr-wordmark"><b>Road2</b><strong>Resell</strong></span>
          </Link>
          <nav className={`rr-nav ${menuOpen ? "rr-nav-open" : ""}`}>
            <button onClick={() => scrollTo("devices")}>Sell a device</button>
            <button onClick={() => scrollTo("how-it-works")}>How it works</button>
            <Link to="/shop" onClick={closeMenu}>Shop electronics</Link>
            <button onClick={() => scrollTo("why-road2resell")}>Why Road2Resell</button>
            <button className="rr-mobile-quote" onClick={() => scrollTo("get-quote")}>Get a free cash quote <ArrowUpRight size={16} /></button>
          </nav>
          <div className="rr-header-actions">
            <a href="tel:+19426603737" className="rr-call">Call us</a>
            <button className="rr-cta rr-header-cta" onClick={() => scrollTo("get-quote")}>Get a free cash quote <ArrowUpRight size={16} /></button>
            <button className="rr-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </header>

        <main>
          <section className="rr-hero rr-hero-text-only" id="home">
            <div className="rr-hero-copy">
              <h1>Sell electronics<br />for cash<br /><em>in Toronto &<br />across the GTA.</em></h1>
              <p className="rr-hero-intro">Have an iPhone, MacBook, tablet, camera, gaming console, DJI drone, smartwatch or gaming PC to sell? Road2Resell buys used electronics across Toronto and the GTA. Get a free quote, enjoy free doorstep pickup throughout the GTA, and receive cash on the spot. We do what we say — no store visit, no shipping and no waiting for an e-transfer.</p>
              <div className="rr-hero-actions">
                <button className="rr-cta rr-cta-large" onClick={() => scrollTo("get-quote")}>Get a cash offer <ArrowUpRight size={18} /></button>
                <a className="rr-call-large" href="tel:+19426603737"><span>Call Road2Resell</span><strong>(942) 660-3737</strong></a>
                <button className="rr-text-link" onClick={() => scrollTo("devices")}>See what we buy <ArrowDownRight size={17} /></button>
              </div>
              <div className="rr-hero-proof"><div className="rr-proof-check"><Check size={15} /></div><span>Free quote request</span><i /> <span>No obligation</span><i /> <span>Free GTA doorstep pickup</span></div>
            </div>
            <div className="rr-home-hero-art"><img src="/images/rr-phone-offer-comparison.png" alt="Compare cash offers: other offers $300, Road2Resell $450" /></div>
            <div className="rr-hero-bottom"><span>GOOD TECH DESERVES A SECOND LIFE</span><span>SCROLL TO EXPLORE <ChevronDown size={14} /></span></div>
          </section>



          <section className="rr-categories" id="devices">
            <div className="rr-section-heading rr-reveal"><div><div className="rr-eyebrow">WHAT WE BUY</div><h2>What used tech<br /><em>are you selling?</em></h2></div><p>We buy used iPhones, Samsung phones, MacBooks, laptops, iPads, cameras, lenses, gaming consoles, gaming PCs, DJI DJI drones, smartwatches, AirPods Max, headphones, VR headsets and speakers. Choose your device and get a free cash quote. We pick up across the GTA and pay cash on the spot.</p></div>
            <div className="rr-category-grid">
              {categories.map((item) => <Link to={item.path} className="rr-category-card rr-reveal" key={item.name}>
                <div className="rr-category-photo"><img src={item.image} alt={item.name} loading="lazy" /><span className="rr-category-number">{item.number}</span><span className="rr-category-arrow"><ArrowUpRight size={20} /></span></div>
                <div className="rr-category-meta"><div><h3>{item.name}</h3><p>{item.detail}</p></div><ArrowRight size={18} /></div>
              </Link>)}
            </div>
            <div className="rr-category-footer"><span>Not seeing your device?</span><Link to="/other-devices">Explore other electronics <ArrowUpRight size={15} /></Link><Link to="/shop">Shop electronics <ArrowUpRight size={15} /></Link></div>

          </section>

          <section className="rr-early-quote" id="get-quote" aria-label="Get a free cash quote for used electronics">
            <div className="rr-early-quote-copy"><div className="rr-eyebrow">SELL ELECTRONICS FOR CASH IN TORONTO & GTA</div><h2>Get your free<br/><em>cash quote.</em></h2><p>Tell us what you want to sell. We provide free doorstep pickup throughout the GTA and pay cash on the spot.</p><div className="rr-early-promise"><span><Check size={15}/> Free GTA-wide pickup</span><span><Check size={15}/> Cash paid on the spot</span></div></div>
            <div className="rr-early-quote-form"><QuoteFormSection /></div>
          </section>
          <section className="rr-home-support-copy" aria-label="More about selling electronics with Road2Resell">
            <div className="rr-home-support-main">
              <div className="rr-eyebrow">SELL USED ELECTRONICS FOR CASH IN TORONTO & GTA</div>
              <h2>Sell your used electronics.<br /><em>Free GTA pickup. Cash on the spot.</em></h2>
              <p>Looking to sell electronics for cash in Toronto or the GTA? Road2Resell makes it simple: request your quote, we come to your doorstep anywhere across the GTA, and you get paid in cash on the spot.</p>
            </div>
            <div className="rr-home-support-seo">
              <div className="rr-eyebrow">SELL YOUR DEVICE IN TORONTO</div>
              <h3>Looking to sell your used electronics for cash?</h3>
              <p>Road2Resell buys used electronics for cash in Toronto and across the Greater Toronto Area. Start here if you want to <Link to="/phones">sell a smartphone</Link> or <Link to="/iphone">sell an iPhone</Link>, <Link to="/laptops">sell a laptop</Link> or <Link to="/macbook">sell a MacBook</Link>, <Link to="/tablets">sell a tablet</Link> or <Link to="/ipad">sell an iPad</Link>, or <Link to="/gaming-consoles">sell a PlayStation or Xbox</Link>. We also review <Link to="/cameras">used cameras</Link>, <Link to="/camera-lenses">camera lenses</Link>, <Link to="/gaming-pc">gaming PCs</Link>, <Link to="/drones">DJI drones</Link>, <Link to="/smart-watches">Apple Watches</Link>, <Link to="/headphones">AirPods Max and eligible headphones</Link>, <Link to="/vr-headsets">VR headsets</Link>, <Link to="/ai-glasses">AI glasses</Link> and <Link to="/speakers">speakers</Link>.</p>
              <p>Road2Resell provides free doorstep pickup throughout Toronto and the GTA, including Mississauga, Brampton, Vaughan, Markham, Richmond Hill, North York, Scarborough and Etobicoke. Once your device is assessed and the sale is agreed, we pay cash on the spot.</p>
            </div>
          </section>
          <section className="rr-feature-story">
            <div className="rr-feature-image"><img src="/images/macbook.jpg" alt="MacBook laptop product" loading="lazy" /><div className="rr-feature-image-label">TECH MOVES ON. VALUE DOESN'T HAVE TO.</div></div>
            <div className="rr-feature-copy rr-reveal"><div className="rr-eyebrow rr-eyebrow-light">A MORE THOUGHTFUL UPGRADE</div><h2>Make room for<br />what's <em>next.</em></h2><p>Sell your used electronics locally instead of letting them sit unused. Road2Resell comes to you anywhere in the GTA, collects your device and pays cash on the spot.</p><button className="rr-light-link" onClick={() => scrollTo("how-it-works")}>Discover how it works <ArrowUpRight size={17} /></button><div className="rr-feature-caption">A fresh start for your tech — and for you.</div></div>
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

          <section className="rr-offer-compare rr-reveal" aria-label="Compare your electronics cash offer">
            <div><div className="rr-eyebrow">GET A CASH OFFER THAT WORKS FOR YOU</div><h2>Before you sell,<br/><em>compare your options.</em></h2><p>Already received an offer from another store? Tell us what device you have and request a direct cash offer from Road2Resell. We make it easy to compare before you decide.</p></div>
            <div className="rr-offer-card"><span className="rr-offer-label">YOUR ROAD2RESELL OFFER</span><strong>Get a free<br/>cash quote</strong><small>Plus free doorstep pickup throughout the GTA and cash paid on the spot.</small><button className="rr-cta" onClick={() => scrollTo("get-quote")}>Compare your offer <ArrowUpRight size={17}/></button></div>
          </section>
          <section className="rr-process" id="how-it-works">
            <div className="rr-section-heading rr-reveal"><div><div className="rr-eyebrow">THREE SIMPLE STEPS</div><h2>Easy does <em>it.</em></h2></div><p>Sell your used electronics in Toronto and the GTA in three straightforward steps. We handle pickup at your doorstep and pay cash on the spot.</p></div>
            <div className="rr-process-grid">
              {[{n:"01",title:"Tell us what you're selling",copy:"Choose your device and tell us its model and condition."},{n:"02",title:"Get your cash quote",copy:"Our team reviews your device details and gives you a cash offer."},{n:"03",title:"We come to you. You get cash.",copy:"We pick up your device at your doorstep anywhere in the GTA and pay cash on the spot."}].map((step) => <div className="rr-process-card rr-reveal" key={step.n}><span>{step.n}</span><div className="rr-process-line" /><h3>{step.title}</h3><p>{step.copy}</p></div>)}
            </div>
          </section>
<section className="rr-benefits" id="why-road2resell">
            <div className="rr-benefits-head rr-reveal"><div className="rr-eyebrow rr-eyebrow-light">THE ROAD2RESELL DIFFERENCE</div><h2>Good tech. Good people.<br /><em>Good experience.</em></h2><p>Free doorstep pickup throughout the GTA. Cash payment on the spot. No shipping, no store visit and no confusing process. Road2Resell does what it says.</p></div>
            <div className="rr-benefit-list">{highlights.map(({ icon: Icon, title, copy }, i) => <div className="rr-benefit-row rr-reveal" key={title}><span className="rr-benefit-num">0{i + 1}</span><span className="rr-benefit-icon"><Icon size={22} strokeWidth={1.5} /></span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight className="rr-benefit-arrow" size={20} /></div>)}</div>
          </section>

          

          <section id="locations" className="bg-[#f5f7f3] px-6 py-16 md:px-12 md:py-24"><div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[.8fr_1.2fr]"><div><div className="rr-eyebrow">TORONTO & GREATER TORONTO AREA</div><h2 className="mt-4 text-4xl font-semibold tracking-tight">Sell used electronics for cash across Toronto & the GTA.</h2><p className="mt-5 text-sm leading-7 text-[#68766c]">Want to sell used electronics in Toronto, Mississauga, Brampton or elsewhere in the GTA? Road2Resell provides free doorstep pickup throughout the GTA. We come to you, collect your device and pay cash on the spot when we collect your device and complete the sale.</p><a href="#get-quote" className="mt-6 inline-flex rounded-full bg-[#214b35] px-6 py-3 text-sm font-semibold text-white">Check service availability</a></div><div><h3 className="text-xl font-semibold">Service areas</h3><p className="mt-3 text-sm leading-7 text-[#758078]">Toronto, North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan, Markham, Richmond Hill, Pickering and communities throughout the Greater Toronto Area. Free doorstep pickup throughout the GTA.</p><h3 className="mt-8 text-xl font-semibold">Frequently asked questions</h3><div className="mt-4 divide-y divide-[#dfe7de] border-y border-[#dfe7de]"><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">What used electronics does Road2Resell buy?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">We buy used phones, laptops, tablets, gaming consoles, gaming PCs, cameras, camera lenses, DJI drones, smartwatches, AirPods Max, headphones, speakers, VR headsets, AI glasses and other electronics. We do not buy standard AirPods or AirPods Pro earbuds. Acceptance depends on model and condition.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">How do I get a quote?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">Choose the closest device category, provide its brand and model, describe its condition and submit your contact details. The team will review the information and follow up about an offer.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">Will Road2Resell offer more than a store trade-in?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">Our offers depend on the device, condition and current resale demand. Request a quote and compare it with retailer trade-in and marketplace offers. We aim to make a competitive offer, but we do not claim to beat every store price.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">Is pickup available everywhere in the GTA?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">Yes. Road2Resell provides free doorstep pickup throughout the GTA. Tell us your location when requesting a quote and our team will arrange the pickup with you.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">When will I be paid?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">We pay cash on the spot when we collect your device and the sale is completed.</p></details><details className="py-4"><summary className="cursor-pointer text-sm font-semibold">Do I have to accept the quote?</summary><p className="mt-3 text-sm leading-7 text-[#758078]">No. A quote request is a way to start a conversation. Review the offer and terms, and proceed only if you are comfortable.</p></details></div></div></div></section>

          <section className="rr-final-cta"><div><div className="rr-eyebrow rr-eyebrow-light">ROAD2RESELL</div><h2>Sell your tech.<br /><em>Get a fresh start.</em></h2></div><button className="rr-final-button" onClick={() => scrollTo("get-quote")}>Start your quote <ArrowUpRight size={19} /></button><div className="rr-final-watermark">R2R</div></section>
        </main>
<SellHandoverScene />
<footer className="rr-footer"><div className="rr-footer-main"><Link to="/" className="rr-brand rr-footer-brand"><img src="/logo2.png" alt="" /><span className="rr-wordmark"><b>Road2</b><strong>Resell</strong></span></Link><p>Sell used electronics for cash in Toronto & the GTA. Free doorstep pickup. Cash on the spot.</p><div className="rr-footer-links"><Link to="/accepted-devices">Accepted devices</Link><Link to="/shop">Shop</Link><a href="tel:+19426603737">Call us</a><a href="mailto:info@road2resell.ca">Email us</a></div></div><div className="rr-footer-bottom"><span>© {new Date().getFullYear()} Road2Resell. All rights reserved.</span><span>Serving Toronto & the Greater Toronto Area</span><a href="/sitemap.xml">Sitemap <ArrowUpRight size={12} /></a></div></footer>
      </div>
    </>
  );
};

export default Index;
