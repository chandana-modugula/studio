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
  ChevronRight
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

const testimonials = [
  {
    quote: "VitelGlobal revolutionized our data processing pipeline. We've seen a 40% reduction in latency across all regions.",
    author: "Sarah Jenkins",
    role: "CTO at Acme Corp",
    logo: PlaceHolderImages.find(p => p.id === 'logo-acme')?.imageUrl
  },
  {
    quote: "The reliability of Vitel's infrastructure is unmatched. We migrated 10PB of data with zero downtime.",
    author: "David Chen",
    role: "VP of Engineering at Globex",
    logo: PlaceHolderImages.find(p => p.id === 'logo-globex')?.imageUrl
  },
  {
    quote: "AI training that used to take weeks now takes days. Vitel's GPU instances are a game-changer for our R&D.",
    author: "Dr. Elena Rossi",
    role: "Lead Scientist at Soylent Corp",
    logo: PlaceHolderImages.find(p => p.id === 'logo-soylent')?.imageUrl
  }
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md border-b border-black/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg">
            <Cloud className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight text-foreground">VitelGlobal</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#products" className="hover:text-primary transition-colors">Products</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Success Stories</a>
          <a href="#consultation" className="hover:text-primary transition-colors">Pricing</a>
        </nav>
        <Button variant="default" className="font-headline" asChild>
          <a href="#consultation">Get Started</a>
        </Button>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-20">
        <ThreeGlobeBanner />
        
        <div className="relative z-10 max-w-5xl w-full text-center space-y-8 animate-in fade-in duration-1000">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/20 bg-primary/5 text-primary rounded-full mb-4">
            Trusted by Fortune 500 Enterprises
          </Badge>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold leading-[1.1] md:leading-[1.1] tracking-tighter text-foreground">
            Scale Without <span className="text-primary">Boundaries</span>
          </h1>
          <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium">
            Next-generation cloud infrastructure built for the speed of modern business. 
            Deploy worldwide in milliseconds with VitelGlobal.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg font-headline gap-2 group" asChild>
              <a href="#consultation">
                Request a Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-headline border-black/10 hover:bg-black/5">
              Explore Documentation
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-20 border-t border-black/5">
            {[
              { label: 'Uptime SLA', value: '99.999%', icon: <Activity className="w-5 h-5 text-primary" /> },
              { label: 'Edge Locations', value: '250+', icon: <Globe className="w-5 h-5 text-primary" /> },
              { label: 'Compliance', value: 'ISO/GDPR', icon: <ShieldCheck className="w-5 h-5 text-primary" /> },
              { label: 'Deployment', value: '< 100ms', icon: <Zap className="w-5 h-5 text-primary" /> },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 text-primary">
                  {stat.icon}
                  <span className="text-2xl font-headline font-bold text-foreground">{stat.value}</span>
                </div>
                <span className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-24 px-6 relative bg-white/50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">Cloud solutions for <span className="text-primary">every scale</span>.</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                From simple web apps to complex global data mesh architectures, our platform provides the tools you need.
              </p>
            </div>
            <Button variant="link" className="text-primary gap-2 p-0 h-auto text-lg font-headline group">
              View all products <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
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
                    data-ai-hint="cloud technology"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                </div>
                <CardHeader>
                  <div className="mb-4">{product.icon}</div>
                  <CardTitle className="text-2xl font-headline">{product.title}</CardTitle>
                  <CardDescription className="text-base">{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col gap-2">
                    {product.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center border-t border-black/5 pt-6">
                  <span className="font-headline font-bold text-lg">{product.price}</span>
                  <Button variant="secondary" size="sm">Learn More</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">What Industry Leaders Say</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join thousands of enterprises already scaling their business with VitelGlobal infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="h-10 relative w-32 grayscale hover:grayscale-0 transition-all opacity-60">
                    <Image src={t.logo || ''} alt="logo" fill className="object-contain" />
                  </div>
                  <p className="text-lg italic text-foreground/90">&quot;{t.quote}&quot;</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-headline font-bold text-primary">
                    {t.author[0]}
                  </div>
                  <div>
                    <div className="font-headline font-bold">{t.author}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section id="consultation" className="py-32 px-6 relative">
        <div className="absolute inset-0 -z-10 hero-gradient" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Ready to architect <br />your <span className="text-primary">future cloud?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-lg">
              Our cloud architects are ready to help you build a high-performance, cost-effective infrastructure tailored to your enterprise needs.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Free Migration Assessment', desc: 'Detailed report on your current stack and migration path.' },
                { title: 'Customized Pricing Models', desc: 'Volume discounts and enterprise agreements for large scales.' },
                { title: '24/7 Dedicated Support', desc: 'Direct access to senior cloud engineers at any time.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Layers className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-lg">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ConsultationForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/5 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4 max-w-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Cloud className="text-primary-foreground w-5 h-5" />
              </div>
              <span className="text-xl font-headline font-bold tracking-tight text-foreground">VitelGlobal</span>
            </div>
            <p className="text-muted-foreground text-sm">
              The world's most innovative cloud provider. Built for developers, trusted by enterprises. 
              Deploy, scale, and manage global infrastructure with ease.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h5 className="font-headline font-bold uppercase text-xs tracking-widest text-primary">Products</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Compute</a></li>
                <li><a href="#" className="hover:text-foreground">Storage</a></li>
                <li><a href="#" className="hover:text-foreground">Databases</a></li>
                <li><a href="#" className="hover:text-foreground">Networking</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-headline font-bold uppercase text-xs tracking-widest text-primary">Company</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About Us</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
                <li><a href="#" className="hover:text-foreground">Security</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-headline font-bold uppercase text-xs tracking-widest text-primary">Support</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground">API Status</a></li>
                <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground">Contact Sales</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 VitelGlobal Systems Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground">Terms of Service</a>
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
