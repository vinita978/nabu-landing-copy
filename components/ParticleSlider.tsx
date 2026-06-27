'use client'

import React, { useEffect, useRef, useState } from "react";

type ParticleSliderProps = {
  className?: string;
  color?: string; // hex color for monochrome particles
  restless?: boolean;
  ptlGap?: number; // gap between particles
  ptlSize?: number; // particle size
};

declare global {
  interface Window {
    ParticleSlider?: any;
    dat?: any;
  }
}

// A lightweight wrapper that mounts the original ParticleSlider logic inside a scoped container.
// It loads the external ps-0.9.js script dynamically and uses the base64 image from public/logo/base64.txt
// without affecting the rest of the app. All listeners are cleaned up on unmount.
export default function ParticleSlider({ className, color = "#c9f740", restless = true, ptlGap, ptlSize }: ParticleSliderProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [imgData, setImgData] = useState<string | null>(null);
  const [scriptLoaded, setScriptLoaded] = useState<boolean>(false);
  // const imgData = ""

  // Fetch base64 content from public/logo/base64.txt
  useEffect(() => {
    let aborted = false;
    fetch("/logo/base64.txt")
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error("Failed to load base64 image"))))
      .then((txt) => {
        if (!aborted) setImgData(txt.trim());
      })
      .catch(() => {
        // no-op: keep component silent if fetch fails
      });
    return () => {
      aborted = true;
    };
  }, []);

  // Load external ParticleSlider script once (idempotent)
  useEffect(() => {
    if (window.ParticleSlider) {
      setScriptLoaded(true);
      return; // already loaded
    }
    
    const existing = document.querySelector<HTMLScriptElement>("script[data-particleslider]");
    if (existing) {
      // Script exists but might not be loaded yet, add listener
      const handleLoad = () => {
        if (window.ParticleSlider) {
          setScriptLoaded(true);
          existing.removeEventListener("load", handleLoad);
        }
      };
      existing.addEventListener("load", handleLoad);
      
      // Fallback: check periodically if script loaded
      const checkInterval = setInterval(() => {
        if (window.ParticleSlider) {
          setScriptLoaded(true);
          clearInterval(checkInterval);
          existing.removeEventListener("load", handleLoad);
        }
      }, 100);
      
      // Clear interval after 10 seconds
      setTimeout(() => clearInterval(checkInterval), 10000);
      
      return () => {
        clearInterval(checkInterval);
        existing.removeEventListener("load", handleLoad);
      };
    }

    const script = document.createElement("script");
    script.src = "https://s3-us-west-2.amazonaws.com/s.cdpn.io/23500/ps-0.9.js";
    script.async = true;
    script.setAttribute("data-particleslider", "true");
    
    const handleLoad = () => {
      if (window.ParticleSlider) {
        setScriptLoaded(true);
      }
    };
    
    const handleError = () => {
      console.warn("Failed to load ParticleSlider script");
    };
    
    script.addEventListener("load", handleLoad);
    script.addEventListener("error", handleError);
    document.body.appendChild(script);

    // Fallback: check periodically if script loaded
    const checkInterval = setInterval(() => {
      if (window.ParticleSlider) {
        setScriptLoaded(true);
        clearInterval(checkInterval);
      }
    }, 100);
    
    // Clear interval after 10 seconds
    setTimeout(() => clearInterval(checkInterval), 10000);

    return () => {
      clearInterval(checkInterval);
      script.removeEventListener("load", handleLoad);
      script.removeEventListener("error", handleError);
    };
  }, []);

  // Initialize the particle effect when script and image are ready
  useEffect(() => {
    if (!hostRef.current || !imgData || !scriptLoaded || !window.ParticleSlider) return;

    const host = hostRef.current;
    let ps: any = null;
    let container: HTMLDivElement | null = null;

    const initializeParticleSlider = () => {
      // Clean up previous instance if it exists
      if (ps) {
        try { if (typeof ps.destroy === "function") ps.destroy(); } catch (_) {}
      }
      if (container && host.contains(container)) {
        host.removeChild(container);
      }

      // Get current dimensions
      const rect = host.getBoundingClientRect();
      const containerWidth = rect.width || host.offsetWidth || window.innerWidth;
      const containerHeight = rect.height || host.offsetHeight || window.innerHeight;

      // Create isolated container that the third-party script expects
      container = document.createElement("div");
      container.id = "particle-slider"; // library expects this id
      container.style.position = "absolute";
      container.style.inset = "0";
      container.style.backgroundColor = "transparent";
      container.style.overflow = "hidden";
      container.style.width = "100%";
      container.style.height = "100%";

      // Inner markup per original snippet
      const slides = document.createElement("div");
      slides.className = "slides";
      const slide = document.createElement("div");
      slide.className = "slide";
      slide.id = "first-slide";
      slide.setAttribute("data-src", imgData);
      slides.appendChild(slide);
      const canvas = document.createElement("canvas");
      canvas.className = "draw";

      container.appendChild(slides);
      container.appendChild(canvas);
      host.appendChild(container);

      // Minimal styles to align with the snippet (hide slides, full-bleed canvas)
      const style = document.createElement("style");
      style.textContent = `
        #particle-slider { width: 100%; height: 100%; background: #171717; }
        #particle-slider .slides { display: none; }
        #particle-slider canvas.draw { position: absolute; inset: 0; width: 100%; height: 100%; }
      `;
      container.appendChild(style);

      // Initialize ParticleSlider with current dimensions
      ps = new window.ParticleSlider({
        ptlGap: typeof ptlGap === "number" ? ptlGap : (containerWidth < 1000 ? 1 : 1),
        ptlSize: typeof ptlSize === "number" ? ptlSize : (containerWidth < 1000 ? 1 : 1),
        width: Math.max(containerWidth, 800),
        height: Math.max(containerHeight, 600),
      });

      // Configure color/restlessness if supported
      try {
        ps.mouseForce = 60;
        ps.restless = restless;
        ps.color = color;
        ps.monochrome = true;
        if (typeof ps.setColor === "function") {
          ps.setColor(color);
        }
        if (typeof ps.init === "function") ps.init(true);
      } catch (_) {
        // swallow any cross-lib errors; keep the component from crashing the app
      }
    };

    // Initialize on mount
    initializeParticleSlider();

    // Handle window resize to reinitialize particle slider
    const handleResize = () => {
      // Debounce resize events
      clearTimeout((window as any).particleSliderResizeTimeout);
      (window as any).particleSliderResizeTimeout = setTimeout(() => {
        initializeParticleSlider();
      }, 250);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout((window as any).particleSliderResizeTimeout);
      try { if (ps && typeof ps.destroy === "function") ps.destroy(); } catch (_) {}
      if (container && host.contains(container)) host.removeChild(container);
    };
  }, [imgData, scriptLoaded, color, restless, ptlGap, ptlSize]);

  return (
    <div
      ref={hostRef}
      className={className}
      style={{ position: "relative", width: "100%", height: "100%"}}
      aria-label="Particle Slider"
    />
  );
}


