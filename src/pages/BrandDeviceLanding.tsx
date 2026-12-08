import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

type DeviceKey = "iphone" | "macbook" | "ipad";

const content: Record<
  DeviceKey,
  {
    title: string;
    h1: string;
    desc: string;
    image: string;
    models: string[];
    keyword: string;
    intro: string;
  }
> = {
  iphone: {
    title: "Sell iPhone for Cash in Toronto & GTA | Road2Resell",
    h1: "Sell Your iPhone for Cash in Toronto & GTA",
    desc: "Sell your used iPhone for cash in Toronto and across the GTA. Get a free quote, free doorstep pickup throughout the GTA and cash paid on the spot at collection.",
    image: "/images/iphone.jpg",
    keyword: "iPhone",
    intro:
      "Looking to sell your iPhone for cash in Toronto? Road2Resell buys used Apple iPhones across the GTA. Choose your model, request a free quote, enjoy free doorstep pickup and receive cash on the spot.",
    models: [
      "iPhone 18 Pro Max",
      "iPhone 18 Pro",
      "iPhone Duo",
      "iPhone Air",
      "iPhone 17 Pro Max",
      "iPhone 17 Pro",
      "iPhone 17e",
      "iPhone 17",
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 16 Plus",
      "iPhone 16",
      "iPhone 15 Pro Max",
      "iPhone 15 Pro",
      "iPhone 15 Plus",
      "iPhone 15",
      "iPhone 14 Pro Max",
      "iPhone 14 Pro",
      "iPhone 14",
      "Earlier iPhone",
    ],
  },

  macbook: {
    title: "Sell MacBook for Cash in Toronto & GTA | Road2Resell",
    h1: "Sell Your MacBook for Cash in Toronto & GTA",
    desc: "Sell your used MacBook Air or MacBook Pro for cash in Toronto and the GTA. Free doorstep pickup and cash paid on the spot by Road2Resell.",
    image: "/images/macbook.jpg",
    keyword: "MacBook",
    intro:
      "Want to sell your MacBook for cash in Toronto? Road2Resell buys used MacBook Air and MacBook Pro models. Request a free quote, get free doorstep pickup throughout the GTA and receive cash on the spot.",
    models: [
      "MacBook Neo",
      "MacBook Pro 16-inch (M5 Pro / Max)",
      "MacBook Pro 14-inch (M5 Pro / Max)",
      "MacBook Air 15-inch (M5)",
      "MacBook Air 13-inch (M5)",
      "MacBook Pro 16-inch (M4 Pro / Max)",
      "MacBook Pro 14-inch (M4 Pro / Max)",
      "MacBook Air 15-inch (M4)",
      "MacBook Air 13-inch (M4)",
      "MacBook Pro (M3 series)",
      "MacBook Air (M3)",
      "MacBook Pro (M2 series)",
      "MacBook Air (M2)",
      "MacBook Pro (M1 series)",
      "MacBook Air (M1)",
      "Intel MacBook Pro",
      "Earlier MacBook Air",
      "Earlier MacBook Pro",
    ],
  },

  ipad: {
    title: "Sell iPad for Cash in Toronto & GTA | Road2Resell",
    h1: "Sell Your iPad for Cash in Toronto & GTA",
    desc: "Sell your used iPad for cash in Toronto and across the GTA. Road2Resell offers free doorstep pickup and cash paid on the spot.",
    image: "/images/ipad.jpg",
    keyword: "iPad",
    intro:
      "Ready to sell your iPad for cash in Toronto? Road2Resell buys used iPad Pro, iPad Air, iPad mini and standard iPad models. Get a free quote, free GTA-wide doorstep pickup and cash on the spot.",
    models: [
      "iPad Pro (M4)",
      "iPad Pro (M2 / M1)",
      "iPad Air (M3)",
      "iPad Air (M2 / M1)",
      "iPad mini",
      "iPad (10th generation and newer)",
      "Earlier iPad models",
    ],
  },
};

export default function BrandDeviceLanding({
  device,
}: {
  device: DeviceKey;
}) {
  const d = content[device];

  const [selected, setSelected] = useState(d.models[0]);

  // Scroll directly to the actual quote form after selecting a model.
  const scrollToQuoteForm = (model: string) => {
    setSelected(model);

    setTimeout(() => {
      const form = document.querySelector(
        "#device-quote form"
      ) as HTMLElement | null;

      if (!form) {
        console.error(
          "Quote form not found. Check the HTML structure inside QuoteFormSection."
        );
        return;
      }

      const header = document.querySelector("header");

      const headerHeight = header
        ? header.getBoundingClientRect().height
        : 0;

      const formTop =
        form.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: formTop - headerHeight - 12,
        behavior: "smooth",
      });
    }, 300);
  };

  return (
    <>
      <Helmet>
        <title>{d.title}</title>

        <meta name="description" content={d.desc} />

        <meta
          name="keywords"
          content={`sell ${d.keyword} for cash Toronto, sell used ${d.keyword} Toronto, ${d.keyword} buyer GTA`}
        />

        <link
          rel="canonical"
          href={`https://road2resell.ca/${device}`}
        />

        <meta property="og:title" content={d.title} />

        <meta property="og:description" content={d.desc} />
      </Helmet>

      <Header />

      <main className="bg-white text-[#17231b]">
        {/* MODEL SELECTION */}
        <section className="mx-auto max-w-6xl px-5 pt-8 pb-6">
          <div className="mb-6">
            <p className="text-xs font-bold tracking-[.2em] text-green-700">
              CHOOSE YOUR MODEL
            </p>

            <h1 className="mt-2 text-3xl font-semibold">
              {d.h1}
            </h1>

            <p className="mt-3 text-sm text-[#68766c]">
              Select your model to start your free cash quote.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {d.models.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => scrollToQuoteForm(m)}
                className={`rounded-xl border p-3 text-left text-sm font-semibold transition-all ${
                  selected === m
                    ? "border-green-700 bg-green-50 text-green-900"
                    : "border-gray-200 bg-white hover:border-green-500"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </section>

        {/* QUOTE FORM */}
        <section
          id="device-quote"
          className="mx-auto max-w-6xl px-5 py-6"
        >
          <QuoteFormSection selectedConsole={selected} />
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[.2em] text-green-700">
              ROAD2RESELL · TORONTO & GTA
            </p>

            <p className="mt-4 text-base leading-8 text-[#68766c]">
              {d.intro}
            </p>

            <p className="mt-4 text-sm font-semibold text-green-800">
              Free doorstep pickup throughout the GTA · Cash paid on the spot
            </p>
          </div>

          <img
            src={d.image}
            alt={`Sell used ${d.keyword} for cash in Toronto`}
            className="max-h-[300px] w-full rounded-2xl object-cover"
            loading="lazy"
          />
        </section>

        {/* SEO CONTENT */}
        <section className="mx-auto max-w-6xl px-5 pb-12">
          <h2 className="mb-4 text-2xl font-semibold">
            Sell {d.keyword} for cash in Toronto with Road2Resell
          </h2>

          <p className="leading-8 text-[#68766c]">
            {d.intro} We make selling used electronics straightforward:
            request a quote, arrange collection at your doorstep and receive
            cash on the spot when the sale is completed.
          </p>
        </section>

        {/* LOCAL SEO AND FAQs */}
        <LocalSEOSection
          device={d.keyword.toLowerCase()}
          intro={d.intro}
          whatWeReview={[
            "Exact model and generation",
            "Storage and configuration",
            "Screen, battery and overall condition",
            "Accessories and any faults",
          ]}
          faqs={[
            [
              `Which ${d.keyword} models can I sell?`,
              "Choose your model above and submit its condition and configuration for a quote.",
            ],
            [
              `Can I sell a used ${d.keyword} with damage?`,
              "Describe any damage or faults in your quote request so the team can review the device accurately.",
            ],
            [
              "Do you provide pickup in Toronto and the GTA?",
              "Yes. Road2Resell provides free doorstep pickup throughout the GTA.",
            ],
            [
              "When do I get paid?",
              "Road2Resell pays cash on the spot when your device is collected and the sale is completed.",
            ],
          ]}
        />
      </main>

      <Footer />
    </>
  );
}