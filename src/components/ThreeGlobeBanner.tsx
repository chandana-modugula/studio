'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeGlobeBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const zoom = useRef(1);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Globe
    const geometry = new THREE.SphereGeometry(2, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      color: 0x2563EB,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const globe = new THREE.Mesh(geometry, material);
    scene.add(globe);

    // Core light sphere
    const coreGeometry = new THREE.SphereGeometry(1.4, 32, 32);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x2563EB,
      transparent: true,
      opacity: 0.05,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(core);

    // Floating product elements (cubes/diamonds representing products)
    const productCount = 12;
    const products: THREE.Mesh[] = [];
    const productGroup = new THREE.Group();
    
    // Palette for multi-color elements
    const colors = [0x2563EB, 0x6366F1, 0x8B5CF6, 0xEC4899, 0x14B8A6];
    
    for (let i = 0; i < productCount; i++) {
      const pGeo = new THREE.IcosahedronGeometry(0.2, 0);
      const color = colors[i % colors.length];
      const pMat = new THREE.MeshStandardMaterial({ 
        color: color, 
        emissive: color, 
        emissiveIntensity: 0.8,
        flatShading: true 
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      
      const phi = Math.acos(-1 + (2 * i) / productCount);
      const theta = Math.sqrt(productCount * Math.PI) * phi;
      const radius = 2.8 + Math.random() * 0.4;

      pMesh.position.set(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      );
      
      pMesh.rotation.set(Math.random(), Math.random(), Math.random());
      
      productGroup.add(pMesh);
      products.push(pMesh);
    }
    scene.add(productGroup);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xFFFFFF, 10);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.current = (event.clientX - window.innerWidth / 2) / 150;
      mouseY.current = (event.clientY - window.innerHeight / 2) / 150;
      
      zoom.current = 1 + (event.clientY / window.innerHeight) * 0.2;
    };

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      requestAnimationFrame(animate);

      targetX.current += (mouseX.current - targetX.current) * 0.05;
      targetY.current += (mouseY.current - targetY.current) * 0.05;

      globe.rotation.y += 0.003;
      globe.rotation.x = targetY.current * 0.2;
      globe.rotation.z = targetX.current * 0.2;

      productGroup.rotation.y -= 0.002;
      productGroup.rotation.z += 0.0005;
      
      products.forEach((p, idx) => {
        p.rotation.x += 0.01;
        p.rotation.y += 0.015;
        p.position.y += Math.sin(Date.now() * 0.001 + idx) * 0.001;
      });

      camera.position.z = 5 / zoom.current;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full -z-10 opacity-80 pointer-events-none"
    />
  );
};
