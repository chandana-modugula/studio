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

    // Globe
    const globeGroup = new THREE.Group();
    const geometry = new THREE.SphereGeometry(2, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      color: 0x2563EB,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const globe = new THREE.Mesh(geometry, material);
    globeGroup.add(globe);

    const coreGeo = new THREE.SphereGeometry(1.8, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x2563EB,
      transparent: true,
      opacity: 0.05,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(core);
    scene.add(globeGroup);

    // 3D Points
    const points: THREE.Mesh[] = [];
    const pointsGroup = new THREE.Group();
    
    productData.forEach((product) => {
      const pGeo = new THREE.IcosahedronGeometry(0.12, 0);
      const pMat = new THREE.MeshStandardMaterial({ 
        color: product.color, 
        emissive: product.color, 
        emissiveIntensity: 0.8,
        flatShading: true 
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      pMesh.scale.set(0, 0, 0);
      pointsGroup.add(pMesh);
      points.push(pMesh);
    });
    scene.add(pointsGroup);

    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xFFFFFF, 20);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const handleScroll = () => {
      scrollY.current = window.scrollY;
      const vh = window.innerHeight;
      
      // Progress from Hero to Ecosystem (0 to 1)
      // Section 1 is 100vh, Section 2 is 100vh
      transitionProgress.current = Math.min(Math.max(window.scrollY / vh, 0), 1);
      
      // Fade out after Ecosystem section (starting around 1.8vh)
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

      // Adjust group visibility
      if (containerRef.current) {
        containerRef.current.style.opacity = v.toString();
        containerRef.current.style.visibility = v > 0 ? 'visible' : 'hidden';
      }

      // Globe Positioning
      // At p=0: Center of screen (Hero)
      // At p=1: Center of Ecosystem section
      // Since it's fixed, we move the Y position to simulate "settling"
      globeGroup.position.y = THREE.MathUtils.lerp(0.5, -0.2, p);
      globeGroup.scale.set(1 - p * 0.2, 1 - p * 0.2, 1 - p * 0.2);
      globeGroup.rotation.y += 0.003;

      // Points emergence
      points.forEach((pMesh, i) => {
        // Emerge when scroll is mostly in the second section (p > 0.6)
        const emergence = Math.max((p - 0.6) / 0.4, 0);
        
        // Circular distribution around the globe
        const angle = (i / points.length) * Math.PI * 2;
        const radius = 2.8;
        
        const targetX = Math.cos(angle) * radius;
        const targetY = Math.sin(angle) * radius + globeGroup.position.y;
        const targetZ = Math.sin(angle * 2) * 0.5;

        pMesh.position.x = THREE.MathUtils.lerp(0, targetX, emergence);
        pMesh.position.y = THREE.MathUtils.lerp(globeGroup.position.y, targetY, emergence);
        pMesh.position.z = THREE.MathUtils.lerp(0, targetZ, emergence);
        
        pMesh.scale.set(emergence, emergence, emergence);
        pMesh.rotation.x += 0.02;
        pMesh.rotation.y += 0.02;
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
