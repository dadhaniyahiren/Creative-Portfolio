import { useEffect } from "react";

const BASE_URL = "https://dadhaniyahiren.vercel.app";

const ROUTE_META = {
  "/": {
    title: "Hiren Dadhaniya — Creative Developer & Frontend Architect",
    description:
      "Hiren Dadhaniya (Hiren Studio) is a Creative Developer & Frontend Architect in India specializing in React 19, GSAP motion, WebGL/Three.js, and full-stack web apps.",
  },
  "/work": {
    title: "Selected Works — Hiren Dadhaniya | React, WebGL & Full-Stack",
    description:
      "Explore interactive 3D worlds, GSAP scroll experiences, and full-stack web applications built by Hiren Dadhaniya with live demos and source code.",
  },
  "/resume": {
    title: "Resume — Hiren Dadhaniya | Front-End & Full-Stack Developer",
    description:
      "View Hiren Dadhaniya's experience at Orionik Technologies, BCA & M.Sc. IT education, technical skills, projects, and downloadable PDF resume.",
  },
  "/contact": {
    title: "Contact — Hiren Studio | Start a Web or WebGL Project",
    description:
      "Get in touch with Hiren Dadhaniya for freelance interactive websites, Three.js/WebGL builds, design systems, and full-stack web applications.",
  },
};

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useDocumentMeta(currentPath) {
  useEffect(() => {
    const meta = ROUTE_META[currentPath] || ROUTE_META["/"];
    const url = currentPath === "/" ? `${BASE_URL}/` : `${BASE_URL}${currentPath}`;

    document.title = meta.title;
    setMetaTag('meta[name="description"]', "name", "description", meta.description);
    setMetaTag('meta[property="og:title"]', "property", "og:title", meta.title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", meta.description);
    setMetaTag('meta[property="og:url"]', "property", "og:url", url);
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [currentPath]);
}
