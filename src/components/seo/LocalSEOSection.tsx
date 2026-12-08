import { Link } from "react-router-dom";

type Props = {
  device: string;
  cityPhrase?: string;
  intro: string;
  whatWeReview: string[];
  faqs: [string, string][];
};

const serviceAreas = ["Toronto", "North York", "Scarborough", "Etobicoke", "Mississauga", "Brampton", "Vaughan", "Markham", "Richmond Hill", "Pickering"];

export default function LocalSEOSection({ device, cityPhrase = "Toronto and the Greater Toronto Area", intro, whatWeReview, faqs }: Props) {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return <><script type="application/ld+json">{JSON.stringify(faqSchema)}</script><section className="border-y border-[#e7ece6] bg-[#f7f9f6] px-6 py-16 md:px-12 md:py-24">
    <div className="mx-auto max-w-[1180px]">
      <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#52745c]">Road2Resell · Toronto & GTA</p><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.05em] md:text-5xl">A straightforward way to sell {device} in Toronto</h2><p className="mt-5 text-sm leading-7 text-[#68766c]">{intro}</p><a href="#get-quote" className="mt-6 inline-flex rounded-full bg-[#214b35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#173b29]">Request a {device} quote</a></div>
        <div className="grid gap-4 sm:grid-cols-2">{whatWeReview.map((item, i) => <div key={item} className="rounded-2xl border border-[#e1e8df] bg-white p-5"><span className="text-xs font-bold text-[#66856c]">0{i + 1}</span><h3 className="mt-3 text-base font-semibold text-[#1d2c22]">{item}</h3><p className="mt-2 text-sm leading-6 text-[#758078]">Include accurate details in your request so the team can assess the device.</p></div>)}</div>
      </div>
      <div className="mt-14 grid gap-10 border-t border-[#dfe7de] pt-10 md:grid-cols-[.7fr_1.3fr]">
        <div><h2 className="text-2xl font-semibold tracking-tight text-[#1d2c22]">Serving {cityPhrase}</h2><p className="mt-3 text-sm leading-7 text-[#758078]">Road2Resell serves customers in supported parts of the GTA. Pickup availability depends on your exact location and is confirmed when you request a quote.</p><p className="mt-4 text-sm leading-7 text-[#758078]">Service areas include {serviceAreas.join(", ")}. These are service-area references, not claims of staffed retail locations.</p></div>
        <div><h2 className="text-2xl font-semibold tracking-tight text-[#1d2c22]">Frequently asked questions about selling {device}</h2><div className="mt-5 divide-y divide-[#e1e8df] border-y border-[#e1e8df]">{faqs.map(([q,a]) => <details key={q} className="group py-4"><summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-[#24372a] marker:hidden">{q}<span className="float-right text-[#52745c] transition group-open:rotate-45">＋</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-[#758078]">{a}</p></details>)}</div></div>
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#dfe7de] pt-7 text-sm"><span className="font-semibold text-[#1d2c22]">Explore other categories:</span><Link className="text-[#315c43] underline underline-offset-4" to="/phones">Phones</Link><Link className="text-[#315c43] underline underline-offset-4" to="/laptops">Laptops</Link><Link className="text-[#315c43] underline underline-offset-4" to="/cameras">Cameras</Link><Link className="text-[#315c43] underline underline-offset-4" to="/gaming-pc">Gaming PCs</Link><Link className="text-[#315c43] underline underline-offset-4" to="/vr-headsets">VR headsets</Link></div>
    </div>
  </section></>;
}
