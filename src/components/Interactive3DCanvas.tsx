import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export type StudioPreset = "spheres" | "torus" | "crystal";

type Interactive3DCanvasProps = {
  mode: "studio" | "collab" | "orbs";
  preset?: StudioPreset;
  className?: string;
};

/**
 * Lightweight, responsive Three.js WebGL scene with pointer parallax,
 * offscreen rendering pause, and graceful fallback when WebGL is unavailable.
 */
export default function Interactive3DCanvas({
  mode,
  preset = "spheres",
  className,
}: Interactive3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const presetRef = useRef<StudioPreset>(preset);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.15, mode === "collab" ? 7.2 : 6.4);

    const domElement = renderer.domElement;
    domElement.style.width = "100%";
    domElement.style.height = "100%";
    domElement.style.display = "block";
    container.appendChild(domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0e7ff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0xa855f7, 7.5, 18);
    violetLight.position.set(-2.6, 1.8, 3.2);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 6.5, 18);
    cyanLight.position.set(2.8, -1.2, 3.4);
    scene.add(cyanLight);

    const pinkLight = new THREE.PointLight(0xf472b6, 5.5, 16);
    pinkLight.position.set(0, 2.4, 2.8);
    scene.add(pinkLight);

    // Shared materials
    const primaryMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xa855f7,
      roughness: 0.16,
      metalness: 0.25,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.4,
    });

    const cyanMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      roughness: 0.18,
      metalness: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      iridescence: 0.65,
    });

    const roseMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xec4899,
      roughness: 0.2,
      metalness: 0.2,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });

    const glassRingMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x818cf8,
      roughness: 0.12,
      metalness: 0.55,
      clearcoat: 1,
      emissive: 0x312e81,
      emissiveIntensity: 0.35,
    });

    const disposables: Array<{ dispose: () => void }> = [
      primaryMaterial,
      cyanMaterial,
      roseMaterial,
      glassRingMaterial,
    ];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Preset groups for "studio" mode
    const spheresGroup = new THREE.Group();
    const torusGroup = new THREE.Group();
    const crystalGroup = new THREE.Group();

    const animatedMeshes: Array<{
      mesh: THREE.Object3D;
      baseY: number;
      speed: number;
      phase: number;
      rotSpeedX?: number;
      rotSpeedY?: number;
    }> = [];

    if (mode === "studio") {
      // Subtle 3D grid floor inside studio viewport
      const grid = new THREE.GridHelper(12, 16, 0x8b5cf6, 0x3b2f63);
      grid.position.y = -1.65;
      grid.material.transparent = true;
      grid.material.opacity = 0.38;
      scene.add(grid);
      disposables.push(grid.geometry, grid.material as THREE.Material);

      // 1. Spheres Trio (inspired by the 3D purple spheres in reference)
      const mainGeo = new THREE.SphereGeometry(0.95, 48, 48);
      const leftGeo = new THREE.SphereGeometry(0.55, 40, 40);
      const rightGeo = new THREE.SphereGeometry(0.42, 36, 36);
      const ringGeo = new THREE.TorusGeometry(1.55, 0.06, 20, 96);
      disposables.push(mainGeo, leftGeo, rightGeo, ringGeo);

      const centerSphere = new THREE.Mesh(mainGeo, primaryMaterial);
      centerSphere.position.set(0, -0.05, 0.2);

      const leftSphere = new THREE.Mesh(leftGeo, roseMaterial);
      leftSphere.position.set(-1.7, -0.42, -0.2);

      const rightSphere = new THREE.Mesh(rightGeo, cyanMaterial);
      rightSphere.position.set(1.65, -0.52, 0.35);

      const haloRing = new THREE.Mesh(ringGeo, glassRingMaterial);
      haloRing.rotation.set(Math.PI / 2.5, 0.25, 0);

      spheresGroup.add(centerSphere, leftSphere, rightSphere, haloRing);
      animatedMeshes.push(
        { mesh: centerSphere, baseY: -0.05, speed: 1.2, phase: 0 },
        { mesh: leftSphere, baseY: -0.42, speed: 1.5, phase: 1.4 },
        { mesh: rightSphere, baseY: -0.52, speed: 1.7, phase: 2.6 },
        {
          mesh: haloRing,
          baseY: 0,
          speed: 0.9,
          phase: 0.5,
          rotSpeedY: 0.45,
        },
      );

      // 2. Torus Knot Sculpt
      const knotGeo = new THREE.TorusKnotGeometry(0.85, 0.26, 140, 24);
      const satGeo = new THREE.SphereGeometry(0.24, 24, 24);
      disposables.push(knotGeo, satGeo);

      const knotMesh = new THREE.Mesh(knotGeo, cyanMaterial);
      const satA = new THREE.Mesh(satGeo, roseMaterial);
      satA.position.set(-1.85, 0.7, 0.2);
      const satB = new THREE.Mesh(satGeo, primaryMaterial);
      satB.position.set(1.85, -0.65, -0.2);

      torusGroup.add(knotMesh, satA, satB);
      animatedMeshes.push(
        {
          mesh: knotMesh,
          baseY: 0.05,
          speed: 1.1,
          phase: 0,
          rotSpeedX: 0.35,
          rotSpeedY: 0.5,
        },
        { mesh: satA, baseY: 0.7, speed: 1.6, phase: 0.8 },
        { mesh: satB, baseY: -0.65, speed: 1.4, phase: 2.1 },
      );

      // 3. Crystal Polyhedron + Wireframe Cage
      const icoGeo = new THREE.IcosahedronGeometry(1.02, 0);
      const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      disposables.push(icoGeo, wireGeo, wireMat);

      const coreCrystal = new THREE.Mesh(icoGeo, primaryMaterial);
      const cage = new THREE.Mesh(wireGeo, wireMat);
      crystalGroup.add(coreCrystal, cage);
      animatedMeshes.push(
        {
          mesh: coreCrystal,
          baseY: 0.05,
          speed: 1.25,
          phase: 0,
          rotSpeedX: 0.4,
          rotSpeedY: 0.65,
        },
        {
          mesh: cage,
          baseY: 0.05,
          speed: 1.25,
          phase: 0.3,
          rotSpeedX: -0.2,
          rotSpeedY: -0.35,
        },
      );

      rootGroup.add(spheresGroup, torusGroup, crystalGroup);
    } else if (mode === "collab") {
      // Symmetrical 3D rings & floating capsules converging toward center CTA
      const torusGeo = new THREE.TorusGeometry(0.75, 0.24, 28, 64);
      const capsuleGeo = new THREE.CapsuleGeometry(0.28, 0.85, 12, 24);
      const orbGeo = new THREE.SphereGeometry(0.32, 32, 32);
      disposables.push(torusGeo, capsuleGeo, orbGeo);

      const leftTorus = new THREE.Mesh(torusGeo, primaryMaterial);
      leftTorus.position.set(-2.95, 0.25, 0);
      leftTorus.rotation.set(0.5, 0.7, 0);

      const rightTorus = new THREE.Mesh(torusGeo, cyanMaterial);
      rightTorus.position.set(2.95, -0.15, 0);
      rightTorus.rotation.set(-0.4, -0.7, 0.3);

      const leftCapsule = new THREE.Mesh(capsuleGeo, roseMaterial);
      leftCapsule.position.set(-1.75, -0.45, 0.5);
      leftCapsule.rotation.z = -1.15;

      const rightCapsule = new THREE.Mesh(capsuleGeo, glassRingMaterial);
      rightCapsule.position.set(1.75, 0.45, 0.5);
      rightCapsule.rotation.z = -1.15;

      const topOrb = new THREE.Mesh(orbGeo, roseMaterial);
      topOrb.position.set(-1.1, 1.15, -0.4);
      const bottomOrb = new THREE.Mesh(orbGeo, cyanMaterial);
      bottomOrb.position.set(1.2, -1.05, -0.4);

      rootGroup.add(
        leftTorus,
        rightTorus,
        leftCapsule,
        rightCapsule,
        topOrb,
        bottomOrb,
      );

      animatedMeshes.push(
        {
          mesh: leftTorus,
          baseY: 0.25,
          speed: 1.1,
          phase: 0,
          rotSpeedX: 0.35,
          rotSpeedY: 0.45,
        },
        {
          mesh: rightTorus,
          baseY: -0.15,
          speed: 1.2,
          phase: 1.5,
          rotSpeedX: -0.35,
          rotSpeedY: -0.45,
        },
        {
          mesh: leftCapsule,
          baseY: -0.45,
          speed: 1.4,
          phase: 0.7,
          rotSpeedY: 0.3,
        },
        {
          mesh: rightCapsule,
          baseY: 0.45,
          speed: 1.4,
          phase: 2.1,
          rotSpeedY: -0.3,
        },
        { mesh: topOrb, baseY: 1.15, speed: 1.6, phase: 1.1 },
        { mesh: bottomOrb, baseY: -1.05, speed: 1.5, phase: 2.8 },
      );
    } else {
      // Ambient floating glossy orbs
      const orbGeo = new THREE.SphereGeometry(0.42, 32, 32);
      const ringGeo = new THREE.TorusGeometry(0.55, 0.14, 24, 48);
      disposables.push(orbGeo, ringGeo);

      const orb1 = new THREE.Mesh(orbGeo, primaryMaterial);
      orb1.position.set(-2.2, 1.1, 0);
      const orb2 = new THREE.Mesh(orbGeo, roseMaterial);
      orb2.position.set(2.3, -0.9, 0.3);
      orb2.scale.setScalar(0.8);
      const ring = new THREE.Mesh(ringGeo, cyanMaterial);
      ring.position.set(2.1, 1.25, -0.3);

      rootGroup.add(orb1, orb2, ring);
      animatedMeshes.push(
        { mesh: orb1, baseY: 1.1, speed: 1.1, phase: 0 },
        { mesh: orb2, baseY: -0.9, speed: 1.3, phase: 1.6 },
        {
          mesh: ring,
          baseY: 1.25,
          speed: 1.0,
          phase: 0.8,
          rotSpeedX: 0.4,
          rotSpeedY: 0.5,
        },
      );
    }

    // Resize handling
    function updateSize() {
      if (!container) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Pointer parallax
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    function handlePointerMove(e: PointerEvent) {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointer.y = THREE.MathUtils.clamp(ny, -1, 1);
    }

    function handlePointerLeave() {
      targetPointer.x = 0;
      targetPointer.y = 0;
    }

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    // Pause when offscreen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    function renderFrame() {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();
      const delta = prefersReducedMotion ? 0 : Math.min(clock.getDelta(), 0.05);

      // Update studio preset visibility
      if (mode === "studio") {
        spheresGroup.visible = presetRef.current === "spheres";
        torusGroup.visible = presetRef.current === "torus";
        crystalGroup.visible = presetRef.current === "crystal";
      }

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

      rootGroup.rotation.y = currentPointer.x * 0.35;
      rootGroup.rotation.x = currentPointer.y * 0.22;

      violetLight.position.x = -2.4 + currentPointer.x * 2.2;
      violetLight.position.y = 1.6 - currentPointer.y * 1.5;

      for (const item of animatedMeshes) {
        if (!prefersReducedMotion) {
          item.mesh.position.y =
            item.baseY + Math.sin(elapsed * item.speed + item.phase) * 0.14;
          if (item.rotSpeedX) item.mesh.rotation.x += delta * item.rotSpeedX;
          if (item.rotSpeedY) item.mesh.rotation.y += delta * item.rotSpeedY;
        }
      }

      renderer.render(scene, camera);
    }

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);

      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (domElement.parentNode === container) {
        container.removeChild(domElement);
      }
    };
  }, [mode]);

  if (webglFailed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-cyan-500/20",
          className,
        )}
      >
        <div className="h-28 w-28 animate-pulse rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-400 blur-sm" />
      </div>
    );
  }

  return <div ref={containerRef} className={cn("h-full w-full", className)} />;
}
