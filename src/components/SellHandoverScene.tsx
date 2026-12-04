import { ArrowRight, Banknote, CheckCircle2, Handshake } from "lucide-react";
import "./sell-handover-scene.css";

type Props = { productName?: string; productImage?: string; compact?: boolean };

/** Lightweight responsive CSS animation: seller hands a device to a Road2Resell buyer, who hands over cash. */
export function SellHandoverScene({ productName = "your used tech", productImage = "/images/iphone.jpg", compact = false }: Props) {
  return (
    <section className={`r2r-handover ${compact ? "r2r-handover-compact" : ""}`} aria-label={`How selling ${productName} to Road2Resell works`}>
      <div className="r2r-handover-heading">
        <span className="r2r-handover-kicker">THE ROAD2RESELL HANDOVER</span>
        <h2>Turn tech you don't use<br /><em>into cash in hand.</em></h2>
        <p>Share your device details, review your offer, then arrange the handover with our team. Simple, clear and no pressure to accept.</p>
      </div>
      <div className="r2r-scene" role="img" aria-label={`Animated illustration of a customer handing over ${productName} and receiving cash from a Road2Resell buyer`}>
        <div className="r2r-scene-glow" />
        <div className="r2r-scene-label r2r-label-seller">YOU · SELLER</div>
        <div className="r2r-scene-label r2r-label-buyer">ROAD2RESELL · BUYER</div>
        <div className="r2r-person r2r-seller"><span className="r2r-person-head"/><span className="r2r-person-body"/><span className="r2r-arm r2r-arm-forward"/></div>
        <div className="r2r-person r2r-buyer"><span className="r2r-person-head"/><span className="r2r-person-body"/><span className="r2r-arm r2r-arm-forward"/></div>
        <div className="r2r-product-transfer"><img src={productImage} alt=""/><span>{productName}</span></div>
        <div className="r2r-cash-transfer"><Banknote size={25}/><b>CASH</b></div>
        <div className="r2r-scene-check"><CheckCircle2 size={16}/> OFFER ACCEPTED</div>
        <div className="r2r-scene-floor" />
      </div>
      <div className="r2r-handover-steps">
        <div><span>01</span><b>Show us your tech</b><small>Choose the device and share its condition.</small></div>
        <ArrowRight className="r2r-step-arrow" size={18}/>
        <div><span>02</span><b>Review your offer</b><small>Our team reviews the details with you.</small></div>
        <ArrowRight className="r2r-step-arrow" size={18}/>
        <div><span>03</span><b>Handover & get paid</b><small>Complete the agreed exchange and payment.</small></div>
      </div>
      <div className="r2r-handover-foot"><Handshake size={17}/> A quote request doesn't commit you to selling.</div>
    </section>
  );
}
