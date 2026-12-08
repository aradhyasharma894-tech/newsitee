import { SellHandoverScene } from "@/components/SellHandoverScene";

const Footer = () => {
  return (
    <>
      <SellHandoverScene />
      <footer className="bg-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
          
          {/* LEFT */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-extrabold mb-6">
              Sell <span className="text-green-600">Smart</span>. Earn{" "}
              <span className="text-green-600">More</span>.
            </h2>

            {/* Icons */}
            <div className="flex justify-center md:justify-start gap-5">
              <a
                href="https://www.facebook.com/profile.php?id=61587572108666&mibextid=wwXIfr"
                target="_blank"
              >
                <img
                  src="/images/facebook.png"
                  className="w-5 h-5 hover:scale-110 transition"
                />
              </a>

              <a
                href="https://www.instagram.com/road2reselltoronto"
                target="_blank"
              >
                <img
                  src="/images/instagram.png"
                  className="w-5 h-5 hover:scale-110 transition"
                />
              </a>

              <a
                href="https://www.ebay.ca/str/road2resellelectronics"
                target="_blank"
              >
                <img
                  src="/images/ebay.png"
                  className="w-5 h-5 hover:scale-110 transition"
                />
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="text-center md:text-right space-y-3 text-gray-700">
            <p>
              <a
                href="mailto:road2reselltoronto@gmail.com"
                className="underline hover:text-green-600"
              >
                road2reselltoronto@gmail.com
              </a>
            </p>

            <p>
              Call Us:{" "}
              <a
                href="tel:+19426603737"
                className="underline hover:text-green-600"
              >
                +1 (942) 660-3737
              </a>
            </p>

            <p>
              Toronto & Greater Toronto Area – Electronics <br />
              <span className="underline">Pickup Available</span>
            </p>
          </div>
        </div>

        <nav aria-label="Sell electronics categories" className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-gray-700"><a href="/phones">Sell phones</a><a href="/laptops">Sell laptops</a><a href="/tablets">Sell tablets</a><a href="/cameras">Sell cameras</a><a href="/camera-lenses">Sell camera lenses</a><a href="/ai-glasses">Sell AI glasses</a><a href="/vr-headsets">Sell VR headsets</a><a href="/speakers">Sell speakers</a><a href="/gaming-pc">Sell gaming PCs</a><a href="/shop">Shop electronics</a><a href="/#locations">Locations</a></nav>

        {/* BOTTOM */}
        <div className="text-center mt-10 text-sm text-gray-600">
          © {new Date().getFullYear()} Road2Resell. All rights reserved. Request quotes for phones, laptops, tablets, camera lenses, AI glasses, VR headsets, speakers, gaming PCs and other used electronics in Toronto and the GTA.
        </div>
      </div>
      </footer>
    </>
  );
};

export default Footer;