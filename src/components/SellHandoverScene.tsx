import { ArrowRight, Banknote, CheckCircle2, Handshake } from "lucide-react";
import { useLocation } from "react-router-dom";
import "./sell-handover-scene.css";

type Props = { productName?: string; productImage?: string; compact?: boolean };

/** Lightweight responsive CSS animation: seller hands a device to a Road2Resell buyer, who hands over cash. */
const deviceVisuals: Record<string, { name: string; image: string }> = {
  "/iphone": { name: "your iPhone", image: "/images/iphone.jpg" },
  "/phones": { name: "your smartphone", image: "/images/phones.jpg" },
  "/macbook": { name: "your MacBook", image: "/images/macbook.jpg" },
  "/laptops": { name: "your laptop", image: "/images/laptops.jpg" },
  "/ipad": { name: "your iPad", image: "/images/ipad.jpg" },
  "/tablets": { name: "your tablet", image: "/images/tablets.jpg" },
  "/gaming-consoles": { name: "your gaming console", image: "/images/gaming-ps5-disc.webp" },
  "/cameras": { name: "your camera", image: "/images/cameras.jpg" },
  "/drones": { name: "your DJI drone", image: "/images/drones.jpg" },
  "/smart-watches": { name: "your smartwatch", image: "/images/watches.jpg" },
  "/headphones": { name: "your headphones", image: "/images/headphones.jpg" },
  "/camera-lenses": { name: "your camera lens", image: "/images/rr-camera-lenses.jpg" },
  "/ai-glasses": { name: "your AI glasses", image: "/images/rr-ai-glasses.jpg" },
  "/vr-headsets": { name: "your VR headset", image: "/images/rr-vr-headset.webp" },
  "/gaming-pc": { name: "your gaming PC", image: "/images/gamingpc.jpg" },
  "/speakers": { name: "your speaker", image: "/images/rr-speakers.webp" },
};

export function SellHandoverScene({ productName, productImage, compact = false }: Props) {
  const { pathname } = useLocation();
  const categoryPath = pathname.startsWith("/product/") ? `/${pathname.split("/")[2]}` : pathname;
  const visual = deviceVisuals[categoryPath] || { name: "your used device", image: "/images/phones.jpg" };
  const resolvedName = productName || visual.name;
  const resolvedImage = productImage || visual.image;
  return (
    <section className={`r2r-handover ${compact ? "r2r-handover-compact" : ""}`} aria-label={`How selling ${resolvedName} to Road2Resell works`}>
      <div className="r2r-handover-heading">
        <span className="r2r-handover-kicker">THE ROAD2RESELL HANDOVER</span>
        <h2>Turn tech you don't use<br /><em>into cash in hand.</em></h2>
        <p>Get a free quote, enjoy free doorstep pickup anywhere across the GTA, and receive cash on the spot when your sale is completed.</p>
      </div>
      <div className="r2r-scene" role="img" aria-label={`Animated illustration of a customer handing over ${resolvedName} and receiving cash from a Road2Resell buyer`}>
        <div className="r2r-scene-glow" />
        <div className="r2r-scene-label r2r-label-seller">YOU · SELLER</div>
        <div className="r2r-scene-label r2r-label-buyer">ROAD2RESELL · BUYER</div>
        <div className="r2r-person r2r-seller"><span className="r2r-person-head"/><span className="r2r-person-body"/><span className="r2r-arm r2r-arm-forward"/></div>
        <div className="r2r-person r2r-buyer"><span className="r2r-person-head"/><span className="r2r-person-body"/><span className="r2r-arm r2r-arm-forward"/></div>
        <div className="r2r-product-transfer"><img src={resolvedImage} alt=""/><span>{resolvedName}</span></div>
        <div className="r2r-cash-transfer"><Banknote size={25}/><b>CASH</b></div>
        <div className="r2r-scene-check"><CheckCircle2 size={16}/> CASH PAID ON THE SPOT</div>
        <div className="r2r-scene-floor" />
      </div>
      <div className="r2r-handover-steps">
        <div><span>01</span><b>Show us your tech</b><small>Choose the device and share its condition.</small></div>
        <ArrowRight className="r2r-step-arrow" size={18}/>
        <div><span>02</span><b>Review your offer</b><small>Our team reviews the details with you.</small></div>
        <ArrowRight className="r2r-step-arrow" size={18}/>
        <div><span>03</span><b>Handover & get paid</b><small>We collect your device at your door and pay cash on the spot.</small></div>
      </div>
      <div className="r2r-handover-foot"><Handshake size={17}/> Free doorstep pickup throughout the GTA. Cash payment on the spot.</div>
    </section>
  );
}
