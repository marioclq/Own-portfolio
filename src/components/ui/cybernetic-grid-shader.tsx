import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-viewport interactive WebGL grid background.
 * Renders behind page content (zIndex -10, pointer-events none).
 * Palette aligned to theme tokens: champagne-gold grid, emerald energy pulses.
 */
const CyberneticGridShader = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1) Renderer, Scene, Camera, Clock
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const clock = new THREE.Clock();

    // 2) GLSL Shaders
    const vertexShader = /* glsl */ `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = /* glsl */ `
      precision highp float;
      uniform vec2 iResolution;
      uniform float iTime;
      uniform vec2 iMouse;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }

      void main() {
        vec2 uv    = (gl_FragCoord.xy - 0.5 * iResolution.xy) / iResolution.y;
        vec2 mouse = (iMouse - 0.5 * iResolution.xy) / iResolution.y;

        float t         = iTime * 0.2;
        float mouseDist = length(uv - mouse);

        // warp effect around mouse
        float warp = sin(mouseDist * 20.0 - t * 4.0) * 0.1;
        warp *= smoothstep(0.4, 0.0, mouseDist);
        uv += warp;

        // grid lines
        vec2 gridUv = abs(fract(uv * 10.0) - 0.5);
        float line  = pow(1.0 - min(gridUv.x, gridUv.y), 50.0);

        // base grid color pulsing — champagne gold (theme accent #E3C16F)
        vec3 gridColor = vec3(0.89, 0.76, 0.44);
        vec3 color     = gridColor * line * (0.5 + sin(t * 2.0) * 0.2);

        // energetic pulses along grid — deep emerald (theme accent2 #1B8A66)
        float energy = sin(uv.x * 20.0 + t * 5.0) * sin(uv.y * 20.0 + t * 3.0);
        energy = smoothstep(0.8, 1.0, energy);
        color += vec3(0.11, 0.54, 0.40) * energy * line;

        // glow around mouse — warm champagne
        float glow = smoothstep(0.1, 0.0, mouseDist);
        color += vec3(1.0, 0.95, 0.82) * glow * 0.5;

        // subtle noise
        color += random(uv + t * 0.1) * 0.05;

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    // 3) Uniforms, Material, Mesh
    const uniforms = {
      iTime: { value: 0 },
      iResolution: { value: new THREE.Vector2() },
      iMouse: { value: new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2) },
    };

    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4) Resize handler
    const onResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      uniforms.iResolution.value.set(width, height);
    };
    window.addEventListener("resize", onResize);
    onResize();

    // 5) Mouse handler
    const onMouseMove = (e: MouseEvent) => {
      uniforms.iMouse.value.set(e.clientX, container.clientHeight - e.clientY);
    };
    window.addEventListener("mousemove", onMouseMove);

    // 6) Animation loop with perf gating.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderFrame = () => {
      uniforms.iTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };

    let running = false;
    const startLoop = () => {
      if (running || reduce) return;
      running = true;
      clock.start();
      renderer.setAnimationLoop(renderFrame);
    };
    const stopLoop = () => {
      if (!running) return;
      running = false;
      clock.stop();
      renderer.setAnimationLoop(null);
    };

    // Pause while heavy sections (their own animated backgrounds) cover the
    // viewport, and while the tab is hidden — no point burning GPU on a grid
    // nobody can see.
    const heavy = ["skills", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const covered = new Set<Element>();

    let io: IntersectionObserver | undefined;
    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (covered.size === 0) startLoop();
    };

    if (reduce) {
      renderer.render(scene, camera);
    } else {
      startLoop();
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && e.intersectionRatio >= 0.5) covered.add(e.target);
            else covered.delete(e.target);
          });
          if (covered.size > 0 || document.hidden) stopLoop();
          else startLoop();
        },
        { threshold: [0, 0.5, 1] }
      );
      heavy.forEach((el) => io!.observe(el));
      document.addEventListener("visibilitychange", onVisibility);
    }

    // 7) Cleanup on unmount
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
      renderer.setAnimationLoop(null);

      const canvas = renderer.domElement;
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);

      material.dispose();
      geometry.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="shader-container"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -10,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
};

export default CyberneticGridShader;
