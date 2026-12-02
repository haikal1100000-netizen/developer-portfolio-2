import { Suspense, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { Code2, Cpu, Sparkles } from "lucide-react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-24 w-24">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
        <div className="absolute inset-3 animate-pulse rounded-full bg-gradient-to-tr from-indigo-500/40 via-purple-500/40 to-cyan-400/40 blur-sm" />
      </div>
    </div>
  ),
});

/**
 * Open 3D hero stage combining Haikal's interactive Spline scene with
 * a vibrant circular aurora backdrop and floating 3D tech artifacts.
 */
export default function Hero3DStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const springConfig = { stiffness: 120, damping: 20 };
  const stageRotateX = useSpring(0, springConfig);
  const stageRotateY = useSpring(0, springConfig);
  const floatNearX = useSpring(0, springConfig);
  const floatNearY = useSpring(0, springConfig);
  const floatFarX = useSpring(0, springConfig);
  const floatFarY = useSpring(0, springConfig);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if ((shouldReduceMotion ?? false) || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    stageRotateX.set(-ny * 6);
    stageRotateY.set(nx * 8);
    floatNearX.set(nx * 18);
    floatNearY.set(ny * 14);
    floatFarX.set(-nx * 14);
    floatFarY.set(-ny * 12);
  }

  function handleMouseLeave() {
    stageRotateX.set(0);
    stageRotateY.set(0);
    floatNearX.set(0);
    floatNearY.set(0);
    floatFarX.set(0);
    floatFarY.set(0);
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-[430px] w-full items-center justify-center sm:h-[500px] xl:h-[560px]"
      style={{ perspective: 1200 }}
    >
      {/* Ambient soft pastel aura behind the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-indigo-500/25 via-fuchsia-400/20 to-cyan-400/25 blur-3xl"
      />

      {/* Circular vibrant blue-indigo swirl backdrop inspired by reference */}
      <motion.div
        aria-hidden="true"
        style={{
          x: shouldReduceMotion ? 0 : floatFarX,
          y: shouldReduceMotion ? 0 : floatFarY,
        }}
        className="pointer-events-none absolute h-[310px] w-[310px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#60a5fa,#4f46e5_55%,#312e81_100%)] opacity-90 shadow-[0_30px_90px_rgba(79,70,229,0.38)] sm:h-[380px] sm:w-[380px] xl:h-[420px] xl:w-[420px]"
      >
        <div className="absolute inset-4 rounded-full border border-white/20" />
        <div className="absolute -inset-5 rounded-full border border-dashed border-primary/25" />
      </motion.div>

      {/* Subtle architectural perspective grid on top-right */}
      <motion.div
        aria-hidden="true"
        style={{
          x: shouldReduceMotion ? 0 : floatFarX,
          y: shouldReduceMotion ? 0 : floatFarY,
        }}
        className="pointer-events-none absolute right-2 top-6 hidden h-28 w-28 rounded-2xl border border-primary/20 bg-[linear-gradient(to_right,hsl(var(--primary)/0.14)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.14)_1px,transparent_1px)] bg-[size:14px_14px] backdrop-blur-[2px] sm:block"
      />

      {/* Interactive Spline 3D Canvas */}
      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : stageRotateX,
          rotateY: shouldReduceMotion ? 0 : stageRotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 h-[360px] w-full max-w-[540px] overflow-hidden rounded-[2rem] border border-white/25 bg-background/20 shadow-[0_24px_70px_rgba(15,23,42,0.18)] backdrop-blur-md sm:h-[430px] xl:h-[470px]"
      >
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
              Loading 3D Scene...
            </div>
          }
        >
          <Spline scene="/assets/scene.splinecode" />
        </Suspense>

        {/* Subtle interactive badge */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/25 bg-background/70 px-3 py-1 text-[11px] font-medium text-foreground/80 shadow-sm backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-primary" />
          Interactive 3D Scene — drag to orbit
        </div>
      </motion.div>

      {/* Floating 3D Glossy Orb (Top-Right) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: shouldReduceMotion ? 0 : floatNearX,
          y: shouldReduceMotion ? 0 : floatNearY,
        }}
        animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-3 top-6 z-20 hidden h-14 w-14 rounded-full bg-[radial-gradient(circle_at_30%_28%,#fbcfe8,#ec4899_55%,#831843_100%)] shadow-[0_18px_35px_rgba(236,72,153,0.35)] sm:block"
      />

      {/* Floating 3D Engineering Pill (Top-Left) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: shouldReduceMotion ? 0 : floatNearX,
          y: shouldReduceMotion ? 0 : floatNearY,
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -8, 0], rotate: [-2, 1, -2] }
        }
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-2 top-8 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/40 bg-card/85 px-3.5 py-2.5 shadow-[0_18px_40px_rgba(37,99,235,0.2)] backdrop-blur-md sm:flex"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
          <Code2 className="h-4 w-4" />
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
          <Cpu className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[11px] font-semibold text-foreground">
            Computer Eng.
          </p>
          <p className="text-[10px] text-muted-foreground">Software &amp; Systems</p>
        </div>
      </motion.div>

      {/* Floating 3D Cyan Accent Sphere (Bottom-Left) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: shouldReduceMotion ? 0 : floatFarX,
          y: shouldReduceMotion ? 0 : floatFarY,
        }}
        animate={shouldReduceMotion ? undefined : { y: [0, 9, 0] }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.6,
        }}
        className="pointer-events-none absolute bottom-10 left-4 z-20 hidden h-10 w-10 rounded-full bg-[radial-gradient(circle_at_30%_28%,#bae6fd,#0ea5e9_58%,#1e3a8a_100%)] shadow-[0_14px_28px_rgba(14,165,233,0.35)] sm:block"
      />
    </div>
  );
}
