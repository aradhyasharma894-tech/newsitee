import { openProductPage } from "@/lib/productNavigation";
import ProductExperience3D from "@/components/experience/ProductExperience3D";
import BrandVideo from "@/components/experience/BrandVideo";
import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Check, ChevronDown, Laptop, ShieldCheck, Sparkles, Truck, Wallet } from "lucide-react";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

type DeviceGroup = "MacBook Air" | "MacBook Pro" | "Windows laptop" | "Gaming PC";

const modelGroups: { title: DeviceGroup; subtitle: string; models: string[] }[] = [
  {
    title: "MacBook Air",
    subtitle: "Thin, light and ready for its next owner.",
    models: ["MacBook Air 15-inch (M4)", "MacBook Air 13-inch (M4)", "MacBook Air 15-inch (M3)", "MacBook Air 13-inch (M3)", "MacBook Air M2", "MacBook Air M1", "Earlier MacBook Air"],
  },
  {
    title: "MacBook Pro",
    subtitle: "Pro performance, across generations.",
    models: ["MacBook Pro 16-inch (M4 Pro / Max)", "MacBook Pro 14-inch (M4 Pro / Max)", "MacBook Pro 14-inch (M4)", "MacBook Pro M3 series", "MacBook Pro M2 series", "MacBook Pro M1 series", "Intel MacBook Pro"],
  },
  {
    title: "Windows laptop",
    subtitle: "Premium, business and everyday notebooks.",
    models: ["Dell XPS", "Dell Inspiron", "HP Spectre", "HP Envy", "Lenovo ThinkPad", "Lenovo Yoga", "ASUS Zenbook", "Microsoft Surface Laptop", "Acer Swift", "MSI laptops", "Razer Blade", "Other Windows laptop"],
  },
  {
    title: "Gaming PC",
    subtitle: "Custom builds, prebuilt towers and gaming laptops.",
    models: ["Custom gaming desktop", "Prebuilt gaming desktop", "Gaming laptop", "Gaming PC with RTX graphics", "Other gaming setup"],
  },
];

const faqs = [
  { q: "Which MacBook models can I sell?", a: "You can request a quote for MacBook Air and MacBook Pro models, including Apple Silicon and Intel generations. Choose the closest model above and add its year, chip, memory and storage in your request." },
  { q: "Do you buy Windows laptops?", a: "Yes. We consider laptops from Dell, HP, Lenovo, ASUS, Acer, MSI, Razer, Microsoft and other manufacturers. Share the exact model and specifications for review." },
  { q: "Can I sell a gaming PC?", a: "Yes. We consider gaming desktops, custom-built PCs and gaming laptops. Include the processor, graphics card, RAM, storage and a few photos of the setup." },
  { q: "Does my laptop need to be in perfect condition?", a: "No. Tell us honestly about scratches, dents, battery condition, screen issues or other faults. Condition and functionality help us assess the device." },
  { q: "What should I do before handing over my laptop?", a: "Back up your files, sign out of personal accounts, disable activation or firmware locks where applicable, and erase your data after you have confirmed your backup." },
  { q: "How does payment work?", a: "After the device is collected and inspected, payment is arranged using the method agreed with the Road2Resell team." },
];

const Laptops = () => {
  const [selectedModel, setSelectedModel] = useState("MacBook Air 13-inch (M4)");
  const [activeGroup, setActiveGroup] = useState<DeviceGroup>("MacBook Air");
  const [finish, setFinish] = useState("Silver");
  const [isOpen, setIsOpen] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeModels = useMemo(() => modelGroups.find((group) => group.title === activeGroup)?.models ?? [], [activeGroup]);

  const selectGroup = (group: DeviceGroup) => {
    setActiveGroup(group);
    const next = modelGroups.find((item) => item.title === group)?.models[0] ?? "";
    setSelectedModel(next);
  };

  const goToQuote = () => document.getElementById("laptop-quote")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <Helmet>
        <title>Sell MacBooks & Laptops in Toronto & GTA | Road2Resell</title>
        <meta name="description" content="Request a quote for a used MacBook, Windows laptop or computer in Toronto and the GTA. Include model, processor, memory, storage and condition." />
        <link rel="canonical" href="https://road2resell.ca/laptops" />
        <meta property="og:title" content="Sell MacBook & Laptops for Cash | Road2Resell" />
        <meta property="og:description" content="A simple way to sell your MacBook, laptop or gaming PC. Get a free quote from Road2Resell." />
        <meta property="og:image" content="https://road2resell.ca/images/macbook.jpg" />
      </Helmet>

      <div className="rr-laptop-page min-h-screen bg-white text-[#17231d]">
        <Header />

        <section className="rr-laptop-hero relative overflow-hidden">
          <div className="rr-hero-copy">
            <div className="rr-eyebrow"><span /> THE NEXT CHAPTER STARTS HERE</div>
            <h1>Sell laptops in<br /><em>Toronto & GTA.</em></h1>
            <p>Make room for what’s next. Sell your MacBook, Windows laptop or gaming PC with a straightforward quote and convenient collection.</p>
            <div className="rr-hero-actions">
              <button className="rr-button rr-button-dark" onClick={goToQuote}>Get your quote <ArrowRight size={17} /></button>
              <a className="rr-text-link" href="#choose-device">Explore devices <ArrowDown size={16} /></a>
            </div>
            <div className="rr-proofline"><span><Check size={14} /> Free, no-obligation quote</span><span><Check size={14} /> Convenient doorstep service</span></div>
          </div>

          <div className="rr-laptop-stage" aria-label="Animated illustration of a laptop opening">
            <div className="rr-stage-glow" />
            <div className={`rr-macbook-scene ${isOpen ? "is-open" : "is-closed"}`} key={replayKey}>
              <div className="rr-screen-hinge">
                <div className="rr-screen-shell">
                  <div className="rr-screen-bezel">
                    <div className="rr-screen-camera" />
                    <div className="rr-screen-display">
                      <div className="rr-display-orb" />
                      <div className="rr-display-wordmark">Make room<br /><i>for more.</i></div>
                      <div className="rr-display-caption">ROAD2RESELL · SECOND LIFE, FIRST CLASS</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rr-laptop-base">
                <div className="rr-keyboard" />
                <div className="rr-trackpad" />
                <div className="rr-front-lip" />
              </div>
            </div>
            <div className="rr-stage-reflection" />
            <div className="rr-stage-caption"><span>01 / PRODUCT STORY</span><span>DESIGNED TO MOVE FORWARD</span></div>
            <button className="rr-stage-control" onClick={() => { setIsOpen((value) => !value); setReplayKey((value) => value + 1); }}>
              {isOpen ? "Close display" : "Open display"} <span>↗</span>
            </button>
          </div>
          <div className="rr-hero-bottom"><span>ROAD2RESELL / LAPTOPS</span><span>TORONTO · GTA</span></div>
        </section>

        <section className="rr-intro-strip">
          <p>GOOD TECH DESERVES A GOOD NEXT HOME.</p>
          <span>Apple · Dell · HP · Lenovo · ASUS · Microsoft · MSI · Razer</span>
        </section>

        <ProductExperience3D kind="laptop" eyebrow="THE PRODUCT LAB / 02" title="Precision, in three dimensions." description="Rotate a live 3D laptop concept and explore its display, keyboard and aluminium form. Use your mouse, trackpad or finger to change the viewing angle." />
        <BrandVideo eyebrow="THE MAC FILM" title="Power for what comes next." description="Watch Apple's official MacBook Pro product film, then select your MacBook or laptop model to start a quote." videoId="xWfNhWn88Bc" label="The new 14-inch MacBook Pro — Apple" />

        <section id="choose-device" className="rr-model-section">
          <div className="rr-section-heading">
            <div><div className="rr-eyebrow"><span /> FIND YOUR DEVICE</div><h2>Choose what<br /><em>you’re selling.</em></h2></div>
            <p>Pick a device family, then select the closest model. We’ll carry your selection into the quote form so you don’t have to enter it twice.</p>
          </div>

          <div className="rr-selector-layout">
            <div className="rr-group-list" role="tablist" aria-label="Laptop categories">
              {modelGroups.map((group, index) => (
                <button key={group.title} role="tab" aria-selected={activeGroup === group.title} className={`rr-group-tab ${activeGroup === group.title ? "active" : ""}`} onClick={() => selectGroup(group.title)}>
                  <span className="rr-tab-number">0{index + 1}</span><span className="rr-tab-name">{group.title}</span><ArrowRight size={17} />
                </button>
              ))}
            </div>
            <div className="rr-model-panel" role="tabpanel">
              <div className="rr-model-panel-head"><div><h3>{activeGroup}</h3><p>{modelGroups.find((group) => group.title === activeGroup)?.subtitle}</p></div><span>{activeModels.length.toString().padStart(2, "0")} MODELS</span></div>
              <div className="rr-model-grid">
                {activeModels.map((model) => (
                  <button key={model} className={`rr-model-option ${selectedModel === model ? "selected" : ""}`} onClick={() => openProductPage("laptops", model)}>
                    <span>{model}</span>{selectedModel === model ? <Check size={17} /> : <ArrowRight size={16} />}
                  </button>
                ))}
              </div>
              <div className="rr-selection-footer"><span>SELECTED DEVICE</span><strong>{selectedModel}</strong><button onClick={goToQuote}>Continue to quote <ArrowRight size={16} /></button></div>
            </div>
          </div>
        </section>

        <section className="rr-finish-section">
          <div className="rr-finish-visual">
            <div className={`rr-finish-device finish-${finish.toLowerCase()}`}>
              <div className="rr-finish-screen"><div className="rr-finish-screen-light" /></div>
              <div className="rr-finish-keyboard"><div className="rr-finish-keys" /></div>
            </div>
            <div className="rr-finish-shadow" />
            <span className="rr-finish-index">FORM / FINISH / FEEL</span>
          </div>
          <div className="rr-finish-copy">
            <div className="rr-eyebrow"><span /> THE DETAILS MATTER</div>
            <h2>Every detail<br />has <em>its value.</em></h2>
            <p>From the finish to the configuration, a few details help us understand exactly what you have. Select a finish to preview the visual treatment, then include your actual configuration when requesting a quote.</p>
            <div className="rr-finish-swatches" aria-label="Choose laptop finish">
              {["Silver", "Space Grey", "Midnight", "Starlight"].map((colour) => <button key={colour} className={finish === colour ? "active" : ""} onClick={() => setFinish(colour)} aria-pressed={finish === colour}><i className={`swatch-${colour.toLowerCase().replace(" ", "-")}`} />{colour}</button>)}
            </div>
            <div className="rr-finish-note"><Sparkles size={17} /><span>Finish preview is illustrative. Your device’s exact model and condition are confirmed during review.</span></div>
          </div>
        </section>

        <section className="rr-value-section">
          <div className="rr-value-head"><div className="rr-eyebrow"><span /> A BETTER WAY TO SELL</div><h2>Simple from<br /><em>start to sold.</em></h2></div>
          <div className="rr-value-grid">
            <article><span>01</span><Laptop size={25} /><h3>Tell us what you have</h3><p>Choose the closest model and share its specifications, condition and a few clear photos.</p></article>
            <article><span>02</span><Wallet size={25} /><h3>Get a considered offer</h3><p>Our team reviews the information and gets back to you with the next steps.</p></article>
            <article><span>03</span><Truck size={25} /><h3>Arrange collection</h3><p>Agree on the details and arrange a convenient handover across supported GTA locations.</p></article>
            <article><span>04</span><ShieldCheck size={25} /><h3>Complete the handover</h3><p>After inspection, payment is completed using the method agreed with our team.</p></article>
          </div>
        </section>

        <section className="rr-condition-section">
          <div className="rr-condition-image"><img src="/images/macbook.jpg" alt="Laptop on a clean studio desk" loading="lazy" /><div className="rr-image-label">A DEVICE, READY FOR ITS NEXT CHAPTER</div></div>
          <div className="rr-condition-copy"><div className="rr-eyebrow"><span /> WHAT HELPS US ASSESS IT</div><h2>Clarity makes<br />a better <em>quote.</em></h2><p>Share the details you know. You don’t need to be a technical expert — even a photo of the model information and a short description can help us get started.</p><ul><li><Check size={16} /> Model, year and processor</li><li><Check size={16} /> RAM and storage capacity</li><li><Check size={16} /> Screen, keyboard and body condition</li><li><Check size={16} /> Battery performance and known issues</li><li><Check size={16} /> Charger and accessories included</li></ul><button className="rr-button rr-button-dark" onClick={goToQuote}>Start your quote <ArrowRight size={17} /></button></div>
        </section>

        <section className="rr-faq-section">
          <div className="rr-faq-title"><div className="rr-eyebrow"><span /> GOOD TO KNOW</div><h2>Questions,<br /><em>answered.</em></h2><p>Still deciding? Here are a few things people often ask before selling a laptop.</p></div>
          <div className="rr-faq-list">{faqs.map((faq, index) => <div className={`rr-faq-item ${openFaq === index ? "open" : ""}`} key={faq.q}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{faq.q}</span><ChevronDown size={19} /></button>{openFaq === index && <p>{faq.a}</p>}</div>)}</div>
        </section>

        <section id="laptop-quote" className="rr-quote-wrap"><div className="rr-quote-intro"><div className="rr-eyebrow"><span /> YOUR NEXT STEP</div><h2>Let’s find your<br /><em>device a new home.</em></h2><p>Your selected device is ready below. Add a few details and the Road2Resell team will be in touch.</p><div className="rr-quote-selected"><span>YOUR SELECTION</span><strong>{selectedModel}</strong><button onClick={() => document.getElementById("choose-device")?.scrollIntoView({ behavior: "smooth" })}>Change model</button></div></div><div className="rr-quote-form"><QuoteFormSection selectedConsole={selectedModel} /></div></section>

        <LocalSEOSection device="laptops" intro={"Request a quote for a used MacBook, Windows laptop or other portable computer in Toronto and the GTA. Configuration, age, battery condition and functionality help the team assess a laptop."} whatWeReview={["Brand, model and processor", "RAM, storage and screen size", "Battery, keyboard, trackpad and ports", "Cosmetic condition, repairs and faults"]} faqs={[["Can I sell a MacBook with battery wear?", "Yes, disclose the battery condition and any service warnings. Battery health can affect the assessment."], ["Do you accept Windows laptops?", "Submit the brand, model, processor, memory, storage and condition for review."], ["Should I erase my laptop?", "Back up your files, sign out of accounts and securely erase personal data before handover."], ["Can I include a charger?", "List the charger and any accessories included with the laptop."]]} />
      <Footer />
      </div>

      <style>{`
        .rr-laptop-page{--rr-green:#214b38;--rr-green-2:#2f654b;--rr-ink:#17231d;--rr-muted:#68736c;--rr-line:#dfe6e0;font-family:'DM Sans',sans-serif}
        .rr-laptop-page h1,.rr-laptop-page h2,.rr-laptop-page h3{font-family:'Manrope','DM Sans',sans-serif;letter-spacing:-.055em}
        .rr-laptop-hero{min-height:690px;background:#f6f8f5;display:grid;grid-template-columns: .88fr 1.12fr;align-items:center;padding:78px max(6vw,24px) 92px;gap:3vw}
        .rr-hero-copy{max-width:570px;position:relative;z-index:2}.rr-eyebrow{font-size:10px;font-weight:800;letter-spacing:.19em;color:var(--rr-green);display:flex;align-items:center;gap:10px}.rr-eyebrow span{width:23px;height:1px;background:var(--rr-green);display:inline-block}
        .rr-hero-copy h1{font-size:clamp(54px,6.1vw,88px);line-height:.98;font-weight:600;margin:27px 0 24px}.rr-hero-copy h1 em,.rr-section-heading h2 em,.rr-finish-copy h2 em,.rr-value-head h2 em,.rr-condition-copy h2 em,.rr-faq-title h2 em,.rr-quote-intro h2 em{font-style:normal;color:#668b72}
        .rr-hero-copy>p{font-size:17px;line-height:1.8;color:#59665e;max-width:490px}.rr-hero-actions{display:flex;align-items:center;gap:28px;margin-top:32px;flex-wrap:wrap}.rr-button{border:0;border-radius:3px;padding:16px 21px;display:inline-flex;align-items:center;gap:18px;font-weight:700;font-size:13px;cursor:pointer;transition:transform .25s,background .25s}.rr-button:hover{transform:translateY(-2px)}.rr-button-dark{background:var(--rr-green);color:white}.rr-button-dark:hover{background:#173b2a}.rr-text-link{display:inline-flex;gap:10px;align-items:center;color:var(--rr-ink);font-size:13px;font-weight:700;text-decoration:none}.rr-proofline{display:flex;gap:20px;flex-wrap:wrap;margin-top:38px;color:#647169;font-size:11px}.rr-proofline span{display:flex;align-items:center;gap:7px}.rr-proofline svg{color:var(--rr-green)}
        .rr-laptop-stage{height:500px;position:relative;display:flex;align-items:center;justify-content:center;perspective:1500px;isolation:isolate}.rr-stage-glow{position:absolute;width:74%;height:72%;border-radius:50%;background:radial-gradient(ellipse,rgba(130,157,136,.27),rgba(246,248,245,0) 70%);filter:blur(12px)}.rr-macbook-scene{position:relative;width:min(600px,90%);height:360px;transform-style:preserve-3d;animation:rr-float 6s ease-in-out infinite}.rr-screen-hinge{position:absolute;left:13%;right:13%;bottom:48%;height:245px;transform-origin:bottom center;transform:rotateX(-8deg);transform-style:preserve-3d;animation:rr-open-screen 2.1s cubic-bezier(.2,.75,.2,1) both}.rr-macbook-scene.is-closed .rr-screen-hinge{animation:rr-close-screen 1.3s cubic-bezier(.7,0,.3,1) both}.rr-screen-shell{height:100%;padding:9px;border-radius:14px 14px 5px 5px;background:linear-gradient(135deg,#c8ceca,#737d77 48%,#dce1dd);box-shadow:0 12px 24px rgba(18,30,23,.2);transform:translateZ(2px)}.rr-screen-bezel{height:100%;background:#101512;border-radius:8px 8px 2px 2px;padding:7px;position:relative}.rr-screen-camera{position:absolute;z-index:2;top:4px;left:50%;width:5px;height:5px;border-radius:50%;background:#26352c;transform:translateX(-50%)}.rr-screen-display{height:100%;border-radius:4px;overflow:hidden;position:relative;background:radial-gradient(ellipse at 70% 20%,#d6e5d9 0,#9db9a5 23%,#345c45 57%,#15291e 100%);display:flex;align-items:center;justify-content:center}.rr-display-orb{position:absolute;width:220px;height:220px;border-radius:50%;right:9%;top:-30%;background:linear-gradient(145deg,rgba(240,247,240,.7),rgba(137,176,147,.05));filter:blur(1px)}.rr-display-wordmark{position:relative;color:#f7fbf7;font-size:clamp(22px,3vw,37px);font-weight:700;line-height:1.05;letter-spacing:-.06em;text-align:center;text-shadow:0 2px 20px rgba(0,0,0,.15)}.rr-display-wordmark i{font-style:normal;color:#d4e4d6}.rr-display-caption{position:absolute;bottom:10px;left:0;right:0;text-align:center;font-size:6px;letter-spacing:.24em;color:rgba(255,255,255,.7)}.rr-laptop-base{position:absolute;bottom:33px;left:3%;right:3%;height:30px;border-radius:3px 3px 18px 18px;background:linear-gradient(180deg,#e0e5e1 0%,#aab3ad 40%,#737e77 100%);transform:rotateX(66deg);transform-origin:top center;box-shadow:0 20px 22px rgba(22,36,27,.25);border-bottom:4px solid #7e8981}.rr-keyboard{position:absolute;left:19%;right:19%;top:3px;height:13px;border-radius:2px;background:repeating-linear-gradient(90deg,rgba(42,53,46,.6) 0 5px,transparent 5px 7px),repeating-linear-gradient(0deg,transparent 0 4px,rgba(42,53,46,.35) 4px 5px)}.rr-trackpad{position:absolute;left:42%;top:7px;width:16%;height:10px;border:1px solid rgba(55,66,59,.4);border-radius:2px}.rr-front-lip{position:absolute;bottom:1px;left:45%;width:10%;height:2px;background:#68746b;border-radius:0 0 3px 3px}.rr-stage-reflection{position:absolute;bottom:39px;width:80%;height:55px;background:radial-gradient(ellipse,rgba(52,79,61,.2),transparent 70%);filter:blur(9px);transform:rotateX(70deg)}.rr-stage-caption{position:absolute;bottom:0;left:5%;right:5%;display:flex;justify-content:space-between;color:#89958c;font-size:8px;letter-spacing:.16em}.rr-stage-control{position:absolute;right:3%;bottom:52px;border:1px solid #cbd7cd;background:rgba(255,255,255,.8);padding:10px 13px;font-size:10px;font-weight:700;color:var(--rr-green);display:flex;gap:18px;align-items:center;cursor:pointer}.rr-stage-control span{font-size:17px}.rr-hero-bottom{position:absolute;bottom:22px;left:6vw;right:6vw;display:flex;justify-content:space-between;color:#9aa59d;font-size:8px;letter-spacing:.2em}.rr-intro-strip{padding:22px 6vw;border-bottom:1px solid var(--rr-line);display:flex;justify-content:space-between;gap:20px;align-items:center;flex-wrap:wrap}.rr-intro-strip p{font-size:9px;font-weight:800;letter-spacing:.18em;color:var(--rr-green)}.rr-intro-strip span{font-size:11px;color:#8a958d;letter-spacing:.05em}
        .rr-model-section{padding:115px 7vw 125px}.rr-section-heading{display:grid;grid-template-columns:1fr .65fr;align-items:end;gap:40px;margin-bottom:55px}.rr-section-heading h2,.rr-finish-copy h2,.rr-value-head h2,.rr-condition-copy h2,.rr-faq-title h2,.rr-quote-intro h2{font-size:clamp(42px,5vw,67px);line-height:1.02;font-weight:600;margin:20px 0 0}.rr-section-heading>p{max-width:420px;color:var(--rr-muted);font-size:14px;line-height:1.85;margin:0 0 5px}.rr-selector-layout{display:grid;grid-template-columns:.72fr 1.28fr;border-top:1px solid var(--rr-line);border-bottom:1px solid var(--rr-line);min-height:420px}.rr-group-list{border-right:1px solid var(--rr-line);padding:18px 28px 18px 0}.rr-group-tab{width:100%;display:grid;grid-template-columns:34px 1fr 20px;align-items:center;gap:12px;padding:22px 12px;border:0;border-bottom:1px solid #edf0ed;background:transparent;text-align:left;cursor:pointer;color:#77827a;transition:color .2s,background .2s}.rr-group-tab.active{color:var(--rr-green);background:#f5f8f5}.rr-tab-number{font-size:10px;color:#aab3ac}.rr-tab-name{font-size:16px;font-weight:700}.rr-model-panel{padding:35px 0 25px 42px}.rr-model-panel-head{display:flex;justify-content:space-between;align-items:start;gap:15px;margin-bottom:24px}.rr-model-panel-head h3{font-size:27px;font-weight:700;margin:0 0 7px}.rr-model-panel-head p{font-size:12px;color:var(--rr-muted);margin:0}.rr-model-panel-head>span{font-size:9px;letter-spacing:.16em;color:#9aa59d;padding-top:9px}.rr-model-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rr-model-option{min-height:55px;padding:12px 14px;border:1px solid #e4e9e4;background:white;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;font-size:11px;color:#5d6961;cursor:pointer;transition:border .2s,background .2s,color .2s}.rr-model-option:hover,.rr-model-option.selected{border-color:var(--rr-green);background:#f5f8f5;color:var(--rr-green)}.rr-selection-footer{display:grid;grid-template-columns:1fr auto;gap:7px 20px;align-items:center;border-top:1px solid var(--rr-line);margin-top:28px;padding-top:20px}.rr-selection-footer>span{font-size:8px;letter-spacing:.17em;color:#9aa59d}.rr-selection-footer strong{font-size:13px;grid-column:1;grid-row:2}.rr-selection-footer button{grid-column:2;grid-row:1/3;border:0;background:var(--rr-green);color:white;padding:14px 16px;display:flex;gap:13px;align-items:center;font-size:11px;font-weight:700;cursor:pointer}
        .rr-finish-section{background:#f4f7f3;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;min-height:600px}.rr-finish-visual{min-height:600px;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 50%,#e0e8e0,#f4f7f3 65%)}.rr-finish-device{width:min(460px,75%);height:285px;position:relative;perspective:900px;filter:drop-shadow(0 28px 22px rgba(27,49,34,.16));transform:rotate(-10deg) rotateY(-16deg)}.rr-finish-screen{position:absolute;left:12%;right:12%;top:0;height:72%;background:linear-gradient(145deg,#dce1dc,#8d9b91);border-radius:12px 12px 3px 3px;padding:9px;transform:rotateX(-4deg);transform-origin:bottom}.rr-finish-screen:before{content:'';display:block;position:absolute;inset:8px;background:#17231d;border-radius:5px}.rr-finish-screen-light{position:absolute;z-index:1;inset:9px;border-radius:5px;background:radial-gradient(ellipse at 70% 30%,#c4d9c8,#61856b 40%,#203c2a 78%)}.rr-finish-keyboard{position:absolute;left:0;right:0;bottom:0;height:30%;background:linear-gradient(180deg,#d6ddd7,#87938a);clip-path:polygon(12% 0,88% 0,100% 100%,0 100%);border-radius:2px 2px 12px 12px}.rr-finish-keys{position:absolute;left:20%;right:20%;top:7px;height:25px;background:repeating-linear-gradient(90deg,#59655c 0 8px,transparent 8px 10px),repeating-linear-gradient(0deg,transparent 0 7px,#68756b 7px 8px);opacity:.6}.rr-finish-device.finish-space-grey .rr-finish-screen{background:linear-gradient(145deg,#9ba39d,#454e48)}.rr-finish-device.finish-midnight .rr-finish-screen{background:linear-gradient(145deg,#59665c,#202a24)}.rr-finish-device.finish-starlight .rr-finish-screen{background:linear-gradient(145deg,#eee6d7,#b6a98f)}.rr-finish-shadow{position:absolute;bottom:20%;width:65%;height:40px;background:rgba(42,65,47,.18);filter:blur(18px);border-radius:50%}.rr-finish-index{position:absolute;bottom:28px;left:8%;font-size:8px;letter-spacing:.18em;color:#8c998f}.rr-finish-copy{padding:80px 10vw 80px 6vw}.rr-finish-copy>p,.rr-condition-copy>p,.rr-faq-title>p,.rr-quote-intro>p{font-size:14px;line-height:1.9;color:var(--rr-muted);max-width:440px;margin:24px 0}.rr-finish-swatches{display:flex;gap:10px;flex-wrap:wrap;margin-top:30px}.rr-finish-swatches button{border:1px solid transparent;background:transparent;padding:8px 9px;display:flex;align-items:center;gap:8px;font-size:10px;color:#637067;cursor:pointer}.rr-finish-swatches button.active{border-color:#bdcbbf;background:white;color:var(--rr-green)}.rr-finish-swatches i{width:15px;height:15px;border-radius:50%;background:linear-gradient(135deg,#f1f3f0,#9ea8a0);border:1px solid #cbd2cc}.rr-finish-swatches .swatch-space-grey{background:linear-gradient(135deg,#a6ada8,#59615b)}.rr-finish-swatches .swatch-midnight{background:linear-gradient(135deg,#68756a,#1c2820)}.rr-finish-swatches .swatch-starlight{background:linear-gradient(135deg,#f1e7d4,#bcae91)}.rr-finish-note{display:flex;gap:10px;align-items:start;margin-top:25px;max-width:420px;color:#7c8980;font-size:10px;line-height:1.6}.rr-finish-note svg{flex:none;color:var(--rr-green)}
        .rr-value-section{padding:115px 7vw 125px;background:#fff}.rr-value-head{display:flex;align-items:end;justify-content:space-between;margin-bottom:60px}.rr-value-head h2{margin-top:18px}.rr-value-grid{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--rr-line);border-bottom:1px solid var(--rr-line)}.rr-value-grid article{padding:30px 25px 30px 0;min-height:230px;border-right:1px solid var(--rr-line);position:relative}.rr-value-grid article+article{padding-left:25px}.rr-value-grid article:last-child{border:0}.rr-value-grid article>span{position:absolute;right:20px;top:28px;font-size:9px;color:#a2ada4;letter-spacing:.15em}.rr-value-grid article>svg{color:var(--rr-green);margin-bottom:26px}.rr-value-grid h3{font-size:17px;font-weight:700;margin:0 0 12px;letter-spacing:-.03em}.rr-value-grid p{font-size:11px;line-height:1.8;color:var(--rr-muted);max-width:220px;margin:0}
        .rr-condition-section{padding:100px 7vw;display:grid;grid-template-columns:1fr .85fr;gap:9vw;align-items:center;background:#f7f8f6}.rr-condition-image{position:relative}.rr-condition-image img{width:100%;height:420px;object-fit:cover;display:block;filter:saturate(.8)}.rr-image-label{position:absolute;bottom:0;left:0;background:var(--rr-green);color:white;padding:13px 16px;font-size:8px;letter-spacing:.16em}.rr-condition-copy h2{margin-top:20px}.rr-condition-copy ul{padding:0;margin:28px 0 30px;list-style:none;display:grid;gap:14px}.rr-condition-copy li{display:flex;gap:10px;align-items:center;font-size:12px;color:#536158}.rr-condition-copy li svg{color:var(--rr-green)}
        .rr-faq-section{padding:110px 8vw;display:grid;grid-template-columns:.7fr 1.3fr;gap:9vw}.rr-faq-title h2{margin-top:20px}.rr-faq-title>p{max-width:280px}.rr-faq-list{border-top:1px solid var(--rr-line)}.rr-faq-item{border-bottom:1px solid var(--rr-line)}.rr-faq-item>button{width:100%;padding:22px 0;border:0;background:transparent;display:flex;justify-content:space-between;align-items:center;gap:20px;text-align:left;font-size:13px;font-weight:700;color:var(--rr-ink);cursor:pointer}.rr-faq-item>button svg{flex:none;color:var(--rr-green);transition:transform .2s}.rr-faq-item.open>button svg{transform:rotate(180deg)}.rr-faq-item>p{margin:-3px 35px 22px 0;color:var(--rr-muted);font-size:12px;line-height:1.85;max-width:650px}
        .rr-quote-wrap{padding:100px 7vw;background:#f1f5f1;display:grid;grid-template-columns:.8fr 1.2fr;gap:7vw;align-items:start;scroll-margin-top:30px}.rr-quote-intro{position:sticky;top:40px}.rr-quote-intro h2{margin-top:20px}.rr-quote-selected{margin-top:36px;padding:18px 0;border-top:1px solid #d6e0d7;border-bottom:1px solid #d6e0d7;display:grid;gap:8px}.rr-quote-selected span{font-size:8px;letter-spacing:.17em;color:#8b988e}.rr-quote-selected strong{font-size:14px}.rr-quote-selected button{justify-self:start;border:0;padding:0;background:transparent;color:var(--rr-green);font-size:10px;font-weight:700;text-decoration:underline;cursor:pointer}.rr-quote-form{background:white;padding:28px;border:1px solid #e1e8e1}.rr-quote-form #get-quote{padding:0!important;background:transparent!important}.rr-quote-form #get-quote>div{max-width:none!important;padding:0!important}.rr-quote-form #get-quote h2{font-size:29px}.rr-quote-form #get-quote p{font-size:13px}
        @keyframes rr-open-screen{0%{transform:rotateX(-88deg)}100%{transform:rotateX(-8deg)}}@keyframes rr-close-screen{0%{transform:rotateX(-8deg)}100%{transform:rotateX(-88deg)}}@keyframes rr-float{0%,100%{translate:0 0}50%{translate:0 -9px}}
        @media(max-width:900px){.rr-laptop-hero{grid-template-columns:1fr;padding-top:65px;gap:5px}.rr-hero-copy{max-width:700px}.rr-laptop-stage{height:430px}.rr-section-heading{grid-template-columns:1fr;gap:20px}.rr-finish-section{grid-template-columns:1fr}.rr-finish-visual{min-height:440px}.rr-finish-copy{padding:60px 8vw 75px}.rr-value-grid{grid-template-columns:1fr 1fr}.rr-value-grid article:nth-child(2){border-right:0}.rr-value-grid article:nth-child(3){padding-left:0;border-top:1px solid var(--rr-line)}.rr-value-grid article:nth-child(4){border-top:1px solid var(--rr-line)}.rr-condition-section{gap:5vw}.rr-quote-wrap{grid-template-columns:1fr}.rr-quote-intro{position:static}}
        @media(max-width:600px){.rr-laptop-hero{padding:55px 22px 80px;min-height:0}.rr-hero-copy h1{font-size:54px}.rr-hero-copy>p{font-size:14px}.rr-proofline{gap:10px}.rr-laptop-stage{height:330px;margin:0 -10px}.rr-macbook-scene{transform:scale(.8);width:120%;}.rr-screen-hinge{height:190px}.rr-stage-control{right:0;bottom:44px}.rr-hero-bottom{left:22px;right:22px}.rr-intro-strip{padding:18px 22px}.rr-intro-strip span{line-height:1.8}.rr-model-section,.rr-value-section{padding:75px 22px}.rr-selector-layout{grid-template-columns:1fr}.rr-group-list{border-right:0;border-bottom:1px solid var(--rr-line);padding:0}.rr-group-tab{padding:15px 8px}.rr-model-panel{padding:25px 0}.rr-model-grid{grid-template-columns:1fr}.rr-selection-footer{grid-template-columns:1fr}.rr-selection-footer button{grid-column:1;grid-row:auto;justify-content:center;margin-top:10px}.rr-finish-visual{min-height:340px}.rr-finish-device{transform:scale(.78) rotate(-10deg) rotateY(-16deg)}.rr-finish-copy{padding:48px 24px 60px}.rr-value-head{display:block}.rr-value-grid{grid-template-columns:1fr}.rr-value-grid article,.rr-value-grid article+article{padding:24px 0;border-right:0;border-bottom:1px solid var(--rr-line);min-height:0}.rr-value-grid article:nth-child(3){border-top:0}.rr-condition-section{padding:65px 22px;grid-template-columns:1fr;gap:35px}.rr-condition-image img{height:270px}.rr-faq-section{padding:70px 22px;grid-template-columns:1fr;gap:35px}.rr-quote-wrap{padding:65px 20px;gap:30px}.rr-quote-form{padding:18px}.rr-quote-form #get-quote h2{font-size:24px}}
        @media(prefers-reduced-motion:reduce){.rr-macbook-scene{animation:none}.rr-screen-hinge{animation:none!important;transform:rotateX(-8deg)}*{scroll-behavior:auto!important;transition:none!important}}
      `}</style>
    </>
  );
};

export default Laptops;
