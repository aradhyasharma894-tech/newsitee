import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

type Props = { kind: "phone" | "laptop"; eyebrow: string; title: string; description: string };

/** Procedural Three.js product model. Drag to rotate; uses a CDN module so no app dependency is required. */
export default function ProductExperience3D({ kind, eyebrow, title, description }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let renderer: any;
    let frame = 0;
    let cleanup = () => {};
    const mount = mountRef.current;
    if (!mount) return;

    const boot = async () => {
      try {
        const dynamicImport = new Function("url", "return import(url)") as (url: string) => Promise<any>;
        const THREE = await dynamicImport("https://esm.sh/three@0.160.0");
        if (disposed) return;
        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#f2f5f0");
        const camera = new THREE.PerspectiveCamera(window.matchMedia("(max-width: 767px)").matches ? 43 : 34, 1, 0.1, 100);
        camera.position.set(0, 0.15, kind === "phone" ? 8.2 : 9.6);
        const compact = window.matchMedia("(max-width: 767px)").matches;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        renderer = new THREE.WebGLRenderer({ antialias: !compact, alpha: false, powerPreference: compact ? "low-power" : "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.6));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        mount.appendChild(renderer.domElement);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x879589, 2.1));
        const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(4, 6, 7); scene.add(key);
        const rim = new THREE.DirectionalLight(0x9fc8a8, 2.4); rim.position.set(-5, 2, -4); scene.add(rim);
        const product = new THREE.Group(); scene.add(product);
        const mat = (color: string, metalness = 0.72, roughness = 0.24) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
        const dark = mat("#171c19", 0.25, 0.18);
        const silver = mat("#b9c2bb", 0.88, 0.2);
        const green = mat("#315c43", 0.55, 0.23);
        const glass = new THREE.MeshPhysicalMaterial({ color: "#101c17", metalness: 0.25, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.08 });
        const box = (w: number, h: number, d: number, material: any, x=0, y=0, z=0, parent=product) => { const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material); mesh.position.set(x,y,z); parent.add(mesh); return mesh; };
        const cylinder = (r: number, h: number, material: any, x: number, y: number, z: number, parent=product) => { const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,48), material); mesh.position.set(x,y,z); parent.add(mesh); return mesh; };

        if (kind === "phone") {
          const body = box(2.02, 4.15, 0.23, silver); body.rotation.z = -0.12;
          const front = box(1.91, 4.02, 0.035, glass, 0, 0, 0.135); front.rotation.z = -0.12;
          const screenGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.82,3.8), new THREE.MeshBasicMaterial({ color: "#244c37" })); screenGlow.position.set(0,0,0.158); screenGlow.rotation.z=-0.12; product.add(screenGlow);
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.82,48,48), new THREE.MeshStandardMaterial({ color:"#a9c8ae", emissive:"#315c43", emissiveIntensity:0.35, roughness:0.3 })); orb.scale.set(1,1.12,0.3); orb.position.set(0.1,0.2,0.19); product.add(orb);
          const cameraPlate = box(0.82, 1.03, 0.09, green, -0.47, 1.35, -0.17); cameraPlate.rotation.z=-0.12;
          [-0.72,-0.22].forEach((x) => { const lens = cylinder(0.17,0.07,dark,x,1.62,-0.23); lens.rotation.x=Math.PI/2; const glint=cylinder(0.105,0.075,mat("#52675a",0.7,0.12),x,1.62,-0.28); glint.rotation.x=Math.PI/2; });
          const flash = cylinder(0.055,0.04,mat("#e8eadf",0.1,0.3),-0.47,1.03,-0.23); flash.rotation.x=Math.PI/2;
          const sideButton = box(0.045,0.55,0.09,green,1.03,0.8,0); sideButton.rotation.z=-0.12;
        } else {
          const base = box(4.5,0.16,3.0,silver,0,-1.05,0); base.rotation.x=-0.06;
          const keyboard = box(3.65,0.025,1.38,mat("#77847a",0.55,0.48),0,-0.95,-0.25);
          for (let row=0; row<5; row++) for (let col=0; col<14; col++) box(0.19,0.018,0.16,mat("#d4d9d4",0.55,0.38),-1.52+col*0.235,-0.925,-0.82+row*0.24);
          box(1.05,0.018,0.65,mat("#aab4ac",0.8,0.25),0,-0.94,0.92);
          const lid = new THREE.Group(); lid.position.set(0, -0.96, -1.42); product.add(lid);
          const displayShell = box(4.5,2.95,0.14,silver,0,1.48,0,lid); displayShell.rotation.x=-0.08;
          const display = box(4.28,2.72,0.025,glass,0,1.48,0.085,lid); display.rotation.x=-0.08;
          const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.15,2.58),new THREE.MeshBasicMaterial({color:"#234c35"})); screen.position.set(0,1.48,0.105); screen.rotation.x=-0.08; lid.add(screen);
          const glow = new THREE.Mesh(new THREE.SphereGeometry(1.35,48,48),new THREE.MeshStandardMaterial({color:"#a9c8ae",emissive:"#315c43",emissiveIntensity:0.4,roughness:0.28})); glow.scale.set(1.45,0.9,0.2); glow.position.set(0.55,1.55,0.14); lid.add(glow);
          lid.rotation.x=-0.34;
        }
        const floor = new THREE.Mesh(new THREE.CircleGeometry(3.1,64),new THREE.MeshBasicMaterial({color:"#dfe8df",transparent:true,opacity:0.72})); floor.rotation.x=-Math.PI/2; floor.position.y=-1.2; scene.add(floor);

        const resize = () => { if (!mount || disposed) return; const w=mount.clientWidth || 600; const h=mount.clientHeight || 320; camera.fov = w < 600 ? 43 : 34; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); };
        resize();
        let dragging=false, lastX=0, lastY=0, targetX=0, targetY=0;
        const down=(e:PointerEvent)=>{dragging=true;lastX=e.clientX;lastY=e.clientY;mount.setPointerCapture?.(e.pointerId);};
        const move=(e:PointerEvent)=>{if(!dragging)return;targetY+=(e.clientX-lastX)*0.008;targetX+=(e.clientY-lastY)*0.006;lastX=e.clientX;lastY=e.clientY;};
        const up=()=>{dragging=false;};
        mount.addEventListener("pointerdown",down); mount.addEventListener("pointermove",move); window.addEventListener("pointerup",up);
        const observer=new ResizeObserver(resize); observer.observe(mount);
        let visible = true; let lastFrame = 0; const observerVisibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }); observerVisibility.observe(mount);
        const animate=(now=0)=>{frame=requestAnimationFrame(animate); if(!visible || (compact && now-lastFrame < 33)) return; lastFrame=now; if(!dragging && !reducedMotion)targetY+=compact ? 0.0014 : 0.0024; product.rotation.y+=(targetY-product.rotation.y)*0.055; product.rotation.x+=(Math.max(-0.35,Math.min(0.35,targetX))-product.rotation.x)*0.055; renderer.render(scene,camera);};
        animate(); setReady(true);
        cleanup=()=>{cancelAnimationFrame(frame);observer.disconnect();observerVisibility.disconnect();mount.removeEventListener("pointerdown",down);mount.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up);renderer?.dispose();scene.traverse((o:any)=>{o.geometry?.dispose?.();if(Array.isArray(o.material))o.material.forEach((m:any)=>m.dispose?.());else o.material?.dispose?.();});if(renderer?.domElement.parentNode===mount)mount.removeChild(renderer.domElement);};
      } catch (e) { console.error("3D product experience could not initialise",e); setFailed(true); }
    };
    boot();
    return () => { disposed=true; cleanup(); };
  }, [kind]);

  return <section className="border-y border-[#e5ebe4] bg-[#f2f5f0] px-4 py-10 sm:px-5 sm:py-14 md:px-12 md:py-24">
    <div className="mx-auto grid max-w-[1380px] items-center gap-6 md:grid-cols-[.78fr_1.22fr] md:gap-14">
      <div className="max-w-xl"><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#52745c]">{eyebrow}</p><h2 className="mt-4 text-[2rem] font-semibold leading-[1.04] tracking-[-.055em] text-[#17231d] sm:text-4xl md:mt-5 md:text-6xl">{title}</h2><p className="mt-4 max-w-md text-sm leading-6 text-[#68766c] sm:leading-7 md:mt-6 md:text-base">{description}</p><div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#d4ded4] bg-white px-4 py-2 text-xs font-semibold text-[#315c43]"><RotateCcw size={14}/> Drag to explore in 3D</div><p className="mt-4 text-[10px] leading-5 text-[#8a968c]">Interactive real-time 3D model · illustrative product design, not an exact manufacturer CAD model.</p></div>
      <div className="relative overflow-hidden rounded-[2rem] border border-[#e0e8df] bg-[#f2f5f0] shadow-[0_24px_80px_rgba(30,60,39,.10)]"><div ref={mountRef} className="h-[260px] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:h-[340px] md:h-[420px] lg:h-[480px]" aria-label={`Interactive 3D ${kind} model`}/>{!ready&&!failed&&<div className="pointer-events-none absolute inset-0 grid place-items-center text-xs text-[#778579]">Loading interactive 3D experience…</div>}{failed&&<div className="absolute inset-0 grid place-items-center bg-[#f2f5f0] p-8 text-center text-sm text-[#68766c]">The interactive 3D viewer needs a connection to load. Please check your connection and refresh.</div>}<span className="absolute bottom-5 right-6 text-[9px] font-semibold tracking-[.22em] text-[#839087]">ROAD2RESELL / PRODUCT LAB</span></div>
    </div>
  </section>;
}
