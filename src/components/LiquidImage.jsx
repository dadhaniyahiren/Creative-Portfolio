import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const TENSION = 140;
const FRICTION = 13;
const BASE_SCALE = 1;
const BASE_FREQ = 0.009;
const HOVER_FREQ = 0.022;

export default function LiquidImage({
  src,
  videoSrc,
  poster,
  alt,
  placeholder,
  maxScale = 28,
  bare = false,
  disableHover = false,
  className = "",
}) {
  const filterId = `liquid-${useId().replace(/:/g, "")}`;
  const figRef = useRef(null);
  const mediaRef = useRef(null);
  const turbRef = useRef(null);
  const dispRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [loaded, setLoaded] = useState(Boolean(videoSrc));

  useEffect(() => {
    if (videoSrc) {
      setLoaded(true);
      return;
    }
    const img = mediaRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, videoSrc]);

  useEffect(() => {
    if (disableHover || maxScale <= 0) return;
    const fig = figRef.current;
    const turb = turbRef.current;
    const disp = dispRef.current;
    if (!fig || !turb || !disp) return;

    const desktopHoverMQ = window.matchMedia(
      "(hover: hover) and (min-width: 769px)"
    );

    let currentScale = BASE_SCALE;
    let targetScale = BASE_SCALE;
    let velScale = 0;

    let currentFreq = BASE_FREQ;
    let targetFreq = BASE_FREQ;
    let velFreq = 0;

    let rafId = null;
    let lastTime = 0;

    function step(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const accelScale =
        -TENSION * (currentScale - targetScale) - FRICTION * velScale;
      velScale += accelScale * dt;
      currentScale += velScale * dt;

      const accelFreq =
        -TENSION * (currentFreq - targetFreq) - FRICTION * velFreq;
      velFreq += accelFreq * dt;
      currentFreq += velFreq * dt;

      disp.setAttribute("scale", Math.max(0, currentScale).toFixed(2));
      turb.setAttribute(
        "baseFrequency",
        Math.max(0.001, currentFreq).toFixed(4)
      );

      const settledScale =
        Math.abs(currentScale - targetScale) < 0.05 &&
        Math.abs(velScale) < 0.05;
      const settledFreq =
        Math.abs(currentFreq - targetFreq) < 0.0002 &&
        Math.abs(velFreq) < 0.0005;

      if (settledScale && settledFreq) {
        disp.setAttribute("scale", String(targetScale));
        turb.setAttribute("baseFrequency", String(targetFreq));
        rafId = null;
        lastTime = 0;
      } else {
        rafId = requestAnimationFrame(step);
      }
    }

    function animateTo(newScale, newFreq) {
      if (reducedMotion || !desktopHoverMQ.matches) return;
      targetScale = newScale;
      targetFreq = newFreq;
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    }

    const hoverTarget = bare
      ? mediaRef.current
      : fig.closest(".group") || fig;

    const onEnter = () => animateTo(maxScale, HOVER_FREQ);
    const onLeave = () => animateTo(BASE_SCALE, BASE_FREQ);

    if (hoverTarget) {
      hoverTarget.addEventListener("mouseenter", onEnter);
      hoverTarget.addEventListener("mouseleave", onLeave);
    }

    return () => {
      if (hoverTarget) {
        hoverTarget.removeEventListener("mouseenter", onEnter);
        hoverTarget.removeEventListener("mouseleave", onLeave);
      }
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [bare, disableHover, maxScale, reducedMotion]);

  const useSvgFilter = !disableHover && maxScale > 0;

  return (
    <figure
      ref={figRef}
      role="img"
      aria-label={alt}
      className={`liquid-figure${bare ? " is-bare" : ""}${disableHover ? " is-static" : ""}${loaded ? " is-loaded" : ""}${className ? ` ${className}` : ""}`}
    >
      {useSvgFilter && (
        <svg className="liquid-svg" aria-hidden="true">
          <defs>
            <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.009"
                numOctaves="2"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="1"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {!bare && (
        <div className="liquid-placeholder">{placeholder || alt}</div>
      )}

      {videoSrc ? (
        <video
          ref={mediaRef}
          className="liquid-media"
          style={useSvgFilter ? { filter: `url(#${filterId})` } : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <img
          ref={mediaRef}
          className="liquid-media"
          style={useSvgFilter ? { filter: `url(#${filterId})` } : undefined}
          src={src}
          alt={alt}
          loading={bare ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
        />
      )}

      {!bare && !disableHover && (
        <>
          <div className="liquid-vignette" aria-hidden="true" />
          <div className="liquid-veil" aria-hidden="true" />
          <div className="liquid-glow" aria-hidden="true" />
        </>
      )}
    </figure>
  );
}
