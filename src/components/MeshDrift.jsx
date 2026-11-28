import { useEffect, useRef } from "react";
import fragmentSource from "../shaders/mesh-drift.frag?raw";
import "./MeshDrift.css";

const vertexSource = `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export default function MeshDrift() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });

    if (!gl) return;

    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(message);
      }

      return shader;
    }

    let vertex;
    let fragment;
    let program;

    try {
      vertex = compile(gl.VERTEX_SHADER, vertexSource);
      fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);

      program = gl.createProgram();
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program));
      }
    } catch (error) {
      console.error("Mesh Drift:", error);
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      if (program) gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const position = gl.getAttribLocation(program, "a_position");

    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) =>
      gl.getUniformLocation(program, name);

    const scene = uniform("u_scene");

    gl.uniform3fv(
      uniform("u_colors[0]"),
      new Float32Array([
        0.031, 0.031, 0.031,
        0.314, 0.314, 0.314,
        0.161, 0.161, 0.161,
        0.086, 0.086, 0.086,
        0, 0, 0,
        0, 0, 0,
        0, 0, 0,
        0, 0, 0,
      ])
    );

    gl.uniform4f(uniform("u_shape"), 1.16, 0.34, 0.50, 0);
    gl.uniform4f(uniform("u_surface"), 2.40, 1.16, 0, 1);
    gl.uniform4f(uniform("u_finish"), 0, 0, 0, 0.09);
    gl.uniform4f(uniform("u_transform"), 1453, 0, 0, 0);
    gl.uniform4f(uniform("u_space"), 0, 0, 0, 0);
    gl.uniform4f(uniform("u_cursor"), 0, 2, 0.65, 0.46);

    let frame = 0;
    let elapsed = 0;
    let previousTime = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.max(
        1, Math.round(canvas.clientWidth * dpr)
      );

      canvas.height = Math.max(
        1, Math.round(canvas.clientHeight * dpr)
      );

      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function draw() {
      gl.uniform4f(
        scene,
        canvas.width,
        canvas.height,
        elapsed * 0.73,
        4
      );

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function animate(now) {
      frame = 0;

      if (document.hidden || reducedMotion.matches) return;

      if (previousTime) {
        elapsed += (now - previousTime) / 1000;
      }

      previousTime = now;
      draw();

      frame = requestAnimationFrame(animate);
    }

    function syncAnimation() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;

      if (!document.hidden && !reducedMotion.matches) {
        frame = requestAnimationFrame(animate);
      } else if (!document.hidden) {
        draw();
      }
    }

    function handleResize() {
      resize();
      draw();
    }

    handleResize();
    syncAnimation();

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", syncAnimation);
    reducedMotion.addEventListener("change", syncAnimation);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", syncAnimation);
      reducedMotion.removeEventListener("change", syncAnimation);

      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return (
    <div className="mesh-drift-background" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
