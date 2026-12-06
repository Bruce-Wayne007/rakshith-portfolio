"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_mouseActive;
uniform float u_time;
uniform float u_dpr;

void main() {
  // Top-left origin pixel coordinates for intuitive spacing & pointer alignment
  vec2 uv = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);

  float spacing = 24.0 * u_dpr;
  vec2 cell = floor(uv / spacing);
  vec2 center = (cell + 0.5) * spacing;
  float distToCenter = length(uv - center);

  // Subtle organic ambient wave across the grid
  float wave = 0.5 + 0.5 * sin(cell.x * 0.28 + u_time * 0.9) * cos(cell.y * 0.24 - u_time * 0.7);

  // Damped cursor spotlight
  vec2 mousePx = u_mouse * u_dpr;
  float cursorDist = length(center - mousePx);
  float spotlightRadius = 230.0 * u_dpr;
  float spotlight = smoothstep(spotlightRadius, 0.0, cursorDist) * u_mouseActive;
  float innerHotspot = smoothstep(105.0 * u_dpr, 0.0, cursorDist) * u_mouseActive;

  // Dot radius expands smoothly under the cursor
  float baseRadius = (1.05 + 0.45 * wave) * u_dpr;
  float activeRadius = (3.45 * spotlight) * u_dpr;
  float radius = baseRadius + activeRadius;

  float edge = 1.0 * u_dpr;
  float dotMask = 1.0 - smoothstep(radius - edge, radius + edge, distToCenter);

  // Base #0D0D0D background
  vec3 bg = vec3(0.051, 0.051, 0.051);
  vec3 idleDot = vec3(0.18, 0.18, 0.20);
  vec3 warmWhite = vec3(0.92, 0.92, 0.94);
  vec3 racingRed = vec3(0.882, 0.024, 0.0); // #E10600

  vec3 dotColor = mix(idleDot, warmWhite, spotlight * 0.65);
  dotColor = mix(dotColor, racingRed, innerHotspot * 0.85);

  float alpha = (0.34 + 0.16 * wave) + 0.55 * spotlight;
  vec3 color = mix(bg, dotColor, clamp(dotMask * alpha, 0.0, 1.0));

  gl_FragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    const init = () => {
      if (cancelled) return;
      const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });

      if (!gl) return;

      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vs || !fs) return;

      const program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return;
      }

      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

      const positionLoc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(positionLoc);
      gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

      const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
      const mouseLoc = gl.getUniformLocation(program, "u_mouse");
      const mouseActiveLoc = gl.getUniformLocation(program, "u_mouseActive");
      const timeLoc = gl.getUniformLocation(program, "u_time");
      const dprLoc = gl.getUniformLocation(program, "u_dpr");

      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let reduceMotion = mediaQuery.matches;

      let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      let width = window.innerWidth;
      let height = window.innerHeight;

      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      resize();

      let targetX = width * 0.5;
      let targetY = height * 0.35;
      let currentX = targetX;
      let currentY = targetY;
      let targetActive = 0;
      let currentActive = 0;
      let rafId = 0;
      let startTime = performance.now();

      const drawFrame = (now: number) => {
        const elapsed = reduceMotion ? 0 : (now - startTime) * 0.001;

        const ease = reduceMotion ? 1 : 0.12;
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        currentActive += (targetActive - currentActive) * 0.08;

        gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
        gl.uniform2f(mouseLoc, currentX, currentY);
        gl.uniform1f(mouseActiveLoc, reduceMotion ? 0 : currentActive);
        gl.uniform1f(timeLoc, elapsed);
        gl.uniform1f(dprLoc, dpr);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      };

      const tick = (now: number) => {
        drawFrame(now);
        if (!reduceMotion && document.visibilityState === "visible") {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };

      const startLoop = () => {
        if (!rafId && !reduceMotion && document.visibilityState === "visible") {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const onPointerMove = (event: PointerEvent) => {
        targetX = event.clientX;
        targetY = event.clientY;
        targetActive = 1;
      };

      const onPointerLeave = () => {
        targetActive = 0;
      };

      const onVisibilityChange = () => {
        if (document.visibilityState === "visible") {
          startTime = performance.now();
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const onMotionChange = (event: MediaQueryListEvent) => {
        reduceMotion = event.matches;
        if (reduceMotion) {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
          drawFrame(performance.now());
        } else {
          startLoop();
        }
      };

      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibilityChange);
      mediaQuery.addEventListener("change", onMotionChange);

      drawFrame(performance.now());
      startLoop();

      cleanupFn = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("mouseleave", onPointerLeave);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        mediaQuery.removeEventListener("change", onMotionChange);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    };

    const idleId =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(init, { timeout: 300 })
        : window.setTimeout(init, 60);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      cleanupFn?.();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0D0D0D]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
