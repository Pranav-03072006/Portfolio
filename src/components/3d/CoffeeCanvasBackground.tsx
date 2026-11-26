"use client";

import { useEffect, useRef } from "react";

export default function CoffeeCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let halfW = 0;
    let halfH = 0;
    let fov = 520;

    // Smooth camera & pointer state (zero React re-renders)
    let scrollTarget = 0;
    let camX = 0;
    let camY = 2.0;
    let camZ = -11.5;
    let pitch = 0.22;
    let yaw = 0;
    let pointerX = 0;
    let pointerY = 0;

    // 3D Wave Lattice (30 x 18 = 540 structured 3D points — ordered far to near)
    const COLS = 30;
    const ROWS = 18;
    const WAVE_COUNT = COLS * ROWS;
    const baseX = new Float32Array(WAVE_COUNT);
    const baseZ = new Float32Array(WAVE_COUNT);

    let idx = 0;
    for (let r = 0; r < ROWS; r++) {
      // Ordered from far (+Z) to near (-Z)
      const z = 13.5 - (r / (ROWS - 1)) * 23.5;
      for (let c = 0; c < COLS; c++) {
        const x = ((c / (COLS - 1)) - 0.5) * 30.0;
        baseX[idx] = x;
        baseZ[idx] = z;
        idx++;
      }
    }

    // Ambient 3D floating crema motes (42 motes)
    const DUST_COUNT = 42;
    const dustX = new Float32Array(DUST_COUNT);
    const dustY = new Float32Array(DUST_COUNT);
    const dustZ = new Float32Array(DUST_COUNT);
    const dustPhase = new Float32Array(DUST_COUNT);
    const dustRadius = new Float32Array(DUST_COUNT);

    for (let i = 0; i < DUST_COUNT; i++) {
      dustX[i] = (Math.random() - 0.5) * 22;
      dustY[i] = (Math.random() - 0.5) * 11;
      dustZ[i] = (Math.random() - 0.5) * 18;
      dustPhase[i] = Math.random() * Math.PI * 2;
      dustRadius[i] = 1.4 + Math.random() * 2.2;
    }

    // Pre-computed unit circle table for ultra-fast 3D projected architectural rings
    const RING_SEGMENTS = 72;
    const unitCos = new Float32Array(RING_SEGMENTS + 1);
    const unitSin = new Float32Array(RING_SEGMENTS + 1);
    for (let i = 0; i <= RING_SEGMENTS; i++) {
      const a = (i / RING_SEGMENTS) * Math.PI * 2;
      unitCos[i] = Math.cos(a);
      unitSin[i] = Math.sin(a);
    }

    // Batched draw buckets to minimize Canvas 2D state switches (5 draw calls/frame total!)
    const BUCKETS = [
      { style: "rgba(38, 23, 14, 0.22)", paths: [] as number[] },   // Far deep espresso
      { style: "rgba(92, 56, 33, 0.30)", paths: [] as number[] },   // Mid-far roast
      { style: "rgba(132, 82, 48, 0.38)", paths: [] as number[] },  // Mid cognac
      { style: "rgba(176, 116, 70, 0.46)", paths: [] as number[] }, // Near warm crema
    ];

    const updateSize = () => {
      // Cap DPR at 1.25 so HiDPI laptop GPUs stay effortless & cool
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      halfW = width * 0.5;
      halfH = height * 0.5;
      fov = Math.min(width, height) * 0.68;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleScroll = () => {
      scrollTarget = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(1, window.innerHeight * 3.4))
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointerX = (e.clientX / Math.max(1, width)) * 2 - 1;
      pointerY = (e.clientY / Math.max(1, height)) * 2 - 1;
    };

    updateSize();
    handleScroll();

    window.addEventListener("resize", updateSize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const startTime = performance.now();

    const drawRing3D = (
      radius: number,
      tiltX: number,
      tiltY: number,
      spinZ: number,
      offsetY: number,
      offsetZ: number,
      cosPitch: number,
      sinPitch: number,
      cosYaw: number,
      sinYaw: number,
      strokeStyle: string
    ) => {
      const cX = Math.cos(tiltX);
      const sX = Math.sin(tiltX);
      const cY = Math.cos(tiltY);
      const sY = Math.sin(tiltY);
      const cZ = Math.cos(spinZ);
      const sZ = Math.sin(spinZ);

      ctx.beginPath();
      let penDown = false;

      for (let i = 0; i <= RING_SEGMENTS; i++) {
        const lx = unitCos[i] * radius;
        const ly = unitSin[i] * radius;

        // Spin Z
        const x1 = lx * cZ - ly * sZ;
        const y1 = lx * sZ + ly * cZ;

        // Tilt X
        const y2 = y1 * cX;
        const z2 = y1 * sX;

        // Tilt Y + world offset
        const wx = x1 * cY + z2 * sY - camX;
        const wy = y2 + offsetY - camY;
        const wz = -x1 * sY + z2 * cY + offsetZ - camZ;

        // Camera yaw & pitch
        const rx = wx * cosYaw - wz * sinYaw;
        const rz1 = wx * sinYaw + wz * cosYaw;
        const ry = wy * cosPitch - rz1 * sinPitch;
        const rz = wy * sinPitch + rz1 * cosPitch;

        if (rz <= 0.8) {
          penDown = false;
          continue;
        }

        const scale = fov / rz;
        const sx = halfW + rx * scale;
        const sy = halfH - ry * scale;

        if (!penDown) {
          ctx.moveTo(sx, sy);
          penDown = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      }

      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    };

    const render = (now: number) => {
      animationFrameId = requestAnimationFrame(render);
      if (document.hidden) return;

      const t = (now - startTime) * 0.001;

      // Smoothly interpolate 3D camera zoom + idle breathing + subtle cursor sway
      const breathZ = Math.sin(t * 0.45) * 0.25;
      const breathY = Math.cos(t * 0.35) * 0.1;

      const targetZ = -11.5 + scrollTarget * 7.6 + breathZ;
      const targetY = 2.15 - scrollTarget * 1.45 + breathY - pointerY * 0.22;
      const targetX = Math.sin(scrollTarget * Math.PI) * 0.65 + pointerX * 0.38;
      const targetPitch = 0.22 - scrollTarget * 0.12 + pointerY * 0.025;
      const targetYaw = pointerX * 0.035;

      camZ += (targetZ - camZ) * 0.055;
      camY += (targetY - camY) * 0.055;
      camX += (targetX - camX) * 0.055;
      pitch += (targetPitch - pitch) * 0.055;
      yaw += (targetYaw - yaw) * 0.055;

      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle 3D Architectural Rings in deep space
      drawRing3D(
        8.6,
        1.08 + Math.sin(t * 0.18) * 0.06,
        0.22,
        t * 0.06,
        0.7,
        4.5,
        cosPitch,
        sinPitch,
        cosYaw,
        sinYaw,
        "rgba(158, 107, 67, 0.15)"
      );
      drawRing3D(
        5.6,
        0.92,
        -0.28 + Math.cos(t * 0.16) * 0.07,
        -t * 0.08,
        0.1,
        3.2,
        cosPitch,
        sinPitch,
        cosYaw,
        sinYaw,
        "rgba(124, 77, 43, 0.13)"
      );

      // 2. Clear bucket arrays
      for (let b = 0; b < BUCKETS.length; b++) {
        BUCKETS[b].paths.length = 0;
      }

      // 3. Project 3D Harmonic Coffee-Crema Wave
      const tA = t * 0.78;
      const tB = t * 0.62;
      const tC = t * 0.45;

      for (let i = 0; i < WAVE_COUNT; i++) {
        const gx = baseX[i];
        const gz = baseZ[i];

        const wy =
          Math.sin(gx * 0.24 + tA) * 1.15 +
          Math.cos(gz * 0.29 + tB) * 0.92 +
          Math.sin((gx - gz) * 0.14 - tC) * 0.55 -
          2.35 -
          camY;

        const wx = gx - camX;
        const wz = gz - camZ;

        const rx = wx * cosYaw - wz * sinYaw;
        const rz1 = wx * sinYaw + wz * cosYaw;
        const ry = wy * cosPitch - rz1 * sinPitch;
        const rz = wy * sinPitch + rz1 * cosPitch;

        if (rz <= 1.2 || rz > 28) continue;

        const scale = fov / rz;
        const sx = halfW + rx * scale;
        const sy = halfH - ry * scale;

        if (sx < -12 || sx > width + 12 || sy < -12 || sy > height + 12) continue;

        const r = Math.max(0.95, Math.min(3.3, 18.5 / rz));
        const bucketIdx =
          rz > 17 ? 0 : rz > 12 ? 1 : rz > 7.5 ? 2 : 3;

        BUCKETS[bucketIdx].paths.push(sx, sy, r);
      }

      // Batch render each bucket in a single GPU path call
      for (let b = 0; b < BUCKETS.length; b++) {
        const pts = BUCKETS[b].paths;
        if (!pts.length) continue;
        ctx.beginPath();
        for (let j = 0; j < pts.length; j += 3) {
          const sx = pts[j];
          const sy = pts[j + 1];
          const r = pts[j + 2];
          ctx.moveTo(sx + r, sy);
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
        }
        ctx.fillStyle = BUCKETS[b].style;
        ctx.fill();
      }

      // 4. Ambient Floating 3D Crema Dust
      ctx.beginPath();
      for (let i = 0; i < DUST_COUNT; i++) {
        const ph = dustPhase[i];
        const wx = dustX[i] + Math.cos(t * 0.32 + ph) * 0.55 - camX;
        const wy = dustY[i] + Math.sin(t * 0.42 + ph) * 0.7 - camY;
        const wz = dustZ[i] + Math.sin(t * 0.25 + ph * 0.8) * 0.45 - camZ;

        const rx = wx * cosYaw - wz * sinYaw;
        const rz1 = wx * sinYaw + wz * cosYaw;
        const ry = wy * cosPitch - rz1 * sinPitch;
        const rz = wy * sinPitch + rz1 * cosPitch;

        if (rz <= 1.4 || rz > 24) continue;

        const scale = fov / rz;
        const sx = halfW + rx * scale;
        const sy = halfH - ry * scale;
        if (sx < -10 || sx > width + 10 || sy < -10 || sy > height + 10) continue;

        const r = Math.max(1.0, Math.min(3.6, (dustRadius[i] * 9) / rz));
        ctx.moveTo(sx + r, sy);
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
      }
      ctx.fillStyle = "rgba(165, 108, 65, 0.26)";
      ctx.fill();
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="block h-full w-full pointer-events-none"
      />
      {/* Subtle warm radial vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(245, 239, 230, 0.05) 0%, rgba(245, 239, 230, 0.52) 80%, rgba(238, 228, 214, 0.82) 100%)",
        }}
      />
    </div>
  );
}
