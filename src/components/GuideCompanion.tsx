"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type CompanionVariant = "mascot" | "waving" | "laptop" | "precision";

interface GuideCompanionProps {
  variant?: CompanionVariant;
  tip?: string;
  tipLabel?: string;
  height?: number;
  className?: string;
}

export function GuideCompanion({
  variant = "mascot",
  tip,
  tipLabel,
  height = 280,
  className = "",
}: GuideCompanionProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Interactive subtle perspective tilt for the mascot image variant
  useEffect(() => {
    if (variant !== "mascot") return;
    const handleMove = (e: MouseEvent) => {
      const container = mountRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 480));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 480));
      setTilt({ rx: -ny * 7, ry: nx * 10 });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [variant]);

  useEffect(() => {
    if (variant === "mascot") return;
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 280;
    const h = container.clientHeight || height;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / h, 0.1, 100);
    camera.position.set(0, 0.35, 5.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio lighting for crisp white-background aesthetics
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35);
    hemiLight.position.set(0, 6, 2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.85);
    fillLight.position.set(-5, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.7);
    rimLight.position.set(0, 4, -5);
    scene.add(rimLight);

    // Shared high-craft physical materials
    const whiteCeramic = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.24,
      metalness: 0.05,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    });

    const silverTrim = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.28,
      metalness: 0.72,
    });

    const darkTitanium = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.55,
    });

    const visorGlass = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const glowBlue = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
    });

    const glowWhiteCyan = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
    });

    const root = new THREE.Group();
    scene.add(root);

    // Soft studio ground shadow disc
    const shadowGeo = new THREE.CircleGeometry(1.15, 48);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.35;
    scene.add(shadowDisc);

    // Animated part references
    const headGroup = new THREE.Group();
    const rightArmPivot = new THREE.Group();
    const leftArmPivot = new THREE.Group();
    const bubbleGroup = new THREE.Group();

    if (variant === "waving") {
      // Friendly matte-white rounded companion (inspired by reference image 2)
      headGroup.position.set(0, 0.52, 0);
      root.add(headGroup);

      // Rounded helmet head
      const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.84, 48, 36), whiteCeramic);
      headMesh.scale.set(1.14, 0.92, 0.95);
      headGroup.add(headMesh);

      // Silver visor bezel
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.72, 0.24), silverTrim);
      bezel.position.set(0, -0.02, 0.66);
      headGroup.add(bezel);

      // Rounded visor screen
      const visor = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.58, 0.26), visorGlass);
      visor.position.set(0, -0.02, 0.68);
      headGroup.add(visor);

      // Glowing pill eyes
      const eyeGeo = new THREE.CapsuleGeometry(0.085, 0.12, 8, 16);
      const leftEye = new THREE.Mesh(eyeGeo, glowWhiteCyan);
      leftEye.position.set(-0.24, 0.03, 0.82);
      headGroup.add(leftEye);

      const rightEye = new THREE.Mesh(eyeGeo, glowWhiteCyan);
      rightEye.position.set(0.24, 0.03, 0.82);
      headGroup.add(rightEye);

      // Gentle smile arc
      const smileCurve = new THREE.TorusGeometry(0.11, 0.025, 12, 24, Math.PI);
      const smile = new THREE.Mesh(smileCurve, glowWhiteCyan);
      smile.rotation.z = Math.PI;
      smile.position.set(0, -0.1, 0.82);
      headGroup.add(smile);

      // Silver ear pods
      const earGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.16, 32);
      const leftEar = new THREE.Mesh(earGeo, silverTrim);
      leftEar.rotation.z = Math.PI / 2;
      leftEar.position.set(-0.98, 0, 0);
      headGroup.add(leftEar);

      const rightEar = new THREE.Mesh(earGeo, silverTrim);
      rightEar.rotation.z = Math.PI / 2;
      rightEar.position.set(0.98, 0, 0);
      headGroup.add(rightEar);

      // Rounded torso
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 0.35, 16, 32), whiteCeramic);
      torso.position.set(0, -0.58, 0);
      root.add(torso);

      // Subtle collar ring
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.05, 12, 32), silverTrim);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, -0.16, 0);
      root.add(collar);

      // Left arm (resting)
      leftArmPivot.position.set(-0.56, -0.34, 0);
      root.add(leftArmPivot);
      const lShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 24), silverTrim);
      leftArmPivot.add(lShoulder);
      const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.36, 10, 20), whiteCeramic);
      lArm.position.set(-0.14, -0.22, 0.04);
      lArm.rotation.z = -0.35;
      leftArmPivot.add(lArm);

      // Right arm (waving)
      rightArmPivot.position.set(0.56, -0.32, 0);
      root.add(rightArmPivot);
      const rShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 24), silverTrim);
      rightArmPivot.add(rShoulder);
      const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.4, 10, 20), whiteCeramic);
      rArm.position.set(0.24, 0.16, 0.08);
      rArm.rotation.z = -1.05;
      rightArmPivot.add(rArm);

      // Legs
      const legGeo = new THREE.CapsuleGeometry(0.18, 0.16, 12, 24);
      const leftLeg = new THREE.Mesh(legGeo, whiteCeramic);
      leftLeg.position.set(-0.26, -1.12, 0);
      root.add(leftLeg);

      const rightLeg = new THREE.Mesh(legGeo, whiteCeramic);
      rightLeg.position.set(0.26, -1.12, 0);
      root.add(rightLeg);

      // Floating 3-dot ceramic speech bubble on left
      bubbleGroup.position.set(-1.38, -0.52, 0.2);
      root.add(bubbleGroup);
      const bubbleShell = new THREE.Mesh(new THREE.SphereGeometry(0.38, 32, 24), whiteCeramic);
      bubbleShell.scale.set(1.18, 0.92, 0.55);
      bubbleGroup.add(bubbleShell);

      [-0.17, 0, 0.17].forEach((dx) => {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), darkTitanium);
        dot.position.set(dx, 0, 0.21);
        bubbleGroup.add(dot);
      });
    } else if (variant === "laptop") {
      // Glossy silver-white companion seated with laptop (inspired by reference image 3)
      const coolSilverCeramic = new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        roughness: 0.2,
        metalness: 0.25,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
      });

      headGroup.position.set(0, 0.62, 0);
      root.add(headGroup);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.76, 48, 36), coolSilverCeramic);
      head.scale.set(1.1, 0.94, 0.96);
      headGroup.add(head);

      const visor = new THREE.Mesh(new THREE.SphereGeometry(0.66, 36, 28), visorGlass);
      visor.scale.set(1.06, 0.72, 0.55);
      visor.position.set(0, -0.02, 0.44);
      headGroup.add(visor);

      // Happy arched eyes
      const archGeo = new THREE.TorusGeometry(0.11, 0.026, 12, 24, Math.PI);
      const lArch = new THREE.Mesh(archGeo, glowBlue);
      lArch.position.set(-0.22, 0.01, 0.79);
      headGroup.add(lArch);

      const rArch = new THREE.Mesh(archGeo, glowBlue);
      rArch.position.set(0.22, 0.01, 0.79);
      headGroup.add(rArch);

      // Ear caps
      const earGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 32);
      const lEar = new THREE.Mesh(earGeo, silverTrim);
      lEar.rotation.z = Math.PI / 2;
      lEar.position.set(-0.84, 0, 0);
      headGroup.add(lEar);

      const rEar = new THREE.Mesh(earGeo, silverTrim);
      rEar.rotation.z = Math.PI / 2;
      rEar.position.set(0.84, 0, 0);
      headGroup.add(rEar);

      // Torso + chest core ring
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.76, 32), coolSilverCeramic);
      torso.position.set(0, -0.38, 0);
      root.add(torso);

      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 12, 28), glowBlue);
      coreRing.position.set(0, -0.22, 0.41);
      root.add(coreRing);

      // Sleek metallic laptop resting in front
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(0, -0.78, 0.65);
      root.add(laptopGroup);

      const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.72), darkTitanium);
      laptopGroup.add(laptopBase);

      const laptopLid = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.05), silverTrim);
      laptopLid.position.set(0, 0.35, 0.36);
      laptopLid.rotation.x = 0.22;
      laptopGroup.add(laptopLid);

      // Glowing wafer dot on back of laptop lid
      const lidDot = new THREE.Mesh(new THREE.CircleGeometry(0.065, 24), glowWhiteCyan);
      lidDot.position.set(0, 0.35, 0.39);
      lidDot.rotation.x = 0.22;
      laptopGroup.add(lidDot);

      // Typing arms reaching toward laptop
      leftArmPivot.position.set(-0.46, -0.24, 0.08);
      root.add(leftArmPivot);
      const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.42, 10, 20), coolSilverCeramic);
      lArm.position.set(0.06, -0.26, 0.28);
      lArm.rotation.x = -0.85;
      lArm.rotation.z = 0.2;
      leftArmPivot.add(lArm);

      rightArmPivot.position.set(0.46, -0.24, 0.08);
      root.add(rightArmPivot);
      const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.42, 10, 20), coolSilverCeramic);
      rArm.position.set(-0.06, -0.26, 0.28);
      rArm.rotation.x = -0.85;
      rArm.rotation.z = -0.2;
      rightArmPivot.add(rArm);

      // Seated legs
      const legGeo = new THREE.CapsuleGeometry(0.14, 0.44, 10, 20);
      const lLeg = new THREE.Mesh(legGeo, coolSilverCeramic);
      lLeg.position.set(-0.24, -1.08, 0.25);
      lLeg.rotation.x = 0.25;
      root.add(lLeg);

      const rLeg = new THREE.Mesh(legGeo, coolSilverCeramic);
      rLeg.position.set(0.24, -1.08, 0.25);
      rLeg.rotation.x = 0.25;
      root.add(rLeg);
    } else {
      // Sleek porcelain & dark-titanium precision bust (inspired by reference image 1)
      headGroup.position.set(0, 0.56, 0);
      root.add(headGroup);

      // Sculpted cranium shell
      const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.68, 48, 36), whiteCeramic);
      cranium.scale.set(0.88, 1.08, 0.96);
      headGroup.add(cranium);

      // Dark mechanical side temples
      const templeGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 32);
      const lTemple = new THREE.Mesh(templeGeo, darkTitanium);
      lTemple.rotation.z = Math.PI / 2;
      lTemple.position.set(-0.56, 0.04, -0.05);
      headGroup.add(lTemple);

      const rTemple = new THREE.Mesh(templeGeo, darkTitanium);
      rTemple.rotation.z = Math.PI / 2;
      rTemple.position.set(0.56, 0.04, -0.05);
      headGroup.add(rTemple);

      // Precision optical band & cyan iris lenses
      const opticalBand = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.22), visorGlass);
      opticalBand.position.set(0, 0.06, 0.54);
      headGroup.add(opticalBand);

      const irisGeo = new THREE.RingGeometry(0.04, 0.085, 24);
      const lIris = new THREE.Mesh(irisGeo, glowBlue);
      lIris.position.set(-0.19, 0.06, 0.66);
      headGroup.add(lIris);

      const rIris = new THREE.Mesh(irisGeo, glowBlue);
      rIris.position.set(0.19, 0.06, 0.66);
      headGroup.add(rIris);

      // Articulated neck struts
      const neckCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.44, 24), darkTitanium);
      neckCore.position.set(0, -0.26, 0);
      root.add(neckCore);

      [-0.18, 0.18].forEach((dx) => {
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.46, 16), silverTrim);
        strut.position.set(dx, -0.26, 0.12);
        root.add(strut);
      });

      // Ceramic armored chest & pauldrons
      const chestCore = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.72, 0.64), darkTitanium);
      chestCore.position.set(0, -0.82, -0.04);
      root.add(chestCore);

      const chestPlateL = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.56, 0.24), whiteCeramic);
      chestPlateL.position.set(-0.32, -0.78, 0.28);
      chestPlateL.rotation.y = 0.18;
      root.add(chestPlateL);

      const chestPlateR = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.56, 0.24), whiteCeramic);
      chestPlateR.position.set(0.32, -0.78, 0.28);
      chestPlateR.rotation.y = -0.18;
      root.add(chestPlateR);

      // Blue arc core on sternum
      const sternumGlow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 24), glowBlue);
      sternumGlow.scale.set(1, 1.2, 0.4);
      sternumGlow.position.set(0, -0.84, 0.28);
      root.add(sternumGlow);

      // Shoulders / pauldrons
      const pauldronGeo = new THREE.SphereGeometry(0.38, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.65);
      const lPauldron = new THREE.Mesh(pauldronGeo, whiteCeramic);
      lPauldron.position.set(-0.84, -0.68, 0);
      lPauldron.rotation.z = 0.45;
      root.add(lPauldron);

      const rPauldron = new THREE.Mesh(pauldronGeo, whiteCeramic);
      rPauldron.position.set(0.84, -0.68, 0);
      rPauldron.rotation.z = -0.45;
      root.add(rPauldron);
    }

    // Subtle pointer tracking
    const targetPointer = { x: 0, y: 0 };
    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      targetPointer.x = THREE.MathUtils.clamp((e.clientX - cx) / 520, -1, 1);
      targetPointer.y = THREE.MathUtils.clamp((e.clientY - cy) / 520, -1, 1);
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const nh = entry.contentRect.height;
        if (w > 0 && nh > 0) {
          camera.aspect = w / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(w, nh);
        }
      }
    });
    resizeObserver.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle levitation / breathing
      root.position.y = Math.sin(t * 1.9) * 0.065;
      shadowDisc.scale.setScalar(1 - Math.sin(t * 1.9) * 0.04);

      // Smooth head tracking toward cursor
      const desiredY = targetPointer.x * 0.34;
      const desiredX = targetPointer.y * 0.16;
      headGroup.rotation.y += (desiredY - headGroup.rotation.y) * 0.08;
      headGroup.rotation.x += (desiredX - headGroup.rotation.x) * 0.08;

      if (variant === "waving") {
        rightArmPivot.rotation.z = Math.sin(t * 4.2) * 0.24;
        bubbleGroup.position.y = -0.52 + Math.sin(t * 2.5 + 1) * 0.07;
      } else if (variant === "laptop") {
        leftArmPivot.rotation.x = Math.sin(t * 6.5) * 0.06;
        rightArmPivot.rotation.x = Math.cos(t * 6.5) * 0.06;
        root.rotation.y = Math.sin(t * 0.8) * 0.08;
      } else {
        root.rotation.y = Math.sin(t * 0.7) * 0.06;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handlePointerMove);
      resizeObserver.disconnect();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    };
  }, [variant, height]);

  if (variant === "mascot") {
    return (
      <div className={`relative flex flex-col items-center ${className}`}>
        {tip && (
          <div className="mb-2 max-w-[270px] rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs">
            {tipLabel && (
              <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-700 mb-0.5">
                {tipLabel}
              </div>
            )}
            <p className="text-xs leading-relaxed text-slate-700">{tip}</p>
          </div>
        )}
        <div
          ref={mountRef}
          style={{ height, perspective: "900px" }}
          className="flex w-full items-center justify-center"
        >
          <img
            src="/images/guide-robot.jpg"
            alt="Study companion"
            style={{
              maxHeight: height,
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 0.18s ease-out",
            }}
            className="h-full w-auto object-contain mix-blend-multiply select-none animate-float-gentle"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {tip && (
        <div className="mb-1.5 max-w-[260px] rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm">
          {tipLabel && (
            <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-700 mb-0.5">
              {tipLabel}
            </div>
          )}
          <p className="text-xs leading-relaxed text-slate-700">{tip}</p>
        </div>
      )}
      <div
        ref={mountRef}
        style={{ height }}
        className="w-full max-w-[300px] cursor-grab active:cursor-grabbing"
        aria-label="Study companion"
      />
    </div>
  );
}
