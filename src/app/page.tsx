'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ThreeGlobeBanner } from '@/components/ThreeGlobeBanner';
import { ConsultationForm } from '@/components/ConsultationForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Cloud, 
  Cpu, 
  Database, 
  Globe, 
  ArrowRight, 
  MessageSquare,
  Users,
  Briefcase,
  Code,
  Zap
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const products = [
  {
    title: 'Vitel Compute',
    description: 'High-performance virtual machines optimized for enterprise workloads and heavy AI/ML training.',
    price: 'Starting at $0.04/hr',
    icon: <Cpu className="w-8 h-8 text-primary" />,
    features: ['Auto-scaling', 'GPU instances', 'Dedicated hosts'],
    image: PlaceHolderImages.find(p => p.id === 'compute-service')?.imageUrl
  },
  {
    title: 'Vitel Storage',
    description: 'Petabyte-scale object storage with 99.999999999% durability and instant data retrieval.',
    price: 'Starting at $0.02/GB',
    icon: <Database className="w-8 h-8 text-primary" />,
    features: ['Encrypted at rest', 'Cross-region replication', 'Lifecycle management'],
    image: PlaceHolderImages.find(p => p.id === 'storage-service')?.imageUrl
  },
  {
    title: 'Vitel Mesh',
    description: 'Ultra-low latency content delivery network with edge computing capabilities worldwide.',
    price: 'Starting at $50/mo',
    icon: <Globe className="w-8 h-8 text-primary" />,
    features: ['DDoS protection', 'Serverless at Edge', 'Smart routing'],
    image: PlaceHolderImages.find(p => p.id === 'ai-service')?.imageUrl
  }
];

const ecosystemServices = [
  { 
    name: 'Dev Cloud', 
    icon: <Code className="w-5 h-5" />, 
    color: 'bg-blue-500', 
    border: 'border-blue-500',
    desc: 'Scalable CI/CD for modern dev teams.' 
  },
  { 
    name: 'HR & Payroll', 
    icon: <Users className="w-5 h-5" />, 
    color: 'bg-emerald-500', 
    border: 'border-emerald-500',
    desc: 'Automated global workforce management.' 
  },
  { 
    name: 'Talent Cloud', 
    icon: <Briefcase className="w-5 h-5" />, 
    color: 'bg-purple-500', 
    border: 'border-purple-500',
    desc: 'AI-driven recruitment and analytics.' 
  },
  { 
    name: 'Vitel SMS', 
    icon: <MessageSquare className="w-5 h-5" />, 
    color: 'bg-amber-500', 
    border: 'border-amber-500',
    desc: 'Omni-channel messaging at scale.' 
  },
  { 
    name: 'Communication Cloud', 
    icon: <Cloud className="w-5 h-5" />, 
    color: 'bg-cyan-500', 
    border: 'border-cyan-500',
    desc: 'Unified voice and video platform.' 
  },
];

export default function LandingPage() {
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const vh = typeof window !== 'undefined' ? window.innerHeight : 0;
  const isEcosystemActive = scrollPos > vh * 0.4;

  return (
    <div className="flex flex-col min-h-screen">
      <ThreeGlobeBanner />

      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-white/50 backdrop-blur-md border-b border-black/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg">
            <Cloud className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight text-foreground">VitelGlobal</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#ecosystem" className="hover:text-primary transition-colors font-semibold">Ecosystem</a>
          <a href="#products" className="hover:text-primary transition-colors font-semibold">Core Infrastructure</a>
          <a href="#consultation" className="hover:text-primary transition-colors font-semibold">Solutions</a>
        </nav>
        <Button variant="default" className="font-headline font-bold" asChild>
          <a href="#consultation">Get Started</a>
        </Button>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-5xl space-y-8">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/20 bg-primary/5 text-primary rounded-full mb-4">
            Next-Gen Enterprise Infrastructure
          </Badge>
          <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter text-foreground leading-tight">
            The World is <br /><span className="text-primary">Connected</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium">
            High-performance backbone for your digital ecosystem. 
            VitelGlobal scales your business beyond boundaries.
          </p>
          <div className="pt-6">
            <Button size="lg" className="h-14 px-8 text-lg font-headline gap-2 group" asChild>
              <a href="#ecosystem">
                Explore Our Ecosystem
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="ecosystem" className="relative min-h-screen flex flex-col items-center justify-center py-32 px-6 overflow-hidden">
        <div className="max-w-7xl w-full relative z-10 h-full flex flex-col">
          <div className={cn(
            "text-center transition-all duration-1000",
            isEcosystemActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <h2 className="text-5xl md:text-7xl font-headline font-bold mb-6">Unified <span className="text-primary">Ecosystem</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A seamless suite of integrated services powering every touchpoint of your enterprise.
            </p>
          </div>

          <div className="relative flex-1 min-h-[600px] w-full max-w-5xl mx-auto flex items-center justify-center">
            {ecosystemServices.map((service, i) => {
              // Circular distribution matching the 3D points
              const angle = (i / ecosystemServices.length) * Math.PI * 2;
              const radius = 280; // Distance from center in pixels
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius + 50; // offset slightly for globe position

              return (
                <div 
                  key={i} 
                  className={cn(
                    "absolute glass-card p-5 rounded-2xl w-[240px] border-l-4 shadow-xl transition-all duration-1000 ease-out",
                    service.border,
                    isEcosystemActive 
                      ? "opacity-100 translate-x-0 translate-y-0 scale-100" 
                      : "opacity-0 scale-0"
                  )}
                  style={{ 
                    left: `calc(50% + ${x}px - 120px)`,
                    top: `calc(50% + ${y}px - 60px)`,
                    transitionDelay: `${i * 150}ms`
                  }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white", service.color)}>
                      {service.icon}
                    </div>
                    <h3 className="font-headline font-bold text-base leading-none">{service.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">Scalable <span className="text-primary">Core Infrastructure</span></h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                The building blocks for your global presence. Rock-solid stability at internet scale.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <Card key={i} className="glass-card group hover:border-primary/50 transition-all duration-300">
                <div className="h-48 relative overflow-hidden rounded-t-xl">
                  <Image 
                    src={product.image || 'https://picsum.photos/seed/default/800/600'} 
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="technology server"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <CardHeader>
                  <div className="mb-4">{product.icon}</div>
                  <CardTitle className="text-2xl font-headline">{product.title}</CardTitle>
                  <CardDescription className="text-base">{product.description}</CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-between items-center border-t border-black/5 pt-6">
                  <span className="font-headline font-bold text-lg">{product.price}</span>
                  <Button variant="outline" size="sm" className="gap-2 font-bold">
                    Details <ArrowRight className="w-3 h-3" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation */}
      <section id="consultation" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <Badge variant="outline" className="px-4 py-1 border-primary/20 bg-primary/5 text-primary">
              Consult with Experts
            </Badge>
            <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Ready to <span className="text-primary">Connect?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0">
              Get in touch with our solutions team to tailor a cloud strategy that fits your unique enterprise requirements.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Zap className="w-4 h-4 text-primary" />
                <span>Fast Deployment</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Globe className="w-4 h-4 text-primary" />
                <span>Global Coverage</span>
              </div>
            </div>
          </div>
          <ConsultationForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Cloud className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="text-xl font-headline font-bold tracking-tight text-foreground">VitelGlobal</span>
          </div>
          <p className="text-muted-foreground text-sm italic font-medium">
            Empowering the global enterprise with unified cloud intelligence.
          </p>
          <div className="flex gap-8 text-sm text-muted-foreground font-semibold">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
