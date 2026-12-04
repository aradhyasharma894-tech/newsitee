import { useEffect, useRef, useState } from "react";

type ViewerProps = { finish: "natural" | "black" | "desert" };

/** A real-time Three.js phone model. The model is generated from geometry in the browser. */
export default function Iphone3DViewer({ finish }: ViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Loading interactive 3D model…");

  useEffect(() => {
    let renderer: any;
    let frame = 0;
    let disposed = false;
    let cleanup = () => {};
    const mount = mountRef.current;
    if (!mount) return;

    const loadModule = (url: string) => (new Function("url", "return import(url)") as (url: string) => Promise<any>)(url);

    Promise.all([
      loadModule("https://esm.sh/three@0.180.0"),
    ]).then(([THREE]) => {
      if (disposed || !mount) return;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#f4f6f3");
      const compact = window.matchMedia("(max-width: 767px)").matches;
      const camera = new THREE.PerspectiveCamera(compact ? 43 : 34, mount.clientWidth / mount.clientHeight, 0.1, 100);
      camera.position.set(7.2, 4.6, compact ? 12 : 9.5);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: !compact, alpha: false, powerPreference: compact ? "low-power" : "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.6));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      mount.replaceChildren(renderer.domElement);
      renderer.domElement.setAttribute("aria-label", "Interactive three-dimensional iPhone model. Drag to rotate.");

      scene.add(new THREE.HemisphereLight(0xffffff, 0x9ba69d, 2.2));
      const key = new THREE.DirectionalLight(0xffffff, 3.4); key.position.set(5, 8, 7); scene.add(key);
      const rim = new THREE.DirectionalLight(0xd7e8dd, 2.5); rim.position.set(-6, 2, -5); scene.add(rim);
      const fill = new THREE.PointLight(0xffffff, 30, 30); fill.position.set(0, -3, 6); scene.add(fill);

      const phone = new THREE.Group(); scene.add(phone);
      const finishes: Record<string, number> = { natural: 0xb8b8b0, black: 0x343638, desert: 0xc8a98d };
      const metal = new THREE.MeshStandardMaterial({ color: finishes[finish], metalness: 0.88, roughness: 0.22 });
      const glass = new THREE.MeshPhysicalMaterial({ color: 0x101417, metalness: 0.15, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08 });
      const back = new THREE.MeshStandardMaterial({ color: finishes[finish], metalness: 0.35, roughness: 0.28 });
      const black = new THREE.MeshStandardMaterial({ color: 0x080a0b, metalness: 0.22, roughness: 0.16 });
      const lensGlass = new THREE.MeshPhysicalMaterial({ color: 0x111c28, metalness: 0.7, roughness: 0.08, clearcoat: 1 });
      const shape = new THREE.Shape();
      const w = 1.45, h = 3.0, r = 0.22;
      shape.moveTo(-w + r, -h); shape.lineTo(w - r, -h); shape.quadraticCurveTo(w, -h, w, -h + r);
      shape.lineTo(w, h - r); shape.quadraticCurveTo(w, h, w - r, h); shape.lineTo(-w + r, h);
      shape.quadraticCurveTo(-w, h, -w, h - r); shape.lineTo(-w, -h + r); shape.quadraticCurveTo(-w, -h, -w + r, -h);
      const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.045, bevelThickness: 0.045, curveSegments: 12 });
      bodyGeo.translate(0, 0, -0.08);
      phone.add(new THREE.Mesh(bodyGeo, metal));

      const panelGeo = new THREE.Shape();
      const pw = 1.36, ph = 2.9, pr = 0.18;
      panelGeo.moveTo(-pw + pr, -ph); panelGeo.lineTo(pw - pr, -ph); panelGeo.quadraticCurveTo(pw, -ph, pw, -ph + pr);
      panelGeo.lineTo(pw, ph - pr); panelGeo.quadraticCurveTo(pw, ph, pw - pr, ph); panelGeo.lineTo(-pw + pr, ph);
      panelGeo.quadraticCurveTo(-pw, ph, -pw, ph - pr); panelGeo.lineTo(-pw, -ph + pr); panelGeo.quadraticCurveTo(-pw, -ph, -pw + pr, -ph);
      const panel = new THREE.Mesh(new THREE.ShapeGeometry(panelGeo, 16), glass); panel.position.z = 0.09; phone.add(panel);
      const backPanel = new THREE.Mesh(new THREE.ShapeGeometry(panelGeo, 16), back); backPanel.position.z = -0.091; backPanel.rotation.y = Math.PI; phone.add(backPanel);

      // Dynamic island and screen detail.
      const island = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(0.52, 0.16, 0.08, THREE)), black);
      island.position.set(0, 2.62, 0.105); phone.add(island);
      const screenGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 4.6), new THREE.MeshBasicMaterial({ color: 0x233c34, transparent: true, opacity: 0.28 }));
      screenGlow.position.set(0, -0.15, 0.101); phone.add(screenGlow);

      // Three-camera island on the rear, with glass lenses and metallic rings.
      const bump = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.08, 0.12), metal); bump.position.set(-0.73, 1.88, -0.16); phone.add(bump);
      const addLens = (x: number, y: number) => {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.075, 48), metal); ring.rotation.x = Math.PI / 2; ring.position.set(x, y, -0.235); phone.add(ring);
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.08, 48), lensGlass); lens.rotation.x = Math.PI / 2; lens.position.set(x, y, -0.28); phone.add(lens);
        const glint = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: 0x9eb9c8 })); glint.position.set(x - 0.05, y + 0.06, -0.325); phone.add(glint);
      };
      addLens(-0.96, 2.12); addLens(-0.49, 2.12); addLens(-0.96, 1.64);
      const flash = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), new THREE.MeshBasicMaterial({ color: 0xe8e4d6 })); flash.position.set(-0.48, 1.66, -0.225); phone.add(flash);
      const sideButton = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.48, 0.12), metal); sideButton.position.set(1.49, 1.45, 0); phone.add(sideButton);
      const volume = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.64, 0.12), metal); volume.position.set(-1.49, 1.2, 0); phone.add(volume);

      // Soft studio plinth and concentric stage rings.
      const stage = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 2.9, 0.08, 96), new THREE.MeshStandardMaterial({ color: 0xe7ebe7, metalness: 0.18, roughness: 0.7 }));
      stage.position.y = -3.65; scene.add(stage);
      const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 8, 120);
      const ringMesh = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x9eafa3, transparent: true, opacity: 0.55 })); ringMesh.rotation.x = Math.PI / 2; ringMesh.position.y = -3.59; scene.add(ringMesh);

      let pointerDown = false, lastX = 0, lastY = 0, targetY = 0.35, targetX = -0.12;
      const onDown = (e: PointerEvent) => { pointerDown = true; lastX = e.clientX; lastY = e.clientY; renderer.domElement.setPointerCapture(e.pointerId); };
      const onMove = (e: PointerEvent) => { if (!pointerDown) return; targetY += (e.clientX - lastX) * 0.009; targetX += (e.clientY - lastY) * 0.005; targetX = Math.max(-0.8, Math.min(0.8, targetX)); lastX = e.clientX; lastY = e.clientY; };
      const onUp = () => { pointerDown = false; };
      renderer.domElement.addEventListener("pointerdown", onDown); renderer.domElement.addEventListener("pointermove", onMove); renderer.domElement.addEventListener("pointerup", onUp); renderer.domElement.addEventListener("pointercancel", onUp);
      const onResize = () => { if (!mount) return; camera.fov = mount.clientWidth < 600 ? 43 : 34; camera.aspect = mount.clientWidth / mount.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(mount.clientWidth, mount.clientHeight); };
      window.addEventListener("resize", onResize);
      const onScroll = () => { const rect = mount.getBoundingClientRect(); const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height))); targetY = 0.25 + progress * Math.PI * 1.7; };
      window.addEventListener("scroll", onScroll, { passive: true });
      let visible = true; let lastFrame = 0; const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }); visibility.observe(mount);
      const animate = (now = 0) => { frame = requestAnimationFrame(animate); if (!visible || (compact && now - lastFrame < 33)) return; lastFrame = now; if (!pointerDown && !reducedMotion) targetY += compact ? 0.001 : 0.0018; phone.rotation.y += (targetY - phone.rotation.y) * 0.045; phone.rotation.x += (targetX - phone.rotation.x) * 0.045; phone.position.y = reducedMotion ? 0 : Math.sin(performance.now() * 0.00065) * 0.08; renderer.render(scene, camera); };
      animate(); setStatus("Drag to rotate · Scroll to explore");
      cleanup = () => { cancelAnimationFrame(frame); visibility.disconnect(); window.removeEventListener("resize", onResize); window.removeEventListener("scroll", onScroll); renderer.domElement.removeEventListener("pointerdown", onDown); renderer.domElement.removeEventListener("pointermove", onMove); renderer.domElement.removeEventListener("pointerup", onUp); renderer.domElement.removeEventListener("pointercancel", onUp); renderer.dispose(); scene.traverse((obj: any) => { if (obj.geometry) obj.geometry.dispose(); if (obj.material) { const mats = Array.isArray(obj.material) ? obj.material : [obj.material]; mats.forEach((m: any) => m.dispose()); } }); };

      function roundedRect(width: number, height: number, radius: number, T: any) {
        const s = new T.Shape(); const x = -width / 2, y = -height / 2;
        s.moveTo(x + radius, y); s.lineTo(x + width - radius, y); s.quadraticCurveTo(x + width, y, x + width, y + radius);
        s.lineTo(x + width, y + height - radius); s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        s.lineTo(x + radius, y + height); s.quadraticCurveTo(x, y + height, x, y + height - radius); s.lineTo(x, y + radius); s.quadraticCurveTo(x, y, x + radius, y); return s;
      }
    }).catch((error) => {
      console.error("Road2Resell 3D viewer could not load:", error);
      setStatus("3D preview unavailable — check your internet connection to load the viewer.");
    });

    return () => { disposed = true; cleanup(); if (frame) cancelAnimationFrame(frame); if (renderer) renderer.dispose(); };
  }, [finish]);

  return <div className="iphone-viewer-shell"><div className="iphone-viewer touch-pan-y" ref={mountRef} /><div className="iphone-viewer-status">{status}</div><div className="iphone-viewer-tag">INTERACTIVE 3D MODEL</div></div>;
}
