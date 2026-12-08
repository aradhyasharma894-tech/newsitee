import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
export default function IphoneExperience(){ return <div className="min-h-screen bg-white"><Header/><main className="mx-auto max-w-4xl px-6 py-20"><p className="text-xs font-bold uppercase tracking-[.2em] text-green-700">Road2Resell · iPhone</p><h1 className="mt-4 text-4xl font-semibold">Sell your iPhone for cash in Toronto & GTA.</h1><p className="mt-5 text-base leading-7 text-gray-600">Choose your iPhone model and request a free cash quote with free doorstep pickup throughout the GTA.</p><Link to="/iphone" className="mt-8 inline-flex rounded-full bg-green-700 px-6 py-3 text-white">Choose your iPhone model</Link></main><Footer/></div>; }
