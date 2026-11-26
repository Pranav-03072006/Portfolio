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
    let camY = 0.45;
    let camZ = -10.0;
    let pitch = 0.045;
    let yaw = 0;
    let pointerX = 0;
    let pointerY = 0;

    // 3D Wave Lattice (66 x 40 = 2,640 dense structured 3D points — ordered far to near)
    const COLS = 66;
    const ROWS = 40;
    const WAVE_COUNT = COLS * ROWS;
    const baseX = new Float32Array(WAVE_COUNT);
    const baseZ = new Float32Array(WAVE_COUNT);

    let idx = 0;
    for (let r = 0; r < ROWS; r++) {
      // Ordered from far (+Z) to near (-Z), centered across the viewport
      const z = 14.0 - (r / (ROWS - 1)) * 21.5;
      for (let c = 0; c < COLS; c++) {
        const x = ((c / (COLS - 1)) - 0.5) * 42.0;
        baseX[idx] = x;
        baseZ[idx] = z;
        idx++;
      }
    }

    // Ambient 3D floating espresso & crema motes (140 motes centered in view)
    const DUST_COUNT = 140;
    const dustX = new Float32Array(DUST_COUNT);
    const dustY = new Float32Array(DUST_COUNT);
    const dustZ = new Float32Array(DUST_COUNT);
    const dustPhase = new Float32Array(DUST_COUNT);
    const dustRadius = new Float32Array(DUST_COUNT);

    for (let i = 0; i < DUST_COUNT; i++) {
      dustX[i] = (Math.random() - 0.5) * 26;
      dustY[i] = (Math.random() - 0.5) * 11;
      dustZ[i] = (Math.random() - 0.5) * 18 + 2.0;
      dustPhase[i] = Math.random() * Math.PI * 2;
      dustRadius[i] = 1.6 + Math.random() * 2.6;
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

    // Batched draw buckets — balanced espresso & roast palette for clear contrast without overpowering text
    const BUCKETS = [
      { style: "rgba(48, 28, 16, 0.22)", paths: [] as number[] },   // Far deep espresso
      { style: "rgba(74, 43, 24, 0.28)", paths: [] as number[] },   // Mid-far dark roast
      { style: "rgba(104, 62, 34, 0.35)", paths: [] as number[] },  // Mid rich mocha
      { style: "rgba(136, 82, 45, 0.42)", paths: [] as number[] },  // Near warm roasted crema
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
      ctx.lineWidth = 1.15;
      ctx.stroke();
    };

    const render = (now: number) => {
      animationFrameId = requestAnimationFrame(render);
      if (document.hidden) return;

      const t = (now - startTime) * 0.001;

      // Smoothly interpolate 3D camera zoom + idle breathing + subtle cursor sway
      const breathZ = Math.sin(t * 0.45) * 0.28;
      const breathY = Math.cos(t * 0.35) * 0.14;

      const targetZ = -10.0 + scrollTarget * 7.2 + breathZ;
      const targetY = 0.45 - scrollTarget * 0.35 + breathY - pointerY * 0.25;
      const targetX = Math.sin(scrollTarget * Math.PI) * 0.55 + pointerX * 0.42;
      const targetPitch = 0.045 - scrollTarget * 0.02 + pointerY * 0.025;
      const targetYaw = pointerX * 0.038;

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

      // 1. Centered 3D Architectural Rings
      drawRing3D(
        7.6,
        1.08 + Math.sin(t * 0.18) * 0.08,
        0.24,
        t * 0.07,
        0.45,
        2.4,
        cosPitch,
        sinPitch,
        cosYaw,
        sinYaw,
        "rgba(72, 42, 24, 0.19)"
      );
      drawRing3D(
        5.2,
        0.92,
        -0.32 + Math.cos(t * 0.16) * 0.09,
        -t * 0.09,
        0.35,
        1.8,
        cosPitch,
        sinPitch,
        cosYaw,
        sinYaw,
        "rgba(102, 59, 32, 0.16)"
      );
      drawRing3D(
        3.4,
        1.22 + Math.cos(t * 0.22) * 0.06,
        0.42,
        t * 0.11,
        0.4,
        1.2,
        cosPitch,
        sinPitch,
        cosYaw,
        sinYaw,
        "rgba(128, 76, 41, 0.14)"
      );

      // 2. Clear bucket arrays
      for (let b = 0; b < BUCKETS.length; b++) {
        BUCKETS[b].paths.length = 0;
      }

      // 3. Project Dense, Centered 3D Harmonic Coffee-Crema Wave + Subtle Contours
      const tA = t * 0.78;
      const tB = t * 0.62;
      const tC = t * 0.45;

      ctx.beginPath();
      for (let r = 0; r < ROWS; r++) {
        const drawContour = r % 4 === 0;
        let contourStarted = false;

        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          const gx = baseX[i];
          const gz = baseZ[i];

          const wy =
            Math.sin(gx * 0.28 + tA) * 1.25 +
            Math.cos(gz * 0.32 + tB) * 1.0 +
            Math.sin((gx - gz) * 0.16 - tC) * 0.65 -
            0.1 -
            camY;

          const wx = gx - camX;
          const wz = gz - camZ;

          const rx = wx * cosYaw - wz * sinYaw;
          const rz1 = wx * sinYaw + wz * cosYaw;
          const ry = wy * cosPitch - rz1 * sinPitch;
          const rz = wy * sinPitch + rz1 * cosPitch;

          if (rz <= 1.2 || rz > 28) {
            contourStarted = false;
            continue;
          }

          const scale = fov / rz;
          const sx = halfW + rx * scale;
          const sy = halfH - ry * scale;

          if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) {
            contourStarted = false;
            continue;
          }

          if (drawContour) {
            if (!contourStarted) {
              ctx.moveTo(sx, sy);
              contourStarted = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          }

          const radius = Math.max(1.0, Math.min(2.7, 17.5 / rz));
          const bucketIdx =
            rz > 16 ? 0 : rz > 11 ? 1 : rz > 7 ? 2 : 3;

          BUCKETS[bucketIdx].paths.push(sx, sy, radius);
        }
      }
      ctx.strokeStyle = "rgba(68, 39, 22, 0.10)";
      ctx.lineWidth = 0.75;
      ctx.stroke();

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

      // 4. Ambient Floating 3D Espresso & Crema Dust
      ctx.beginPath();
      for (let i = 0; i < DUST_COUNT; i++) {
        const ph = dustPhase[i];
        const wx = dustX[i] + Math.cos(t * 0.32 + ph) * 0.65 - camX;
        const wy = dustY[i] + Math.sin(t * 0.42 + ph) * 0.8 - camY;
        const wz = dustZ[i] + Math.sin(t * 0.25 + ph * 0.8) * 0.5 - camZ;

        const rx = wx * cosYaw - wz * sinYaw;
        const rz1 = wx * sinYaw + wz * cosYaw;
        const ry = wy * cosPitch - rz1 * sinPitch;
        const rz = wy * sinPitch + rz1 * cosPitch;

        if (rz <= 1.4 || rz > 24) continue;

        const scale = fov / rz;
        const sx = halfW + rx * scale;
        const sy = halfH - ry * scale;
        if (sx < -12 || sx > width + 12 || sy < -12 || sy > height + 12) continue;

        const r = Math.max(1.0, Math.min(2.6, (dustRadius[i] * 7.5) / rz));
        ctx.moveTo(sx + r, sy);
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
      }
      ctx.fillStyle = "rgba(82, 47, 26, 0.24)";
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
      {/* Soft center reading halo + gentle warm edge framing so foreground typography stays crisp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 46% 36% at 50% 48%, rgba(245, 239, 230, 0.46) 0%, rgba(245, 239, 230, 0.18) 58%, rgba(245, 239, 230, 0) 100%), radial-gradient(circle at 50% 50%, rgba(245, 239, 230, 0) 68%, rgba(238, 228, 214, 0.24) 100%)",
        }}
      />
    </div>
  );
}
