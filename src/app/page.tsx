import React from 'react';
import Image from 'next/image';
import { ThreeGlobeBanner } from '@/components/ThreeGlobeBanner';
import { ConsultationForm } from '@/components/ConsultationForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Cloud, 
  ShieldCheck, 
  Zap, 
  Cpu, 
  Database, 
  Globe, 
  ArrowRight, 
  Layers, 
  Activity,
  ChevronRight,
  MessageSquare,
  Users,
  Briefcase,
  Code
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
    desc: 'Rapid dev-to-prod pipeline for agile teams.' 
  },
  { 
    name: 'HR & Payroll', 
    icon: <Users className="w-5 h-5" />, 
    color: 'bg-emerald-500', 
    desc: 'Seamless workforce automation and global compliance.' 
  },
  { 
    name: 'Talent Cloud', 
    icon: <Briefcase className="w-5 h-5" />, 
    color: 'bg-purple-500', 
    desc: 'Intelligent recruitment powered by behavioral AI.' 
  },
  { 
    name: 'Vitel SMS', 
    icon: <MessageSquare className="w-5 h-5" />, 
    color: 'bg-amber-500', 
    desc: 'Enterprise-grade SMS gateway with 99.9% delivery.' 
  },
  { 
    name: 'Communication Cloud', 
    icon: <Cloud className="w-5 h-5" />, 
    color: 'bg-cyan-500', 
    desc: 'Omni-channel voice, video, and collaboration.' 
  },
];

export default function LandingPage() {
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
          <a href="#products" className="hover:text-primary transition-colors">Products</a>
          <a href="#ecosystem" className="hover:text-primary transition-colors">Ecosystem</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Success Stories</a>
        </nav>
        <Button variant="default" className="font-headline" asChild>
          <a href="#consultation">Get Started</a>
        </Button>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-5xl space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/20 bg-primary/5 text-primary rounded-full mb-4">
            Next-Gen Enterprise Infrastructure
          </Badge>
          <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter text-foreground leading-tight">
            The World is <br /><span className="text-primary">Connected</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium">
            VitelGlobal provides the high-performance backbone for your digital ecosystem. 
            From compute to communications, we scale with you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg font-headline gap-2 group" asChild>
              <a href="#ecosystem">
                Explore the Ecosystem
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Ecosystem Section - Where Globe Sits */}
      <section id="ecosystem" className="relative min-h-screen flex flex-col items-center justify-center py-32 px-6">
        <div className="max-w-7xl w-full">
          <div className="text-center mb-40">
            <h2 className="text-5xl md:text-7xl font-headline font-bold mb-6">Our Unified <span className="text-primary">Ecosystem</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A suite of integrated services designed to handle every aspect of your enterprise operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative">
            {ecosystemServices.map((service, i) => (
              <div 
                key={i} 
                className={`glass-card p-6 rounded-2xl flex flex-col gap-4 border-l-4 transition-all hover:-translate-y-2 duration-300 ${
                  i === 0 ? 'border-blue-500' : 
                  i === 1 ? 'border-emerald-500' : 
                  i === 2 ? 'border-purple-500' : 
                  i === 3 ? 'border-amber-500' : 'border-cyan-500'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg ${service.color} flex items-center justify-center text-white shadow-lg`}>
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-headline font-bold text-lg">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">Scalable <span className="text-primary">Core Products</span>.</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Rock-solid infrastructure building blocks for your global presence.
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
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                </div>
                <CardHeader>
                  <div className="mb-4">{product.icon}</div>
                  <CardTitle className="text-2xl font-headline">{product.title}</CardTitle>
                  <CardDescription className="text-base">{product.description}</CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-between items-center border-t border-black/5 pt-6">
                  <span className="font-headline font-bold text-lg">{product.price}</span>
                  <Button variant="secondary" size="sm">Details</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation */}
      <section id="consultation" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Ready to <span className="text-primary">Connect?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-lg">
              Get in touch with our solutions team to tailor a cloud strategy that fits your unique enterprise requirements.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Cloud className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="text-xl font-headline font-bold tracking-tight text-foreground">VitelGlobal</span>
          </div>
          <p className="text-muted-foreground text-sm italic">
            Empowering the global enterprise with unified cloud intelligence.
          </p>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
