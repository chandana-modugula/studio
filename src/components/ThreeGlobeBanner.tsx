'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ProductPoint {
  name: string;
  color: number;
}

const productData: ProductPoint[] = [
  { name: 'Dev Cloud', color: 0x3b82f6 }, // Blue
  { name: 'HR & Payroll', color: 0x10b981 }, // Emerald
  { name: 'Talent Cloud', color: 0xa855f7 }, // Purple
  { name: 'Vitel SMS', color: 0xf59e0b }, // Amber
  { name: 'Communication Cloud', color: 0x06b6d4 }, // Cyan
];

export const ThreeGlobeBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);
  const transitionProgress = useRef(0);
  const visibilityProgress = useRef(1);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Globe Group
    const globeGroup = new THREE.Group();
    const geometry = new THREE.SphereGeometry(2, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      color: 0x2563EB,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const globe = new THREE.Mesh(geometry, material);
    globeGroup.add(globe);

    const coreGeo = new THREE.SphereGeometry(1.8, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x2563EB,
      transparent: true,
      opacity: 0.03,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(core);
    scene.add(globeGroup);

    // Points and Lines Group
    const ecosystemGroup = new THREE.Group();
    const points: THREE.Mesh[] = [];
    const lines: THREE.Line[] = [];
    const pulses: { mesh: THREE.Mesh; progress: number; speed: number }[] = [];
    
    productData.forEach((product, i) => {
      // 1. Anchor Point (Floating node)
      const pGeo = new THREE.IcosahedronGeometry(0.1, 0);
      const pMat = new THREE.MeshStandardMaterial({ 
        color: product.color, 
        emissive: product.color, 
        emissiveIntensity: 1,
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      pMesh.scale.set(0, 0, 0);
      points.push(pMesh);
      ecosystemGroup.add(pMesh);

      // 2. Connecting Line (Curve)
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, 0), // Mid point will be animated
        new THREE.Vector3(0, 0, 0)  // End point will be animated
      );
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
      const lineMat = new THREE.LineBasicMaterial({ 
        color: product.color, 
        transparent: true, 
        opacity: 0.2 
      });
      const line = new THREE.Line(lineGeo, lineMat);
      lines.push(line);
      ecosystemGroup.add(line);

      // 3. Shining Pulse (Continuous loop)
      const pulseGeo = new THREE.SphereGeometry(0.04, 8, 8);
      const pulseMat = new THREE.MeshBasicMaterial({ 
        color: 0xffffff,
        transparent: true,
        opacity: 0.8
      });
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      pulseMesh.visible = false;
      pulses.push({ 
        mesh: pulseMesh, 
        progress: Math.random(), 
        speed: 0.005 + Math.random() * 0.005 
      });
      ecosystemGroup.add(pulseMesh);
    });
    scene.add(ecosystemGroup);

    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xFFFFFF, 15);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const handleScroll = () => {
      const vh = window.innerHeight;
      transitionProgress.current = Math.min(Math.max(window.scrollY / vh, 0), 1);
      visibilityProgress.current = Math.min(Math.max(1 - (window.scrollY - vh * 1.5) / (vh * 0.5), 0), 1);
    };

    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      requestAnimationFrame(animate);

      const p = transitionProgress.current;
      const v = visibilityProgress.current;

      if (containerRef.current) {
        containerRef.current.style.opacity = v.toString();
        containerRef.current.style.visibility = v > 0 ? 'visible' : 'hidden';
      }

      // Globe Animation
      globeGroup.position.y = THREE.MathUtils.lerp(0.5, -0.4, p);
      globeGroup.scale.set(1 - p * 0.2, 1 - p * 0.2, 1 - p * 0.2);
      globeGroup.rotation.y += 0.002;

      // Ecosystem Elements
      const emergence = Math.max((p - 0.5) / 0.5, 0); // Start showing lines/points after half-scroll
      
      points.forEach((pMesh, i) => {
        const angle = (i / points.length) * Math.PI * 2;
        const radius = 3.5;
        
        const targetX = Math.cos(angle) * radius;
        const targetY = Math.sin(angle) * radius + globeGroup.position.y;
        const targetZ = Math.sin(angle * 2) * 0.5;

        // Animate position and scale
        pMesh.position.x = THREE.MathUtils.lerp(0, targetX, emergence);
        pMesh.position.y = THREE.MathUtils.lerp(globeGroup.position.y, targetY, emergence);
        pMesh.position.z = THREE.MathUtils.lerp(0, targetZ, emergence);
        pMesh.scale.set(emergence, emergence, emergence);
        pMesh.rotation.y += 0.02;

        // Update Lines
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, globeGroup.position.y, 0),
          new THREE.Vector3(targetX * 0.5, globeGroup.position.y + targetY * 0.2, targetZ * 0.5),
          new THREE.Vector3(pMesh.position.x, pMesh.position.y, pMesh.position.z)
        );
        
        const linePoints = curve.getPoints(50);
        lines[i].geometry.setFromPoints(linePoints);
        lines[i].material.opacity = emergence * 0.3;

        // Update Pulses
        const pulse = pulses[i];
        if (emergence > 0.1) {
          pulse.mesh.visible = true;
          pulse.progress = (pulse.progress + pulse.speed) % 1;
          const pos = curve.getPointAt(pulse.progress);
          pulse.mesh.position.copy(pos);
          pulse.mesh.material.opacity = emergence * 0.8;
        } else {
          pulse.mesh.visible = false;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none transition-opacity duration-500"
    />
  );
};
