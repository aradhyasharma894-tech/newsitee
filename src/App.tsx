import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import Index from "./pages/Index";
import AcceptedDevices from "./pages/AcceptedDevices";
import Phones from "./pages/Phones";
import Laptops from "./pages/Laptops";
import Tablets from "./pages/Tablets";
import GamingConsoles from "./pages/GamingConsoles";
import Cameras from "./pages/Cameras";
import Drones from "./pages/Drones";
import SmartWatches from "./pages/SmartWatches";
import Headphones from "./pages/Headphones";
import OtherDevices from "./pages/OtherDevices";
import Shop from "./pages/Shop";
import OrderConfirmation from "./pages/OrderConfirmation";
import NotFound from "./pages/NotFound";
import IphoneExperience from "./pages/IphoneExperience";
import ProductDetail from "./pages/ProductDetail";
import AdditionalCategory from "./pages/AdditionalCategory";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/accepted-devices" element={<AcceptedDevices />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/phones" element={<Phones />} />
            <Route path="/device/iphone" element={<IphoneExperience />} />
            <Route path="/product/:category/:slug" element={<ProductDetail />} />
            <Route path="/laptops" element={<Laptops />} />
            <Route path="/tablets" element={<Tablets />} />
            <Route path="/gaming-consoles" element={<GamingConsoles />} />
            <Route path="/cameras" element={<Cameras />} />
            <Route path="/drones" element={<Drones />} />
            <Route path="/smart-watches" element={<SmartWatches />} />
            <Route path="/headphones" element={<Headphones />} />
            <Route path="/other-devices" element={<OtherDevices />} />
            <Route path="/camera-lenses" element={<AdditionalCategory category="camera-lenses" />} />
            <Route path="/ai-glasses" element={<AdditionalCategory category="ai-glasses" />} />
            <Route path="/vr-headsets" element={<AdditionalCategory category="vr-headsets" />} />
            <Route path="/speakers" element={<AdditionalCategory category="speakers" />} />
            <Route path="/gaming-pc" element={<AdditionalCategory category="gaming-pc" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
