"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const GlobeGL = dynamic(() => import("react-globe.gl"), { ssr: false });

export default function Globe() {
  const globeEl = useRef();

  useEffect(() => {
    if (!globeEl.current) return;
    const globe = globeEl.current;
    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.6;
    globe.pointOfView({ lat: 25.2, lng: 55.3, altitude: 1.8 }); // Focus Dubai
    globe.globeMaterial().color = "#f5c146";
    globe.globeMaterial().emissive = "#f5c146";
    globe.globeMaterial().emissiveIntensity = 0.15;
  }, []);

  return (
    <div style={{ height: "360px", width: "100%", marginBottom: "2rem" }}>
      <GlobeGL
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
        backgroundColor="rgba(0,0,0,0)"
        showAtmosphere={true}
        atmosphereColor="#f5c146"
        showGraticules={false}
      />
    </div>
  );
}
