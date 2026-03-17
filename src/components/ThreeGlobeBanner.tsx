'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ProductPoint {
  name: string;
  color: number;
  description: string;
}

const productData: ProductPoint[] = [
  { name: 'Dev Cloud', color: 0x2563EB, description: 'Scalable environments for modern developers.' },
  { name: 'HR & Payroll', color: 0x10B981, description: 'Streamlined workforce management solutions.' },
  { name: 'Talent Cloud', color: 0x8B5CF6, description: 'AI-driven recruitment and talent acquisition.' },
  { name: 'Vitel SMS', color: 0xF59E0B, description: 'High-throughput global messaging gateway.' },
  { name: 'Communication Cloud', color: 0x06B6D4, description: 'Unified enterprise voice and video.' },
];

export const ThreeGlobeBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);
  const targetSectionProgress = useRef(0);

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

    // Product Points
    const points: THREE.Mesh[] = [];
    const pointsGroup = new THREE.Group();
    
    productData.forEach((product, i) => {
      const pGeo = new THREE.IcosahedronGeometry(0.15, 0);
      const pMat = new THREE.MeshStandardMaterial({ 
        color: product.color, 
        emissive: product.color, 
        emissiveIntensity: 0.5,
        flatShading: true 
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      
      // Initial hidden position inside globe
      pMesh.position.set(0, 0, 0);
      pMesh.scale.set(0, 0, 0);
      
      pointsGroup.add(pMesh);
      points.push(pMesh);
    });
    scene.add(pointsGroup);

    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xFFFFFF, 15);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const handleScroll = () => {
      scrollY.current = window.scrollY;
      const vh = window.innerHeight;
      // We want it to "sit" around the 1.5vh to 2vh mark
      const start = vh * 0.5;
      const end = vh * 1.5;
      targetSectionProgress.current = Math.min(Math.max((window.scrollY - start) / (end - start), 0), 1);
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

      const p = targetSectionProgress.current;

      // Globe Animation: Scale down and move down
      // In Hero (p=0): center, large
      // In Section (p=1): lower, smaller
      globeGroup.position.y = -p * 2.5;
      globeGroup.scale.set(1 - p * 0.3, 1 - p * 0.3, 1 - p * 0.3);
      globeGroup.rotation.y += 0.002;

      // Points Animation: Emerge when p > 0.5
      points.forEach((pMesh, i) => {
        const emergenceProgress = Math.max((p - 0.4) / 0.6, 0);
        
        // Target positions: left and right
        const side = i % 2 === 0 ? -1 : 1;
        const targetX = side * (2.5 + Math.floor(i / 2) * 1.2);
        const targetY = Math.sin(i) * 1.5;
        const targetZ = Math.cos(i) * 1.0;

        pMesh.position.x = THREE.MathUtils.lerp(0, targetX, emergenceProgress);
        pMesh.position.y = THREE.MathUtils.lerp(0, targetY, emergenceProgress);
        pMesh.position.z = THREE.MathUtils.lerp(0, targetZ, emergenceProgress);
        
        pMesh.scale.set(emergenceProgress, emergenceProgress, emergenceProgress);
        pMesh.rotation.x += 0.01;
        pMesh.rotation.y += 0.01;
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
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none transition-opacity duration-1000"
    />
  );
};
