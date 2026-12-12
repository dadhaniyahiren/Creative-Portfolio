import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Mesh,
  Plane,
  Program,
  Renderer,
  RenderTarget,
  Texture,
  Transform,
  Vec2,
} from "ogl";
import { useReducedMotion } from "../hooks/useReducedMotion";

const MAX_RIPPLES = 36;
const BRUSH_URL = "/images/brush3.webp";

const VERTEX_SHADER = `
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BRUSH_FRAGMENT = `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    gl_FragColor = vec4(tex.rgb, tex.a * uOpacity);
  }
`;

const IMAGE_FRAGMENT = `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;
  uniform sampler2D uTexture;
  uniform sampler2D uDisp;
  uniform float uGrayscale;

  const float PI = 3.14159265;

  vec2 getUV(vec2 uv, vec2 textureSize, vec2 planeSize) {
    vec2 tempUV = uv - vec2(0.5);
    float planeAspect = planeSize.x / max(planeSize.y, 1.0);
    float textureAspect = textureSize.x / max(textureSize.y, 1.0);
    if (planeAspect < textureAspect) {
      tempUV = tempUV * vec2(planeAspect / textureAspect, 1.0);
    } else {
      tempUV = tempUV * vec2(1.0, textureAspect / planeAspect);
    }
    tempUV += vec2(0.5);
    return tempUV;
  }

  void main() {
    vec2 uv = getUV(vUv, uImageResolution, uResolution);
    vec4 displacement = texture2D(uDisp, vUv);
    float theta = displacement.r * 1.3 * PI * 0.4;
    vec2 direction = vec2(sin(theta), cos(theta));
    uv = clamp(uv + direction * displacement.r * 0.085, 0.001, 0.999);
    vec4 finalTexture = texture2D(uTexture, uv);
    float gray = dot(finalTexture.rgb, vec3(0.299, 0.587, 0.114));
    vec3 mono = clamp(vec3(gray) * 1.04 - 0.02, 0.0, 1.0);
    gl_FragColor = vec4(mix(finalTexture.rgb, mono, uGrayscale), finalTexture.a);
  }
`;

let sharedBrushImg = null;
function loadBrushImage(cb) {
  if (
    sharedBrushImg &&
    sharedBrushImg.complete &&
    sharedBrushImg.naturalWidth > 0
  ) {
    cb(sharedBrushImg);
    return;
  }
  if (!sharedBrushImg) {
    sharedBrushImg = new Image();
    sharedBrushImg.src = BRUSH_URL;
  }
  if (sharedBrushImg.complete && sharedBrushImg.naturalWidth > 0) {
    cb(sharedBrushImg);
  } else {
    sharedBrushImg.addEventListener("load", () => cb(sharedBrushImg), {
      once: true,
    });
  }
}

export default function RippleImage({
  src,
  alt,
  placeholder,
  className = "",
}) {
  const figRef = useRef(null);
  const imgRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [loaded, setLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [webglReady, setWebglReady] = useState(false);

  const texRef = useRef(null);
  const programRef = useRef(null);
  const wakeRef = useRef(null);

  const resolvedSrc = src ? encodeURI(src) : "";

  function syncImageToTexture(img) {
    if (!img || !img.complete || img.naturalWidth <= 0) return false;
    setImgError(false);
    setLoaded(true);
    if (texRef.current && programRef.current) {
      texRef.current.image = img;
      texRef.current.needsUpdate = true;
      programRef.current.uniforms.uImageResolution.value.set(
        img.naturalWidth || 16,
        img.naturalHeight || 10
      );
      wakeRef.current?.();
    }
    return true;
  }

  // Sync image load + update WebGL texture when src switches (e.g. multi-screen tabs)
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    setImgError(false);
    if (!syncImageToTexture(img)) {
      setLoaded(false);
    }
  }, [resolvedSrc]);

  useEffect(() => {
    const fig = figRef.current;
    if (!fig || reducedMotion) return undefined;

    const desktopHoverMQ = window.matchMedia("(hover: hover)");
    const initialGray = desktopHoverMQ.matches ? 1.0 : 0.0;
    // Create canvas imperatively so React StrictMode double-mount never reuses a lost WebGL context
    const canvas = document.createElement("canvas");
    canvas.className = "ripple-webgl-canvas";
    canvas.setAttribute("aria-hidden", "true");
    fig.appendChild(canvas);

    let destroyed = false;
    let rafId = 0;
    let currentWave = 0;
    let prevX = null;
    let prevY = null;
    let currentGray = initialGray;
    let targetGray = initialGray;
    let renderer;
    let gl;
    try {
      renderer = new Renderer({
        canvas,
        alpha: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
        premultipliedAlpha: false,
      });
      gl = renderer.gl;
    } catch {
      canvas.remove();
      return undefined;
    }

    if (!gl || gl.isContextLost()) {
      canvas.remove();
      return undefined;
    }

    gl.clearColor(0, 0, 0, 0);

    let width = Math.max(fig.clientWidth, 100);
    let height = Math.max(fig.clientHeight, 60);
    renderer.setSize(width, height);

    const camera = new Camera(gl, {
      left: -width / 2,
      right: width / 2,
      bottom: -height / 2,
      top: height / 2,
      near: -10,
      far: 10,
    });
    camera.position.z = 1;

    const mainScene = new Transform();
    const rippleScene = new Transform();

    const dispTarget = new RenderTarget(gl, {
      width: Math.max(256, Math.round(width)),
      height: Math.max(256, Math.round(height)),
      depth: false,
    });

    const brushTexture = new Texture(gl, { generateMipmaps: false });
    loadBrushImage((brushImg) => {
      if (destroyed || gl.isContextLost()) return;
      brushTexture.image = brushImg;
      brushTexture.needsUpdate = true;
      wake();
    });

    const brushProg = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: BRUSH_FRAGMENT,
      uniforms: {
        uMap: { value: brushTexture },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    brushProg.setBlendFunc(gl.SRC_ALPHA, gl.ONE);

    const brushGeo = new Plane(gl, { width: 92, height: 92 });
    const waves = [];
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const mesh = new Mesh(gl, { geometry: brushGeo, program: brushProg });
      mesh.visible = false;
      mesh.rotation.z = Math.random() * Math.PI * 2;
      const wave = {
        mesh,
        opacity: 0,
        scale: 1,
      };
      mesh.onBeforeRender(() => {
        brushProg.uniforms.uOpacity.value = wave.opacity;
      });
      mesh.setParent(rippleScene);
      waves.push(wave);
    }

    const imageTex = new Texture(gl, {
      generateMipmaps: false,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    });
    texRef.current = imageTex;

    const imgEl = imgRef.current;
    const natW = imgEl?.naturalWidth || 16;
    const natH = imgEl?.naturalHeight || 10;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      imageTex.image = imgEl;
      imageTex.needsUpdate = true;
      setLoaded(true);
    }

    const mainGeo = new Plane(gl, { width: 1, height: 1 });
    const mainProg = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: IMAGE_FRAGMENT,
      uniforms: {
        uResolution: { value: new Vec2(width, height) },
        uImageResolution: { value: new Vec2(natW, natH) },
        uTexture: { value: imageTex },
        uDisp: { value: dispTarget.texture },
        uGrayscale: { value: initialGray },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    if (!brushProg.uniformLocations || !mainProg.uniformLocations) {
      texRef.current = null;
      canvas.remove();
      return undefined;
    }

    programRef.current = mainProg;

    const mainMesh = new Mesh(gl, { geometry: mainGeo, program: mainProg });
    mainMesh.scale.set(width, height, 1);
    mainMesh.setParent(mainScene);

    function spawnWave(x, y) {
      const wave = waves[currentWave];
      wave.mesh.visible = true;
      wave.mesh.position.set(x, y, 0);
      wave.opacity = 1;
      wave.scale = 0.9;
      wave.mesh.scale.set(0.9, 0.9, 1);
      currentWave = (currentWave + 1) % MAX_RIPPLES;
    }

    function renderFrame() {
      if (destroyed || gl.isContextLost()) return;
      rafId = 0;

      if (!imageTex.image) {
        return;
      }

      let activeWaves = false;
      for (let i = 0; i < waves.length; i++) {
        const w = waves[i];
        if (!w.mesh.visible) continue;
        activeWaves = true;
        w.mesh.rotation.z += 0.01;
        w.opacity *= 0.955;
        w.scale = 0.982 * w.scale + 0.112;
        w.mesh.scale.set(w.scale, w.scale, 1);
        if (w.opacity < 0.002) {
          w.mesh.visible = false;
          w.opacity = 0;
        }
      }

      const grayDiff = targetGray - currentGray;
      if (Math.abs(grayDiff) > 0.002) {
        currentGray += grayDiff * 0.14;
      } else {
        currentGray = targetGray;
      }
      mainProg.uniforms.uGrayscale.value = currentGray;

      // Render ripple FBO then final displaced image
      renderer.render({ scene: rippleScene, camera, target: dispTarget });
      renderer.render({ scene: mainScene, camera });

      if (activeWaves || Math.abs(targetGray - currentGray) > 0.002) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function wake() {
      if (!destroyed && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }
    wakeRef.current = wake;

    function handleResize() {
      if (destroyed || !figRef.current || gl.isContextLost()) return;
      const newW = Math.max(figRef.current.clientWidth, 100);
      const newH = Math.max(figRef.current.clientHeight, 60);
      if (Math.abs(newW - width) < 1 && Math.abs(newH - height) < 1) return;
      width = newW;
      height = newH;

      renderer.setSize(width, height);
      camera.orthographic({
        left: -width / 2,
        right: width / 2,
        bottom: -height / 2,
        top: height / 2,
        near: -10,
        far: 10,
      });
      dispTarget.setSize(
        Math.max(256, Math.round(width)),
        Math.max(256, Math.round(height))
      );
      mainMesh.scale.set(width, height, 1);
      mainProg.uniforms.uResolution.value.set(width, height);
      wake();
    }

    const ro = new ResizeObserver(handleResize);
    ro.observe(fig);

    const hoverTarget = fig.closest(".group, .work-stack-card") || fig;

    function onMouseEnter() {
      if (!desktopHoverMQ.matches) return;
      targetGray = 0;
      wake();
    }

    function onMouseLeave() {
      prevX = null;
      prevY = null;
      if (!desktopHoverMQ.matches) return;
      targetGray = 1;
      wake();
    }

    function onPointerMove(e) {
      if (
        e.pointerType &&
        e.pointerType !== "mouse" &&
        e.pointerType !== "pen"
      ) {
        return;
      }
      const rect = fig.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * width;
      const y = (0.5 - (e.clientY - rect.top) / rect.height) * height;

      if (
        prevX === null ||
        Math.abs(x - prevX) >= 4 ||
        Math.abs(y - prevY) >= 4
      ) {
        spawnWave(x, y);
        prevX = x;
        prevY = y;
      }

      if (desktopHoverMQ.matches) targetGray = 0;
      wake();
    }

    function onContextLost(e) {
      e.preventDefault();
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      setWebglReady(false);
    }

    canvas.addEventListener("webglcontextlost", onContextLost);
    hoverTarget.addEventListener("mouseenter", onMouseEnter);
    hoverTarget.addEventListener("mouseleave", onMouseLeave);
    fig.addEventListener("pointermove", onPointerMove);

    setWebglReady(true);
    wake();

    return () => {
      destroyed = true;
      wakeRef.current = null;
      texRef.current = null;
      programRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      hoverTarget.removeEventListener("mouseenter", onMouseEnter);
      hoverTarget.removeEventListener("mouseleave", onMouseLeave);
      fig.removeEventListener("pointermove", onPointerMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
      setWebglReady(false);
    };
  }, [reducedMotion]);

  return (
    <figure
      ref={figRef}
      role="img"
      aria-label={alt}
      className={`liquid-figure is-static${webglReady ? " is-webgl" : ""}${
        loaded ? " is-loaded" : ""
      }${imgError ? " is-error" : ""}${className ? ` ${className}` : ""}`}
    >
      <div className="liquid-placeholder">{placeholder || alt}</div>

      <img
        ref={imgRef}
        className="liquid-media"
        src={resolvedSrc}
        alt={alt}
        loading="eager"
        decoding="async"
        onLoad={() => {
          syncImageToTexture(imgRef.current);
        }}
        onError={() => {
          setLoaded(false);
          setImgError(true);
        }}
      />
    </figure>
  );
}
