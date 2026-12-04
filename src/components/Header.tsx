import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (id: string) => {
    if (location.pathname === "/") {
      // Already on homepage → just scroll
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      // Go to homepage first, then scroll
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const isShopPage = location.pathname.startsWith("/shop");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-3 md:py-0 md:h-20 gap-3 md:gap-0">
        {/* Compact brand row on phones; full brand lockup on desktop */}
        <div
          className="flex w-full md:w-auto items-center justify-center md:justify-start gap-2 md:gap-3 cursor-pointer min-w-0"
          onClick={() => navigate("/")}
        >
          <img
            src="/logo2.png"
            alt="Road2Resell"
            className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto shrink-0 object-contain"
          />
          <div className="flex min-w-0 flex-col">
            <div className="text-lg sm:text-xl md:text-2xl font-bold leading-tight whitespace-nowrap">
              <span className="text-black">Road2</span>
              <span className="text-green-600">Resell</span>
            </div>
            <div className="text-[11px] sm:text-xs md:text-sm text-muted-foreground font-medium leading-snug max-w-[230px]">
              Sell Electronics Right At Your Doorstep!
            </div>
          </div>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <button onClick={() => handleNav("home")} className="nav-btn">Home</button>
          <button onClick={() => handleNav("how-it-works")} className="nav-btn">How It Works</button>
          <button
            onClick={() => navigate("/shop")}
            className={`nav-btn ${isShopPage ? "text-green-600 font-bold" : ""}`}
          >Shop</button>
          <button onClick={() => handleNav("get-quote")} className="nav-btn">Get Quote</button>
          <button onClick={() => handleNav("terms")} className="nav-btn">Terms & Conditions</button>
          <button onClick={() => handleNav("contact")} className="nav-btn">Contact</button>
        </nav>

        {/* Compact action row on mobile; inline actions on desktop */}
        <div className="flex w-full md:w-auto items-center justify-center md:justify-end gap-3 md:gap-4">
          <a
            href="tel:+19426603737"
            className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary transition-colors whitespace-nowrap"
          >
            <Phone className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
            <span>Call Now</span>
          </a>
          <Button
            size="sm"
            onClick={() => handleNav("get-quote")}
            className="bg-green-600 hover:bg-green-700 text-white h-9 px-4"
          >Get Quote</Button>
          <Button
            size="sm"
            onClick={() => navigate("/shop")}
            className={`md:hidden h-9 px-4 text-white ${isShopPage ? "bg-green-700 hover:bg-green-800" : "bg-green-600 hover:bg-green-700"}`}
          >Shop</Button>
        </div>
      </div>
    </header>
  );
};