import { useEffect, useRef } from "react";

import { createMediaQueryHook } from "@/lib/hooks/utils/create-media-query-hook";

import { fragmentShader, vertexShader } from "./shaders";

const useMotionAllowed = createMediaQueryHook(
  "(prefers-reduced-motion: no-preference)"
);

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  const attach = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  };
  attach(gl.VERTEX_SHADER, vertexShader);
  attach(gl.FRAGMENT_SHADER, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export function Dither({ lowPower }: { lowPower: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const motionAllowed = useMotionAllowed();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !motionAllowed) return;
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    let events: AbortController | undefined;
    let timer: number;
    let program: WebGLProgram | null = null;
    let elapsed = 0;

    const stop = () => {
      events?.abort();
      window.clearInterval(timer);
      canvas.hidden = true;
      if (program) gl.deleteProgram(program);
      program = null;
    };

    const start = () => {
      if (gl.isContextLost() || program) return;
      program = createProgram(gl);
      if (!program) return;
      gl.useProgram(program);
      const time = gl.getUniformLocation(program, "time");
      const resolution = gl.getUniformLocation(program, "resolution");
      const fps = lowPower ? 8 : 12;

      const draw = () => {
        gl.uniform1f(time, elapsed);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        elapsed += 1 / fps;
      };
      const resize = () => {
        const scale = Math.min(
          lowPower ? 0.25 : 0.35,
          768 / Math.max(innerWidth, innerHeight)
        );
        canvas.width = Math.max(1, Math.round(innerWidth * scale));
        canvas.height = Math.max(1, Math.round(innerHeight * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(resolution, canvas.width, canvas.height);
        draw();
      };
      resize();
      if (gl.getError() !== gl.NO_ERROR) {
        stop();
        return;
      }
      canvas.hidden = false;
      events = new AbortController();
      const { signal } = events;
      const visibility = () => {
        window.clearInterval(timer);
        if (!document.hidden) timer = window.setInterval(draw, 1000 / fps);
      };
      window.addEventListener("resize", resize, { signal });
      document.addEventListener("visibilitychange", visibility, { signal });
      visibility();
    };

    const lost = (event: Event) => {
      event.preventDefault();
      stop();
    };
    start();
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", start);
    return () => {
      stop();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", start);
    };
  }, [lowPower, motionAllowed]);

  return (
    <div
      aria-hidden="true"
      className="dither pointer-events-none fixed inset-0 overflow-hidden"
    >
      <canvas className="size-full opacity-25 dark:invert" hidden ref={ref} />
    </div>
  );
}
