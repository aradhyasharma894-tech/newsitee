import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleHelp, RotateCw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Iphone3DViewer from "@/components/Iphone3DViewer";

const modelGroups = [
  { label: "iPhone 17 family", models: ["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 17", "iPhone Air"] },
  { label: "iPhone 16 family", models: ["iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16"] },
  { label: "iPhone 15 family", models: ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15"] },
  { label: "Earlier models", models: ["iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 12 and earlier"] },
];
const gallery = [
  { src: "/images/iphone.jpg", title: "Designed to be passed on", text: "A closer look at the details that keep a device valuable." },
  { src: "/images/phones.jpg", title: "Every generation has a next chapter", text: "From the latest releases to earlier favourites, tell us what you have." },
  { src: "/images/phg.jpg", title: "Small details matter", text: "Screen, cameras, battery and condition all help shape an offer." },
];

export default function IphoneExperience() {
  const [selectedModel, setSelectedModel] = useState("iPhone 17 Pro Max");
  const [finish, setFinish] = useState<"natural" | "black" | "desert">("natural");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const allModels = useMemo(() => modelGroups.flatMap((group) => group.models), []);
  const chooseModel = (model: string) => { setSelectedModel(model); document.getElementById("iphone-quote")?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return <div className="iphone-page">
    <Helmet>
      <title>Sell Your iPhone | Get a Free iPhone Quote | Road2Resell</title>
      <meta name="description" content="Sell your iPhone with Road2Resell. We consider iPhone 17, 16, 15, 14, 13 and earlier models. Request a free quote and arrange convenient pickup across Toronto and the GTA." />
      <link rel="canonical" href="https://road2resell.ca/device/iphone" />
      <meta property="og:title" content="Sell Your iPhone | Road2Resell" />
      <meta property="og:description" content="Give your iPhone a better next chapter. Choose your model and request a free quote." />
    </Helmet>
    <div className="ip-topline">A better next chapter for your technology <span>TORONTO & THE GTA</span></div>
    <header className="ip-header">
      <Link to="/" className="ip-brand"><img src="/logo2.png" alt="" /><span>road<span>2</span>resell</span></Link>
      <nav><Link to="/phones">All phones</Link><a href="#models">Supported models</a><a href="#how-it-works">How it works</a><Link to="/shop">Shop</Link></nav>
      <a className="ip-header-cta" href="#iphone-quote">Get a quote <ArrowUpRight size={16}/></a>
    </header>

    <main>
      <section className="ip-hero">
        <div className="ip-hero-copy">
          <div className="ip-eyebrow"><span/> THE IPHONE SELLING EXPERIENCE</div>
          <h1>Your iPhone.<br/><em>Its next chapter.</em></h1>
          <p>Ready for an upgrade? Turn the iPhone you no longer use into value you can put toward what's next. A clear quote, a simple process and convenient pickup.</p>
          <div className="ip-hero-actions"><a href="#models" className="ip-primary">Choose your iPhone <ArrowUpRight size={17}/></a><a href="#how-it-works" className="ip-secondary">How it works <ArrowDown size={16}/></a></div>
          <div className="ip-trust"><span><Check size={14}/> Free quote</span><span><Check size={14}/> No obligation</span><span><Check size={14}/> Convenient pickup</span></div>
        </div>
        <div className="ip-hero-visual"><div className="ip-hero-halo"/><img src="/images/iphone.jpg" alt="Modern iPhone product photography"/><div className="ip-hero-caption"><span>01 / PRODUCT SPOTLIGHT</span><strong>Made for a second life.</strong></div></div>
        <div className="ip-hero-bottom"><span>SCROLL TO EXPLORE</span><span>01 — 06</span></div>
      </section>

      <section className="ip-model-stage" id="3d-experience">
        <div className="ip-stage-copy"><div className="ip-eyebrow">A CLOSER LOOK</div><h2>Every angle.<br/><em>Every detail.</em></h2><p>Explore an interactive 3D concept model. Drag to rotate it, or scroll through the page to see it turn.</p><div className="ip-finish-picker"><span>EXPLORE A FINISH</span><div>
          <button className={finish === "natural" ? "active" : ""} onClick={() => setFinish("natural")} aria-label="Natural titanium finish"><i className="finish-natural"/>Natural</button>
          <button className={finish === "black" ? "active" : ""} onClick={() => setFinish("black")} aria-label="Black titanium finish"><i className="finish-black"/>Black</button>
          <button className={finish === "desert" ? "active" : ""} onClick={() => setFinish("desert")} aria-label="Desert titanium finish"><i className="finish-desert"/>Desert</button>
        </div></div><div className="ip-model-note"><RotateCw size={17}/><span>Drag the product to rotate<br/><small>3D model is an illustrative concept, not an exact manufacturer CAD model.</small></span></div></div>
        <Iphone3DViewer finish={finish}/>
      </section>

      <section className="ip-gallery-section">
        <div className="ip-section-intro"><div className="ip-eyebrow">THE DETAILS THAT COUNT</div><h2>Good tech deserves<br/><em>a closer look.</em></h2><p>Every device has a story. A few details help us understand its condition and prepare a more informed quote.</p></div>
        <div className="ip-gallery-grid">{gallery.map((item, index) => <article className={`ip-gallery-card ip-gallery-${index + 1}`} key={item.title}><div className="ip-gallery-image"><img src={item.src} alt={item.title} loading="lazy"/></div><div className="ip-gallery-text"><span>0{index + 1} / IPHONE DETAILS</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
      </section>

      <section className="ip-models-section" id="models">
        <div className="ip-section-intro"><div className="ip-eyebrow">FIND YOUR MODEL</div><h2>Which iPhone are<br/><em>you ready to pass on?</em></h2><p>Select your exact model to start a quote request. Earlier models are welcome too.</p></div>
        <div className="ip-models-layout"><div className="ip-model-groups">{modelGroups.map((group) => <div className="ip-model-group" key={group.label}><h3>{group.label}</h3><div className="ip-model-buttons">{group.models.map((model) => <button key={model} onClick={() => chooseModel(model)} className={selectedModel === model ? "selected" : ""}><span>{model}</span>{selectedModel === model ? <Check size={17}/> : <ArrowUpRight size={16}/>}</button>)}</div></div>)}</div><aside className="ip-selected-card"><span>YOUR SELECTED DEVICE</span><div className="ip-selected-icon"></div><h3>{selectedModel}</h3><p>Selected for your quote request. You can change this at any time.</p><button onClick={() => document.getElementById("iphone-quote")?.scrollIntoView({ behavior: "smooth" })}>Continue to quote <ArrowUpRight size={17}/></button><small>{allModels.length} model options listed</small></aside></div>
      </section>

      <section className="ip-condition-section">
        <div className="ip-condition-heading"><div className="ip-eyebrow ip-light-eyebrow">A FAIRER PICTURE</div><h2>Every condition.<br/><em>Every conversation.</em></h2><p>You don't need a perfect device to get started. Tell us honestly what condition it's in and we'll review the details.</p></div>
        <div className="ip-condition-list"><div><span>01</span><section><h3>Like new</h3><p>Very little or no visible wear. Fully functional, with a clean screen and body.</p></section></div><div><span>02</span><section><h3>Good</h3><p>Normal signs of use, such as light marks or minor scratches. Core functions work.</p></section></div><div><span>03</span><section><h3>Fair</h3><p>More noticeable cosmetic wear, but the device may still have resale value.</p></section></div><div><span>04</span><section><h3>Needs attention</h3><p>Cracked screens, battery issues or other faults? Tell us what needs attention.</p></section></div></div>
      </section>

      <section className="ip-how-section" id="how-it-works"><div className="ip-section-intro"><div className="ip-eyebrow">THREE SIMPLE STEPS</div><h2>From your pocket<br/><em>to its next owner.</em></h2></div><div className="ip-steps"><article><span>01</span><Sparkles/><h3>Choose your iPhone</h3><p>Pick the model and share a few details about its condition.</p></article><article><span>02</span><ShieldCheck/><h3>Receive your offer</h3><p>Our team reviews your information and gets back to you with a quote.</p></article><article><span>03</span><Truck/><h3>Arrange the handover</h3><p>Agree on the next step with our team and complete your sale.</p></article></div></section>

      <section className="ip-faq-section"><div className="ip-section-intro"><div className="ip-eyebrow">GOOD TO KNOW</div><h2>Questions, <em>answered.</em></h2></div><div className="ip-faq-list">{[
        ["Which iPhone models do you accept?", "We consider a wide range of iPhone generations, including recent iPhone 17, 16 and 15 models as well as earlier devices. Choose your model above or contact us if you don't see it listed."],
        ["Can I sell an iPhone with a cracked screen?", "Yes, you can still submit a request. Tell us about the damage in your quote details so our team can review it accurately."],
        ["Do I need the original box?", "The original box and accessories are helpful but aren't required to start a quote. Include details of anything that comes with your iPhone."],
        ["How is my offer determined?", "Offers depend on the exact model, storage, cosmetic condition, functionality, battery health and current resale demand. The team confirms the offer after reviewing your details."],
        ["Do you offer pickup?", "Road2Resell arranges convenient pickup options across Toronto and the Greater Toronto Area. The team will confirm the available arrangement with you."]
      ].map(([question, answer], index) => <div className="ip-faq-item" key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown className={openFaq === index ? "rotated" : ""}/></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></section>

      <section className="ip-quote-banner"><div><div className="ip-eyebrow ip-light-eyebrow">YOUR IPHONE'S NEXT CHAPTER STARTS HERE</div><h2>Ready to find out<br/>what it's <em>worth?</em></h2><p>Choose your model, tell us a little about its condition and request your free quote.</p></div><a href="#iphone-quote">Get your free quote <ArrowUpRight size={18}/></a></section>
      <section className="ip-quote-section" id="iphone-quote"><div className="ip-quote-heading"><div className="ip-eyebrow">LET'S GET STARTED</div><h2>Your {selectedModel}<br/><em>quote begins here.</em></h2><p>Your selected model will be added to the form below.</p></div><QuoteFormSection selectedConsole={selectedModel}/></section>
    </main>
    <footer className="ip-footer"><Link to="/" className="ip-brand"><img src="/logo2.png" alt=""/><span>road<span>2</span>resell</span></Link><p>Give your technology a better next chapter.</p><div><Link to="/phones">All phones</Link><Link to="/accepted-devices">Accepted devices</Link><Link to="/shop">Shop</Link><a href="mailto:info@road2resell.ca">Contact</a></div><small>© {new Date().getFullYear()} Road2Resell. Serving Toronto & the GTA.</small></footer>
  </div>;
}
