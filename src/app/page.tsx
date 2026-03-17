'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ThreeGlobeBanner } from '@/components/ThreeGlobeBanner';
import { ConsultationForm } from '@/components/ConsultationForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Cloud, 
  Globe, 
  ArrowRight, 
  MessageSquare,
  Users,
  Briefcase,
  Code,
  Zap,
  CheckCircle2,
  Sparkles,
  PenTool,
  ImageIcon,
  Mic,
  BarChart3,
  RefreshCcw,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { cn } from '@/lib/utils';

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

const aiFeatures = [
  {
    title: 'AI Writing Assistant',
    description: 'Generate polished emails, blogs, and documents in seconds. Powered by Vitel AI\'s smart language model for speed and clarity.',
    icon: <PenTool className="w-6 h-6 text-blue-500" />,
    bullets: ['Get instant responses', 'Maintain grammar and tone', 'Write faster with completions'],
    image: 'https://picsum.photos/seed/writing/600/400'
  },
  {
    title: 'Image Generation Tool',
    description: 'Create stunning visuals with just a few words. No design skills required—just describe and generate.',
    icon: <ImageIcon className="w-6 h-6 text-purple-500" />,
    bullets: ['Brand-ready outputs', 'Multiple style variations', 'High-resolution exports'],
    image: 'https://picsum.photos/seed/imaging/600/400'
  },
  {
    title: 'Intelligent Voice Bot',
    description: 'Automate customer support with human-like voice interactions. Multilingual support for a global audience.',
    icon: <Mic className="w-6 h-6 text-emerald-500" />,
    bullets: ['24/7 Availability', 'Natural speech patterns', 'Sentiment analysis'],
    image: 'https://picsum.photos/seed/voice/600/400'
  },
  {
    title: 'Predictive Analytics',
    description: 'Turn your data into actionable insights. Forecast trends and make data-driven decisions with confidence.',
    icon: <BarChart3 className="w-6 h-6 text-amber-500" />,
    bullets: ['Real-time processing', 'Anomaly detection', 'Custom report builder'],
    image: 'https://picsum.photos/seed/data/600/400'
  },
  {
    title: 'Automated CRM Sync',
    description: 'Keep your sales pipeline healthy without manual entry. Vitel AI syncs across all your enterprise platforms.',
    icon: <RefreshCcw className="w-6 h-6 text-cyan-500" />,
    bullets: ['One-click integration', 'Lead scoring', 'History tracking'],
    image: 'https://picsum.photos/seed/crm/600/400'
  }
];

const hubFeatures = [
  {
    title: 'Ultrafast Response Rate',
    description: 'Get instant responses, whether you\'re generating content, images, etc.',
    icon: <Zap className="w-10 h-10 text-orange-500" />,
    className: "lg:col-start-1 lg:row-start-1"
  },
  {
    title: 'Powered by Vitel AI',
    description: 'Leverage the cutting-edge power of our advanced models for all your tasks.',
    icon: <div className="text-4xl font-bold text-orange-600">4.0</div>,
    className: "lg:col-start-2 lg:row-start-1"
  },
  {
    title: 'Global Edge Network',
    description: 'Ultra-low latency delivery across a distributed global infrastructure.',
    icon: <Globe className="w-10 h-10 text-orange-500" />,
    className: "lg:col-start-3 lg:row-start-1"
  },
  {
    title: 'Always Learning',
    description: 'Continuous evolving to deliver better outputs through machine learning.',
    icon: <Sparkles className="w-10 h-10 text-orange-400" />,
    className: "lg:col-start-1 lg:row-start-3"
  },
  {
    title: 'Seamless Scalability',
    description: 'Effortlessly scale resources as your enterprise demands grow.',
    icon: <Cpu className="w-10 h-10 text-orange-600" />,
    className: "lg:col-start-2 lg:row-start-3"
  },
  {
    title: 'Secure and Reliable',
    description: 'Built with robust and advanced security measures for enterprise protection.',
    icon: <ShieldCheck className="w-10 h-10 text-orange-500" />,
    className: "lg:col-start-3 lg:row-start-3"
  }
];

const VitelLogo = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 35C20 35 30 15 50 15C70 15 85 30 75 55C65 80 40 85 25 70C10 55 15 35 20 35Z" fill="url(#logoGradient)" />
    <path d="M35 45C35 45 40 35 50 35C60 35 65 40 62 50C59 60 50 62 42 58C34 54 35 45 35 45Z" fill="white" fillOpacity="0.3" />
    <defs>
      <linearGradient id="logoGradient" x1="20" y1="15" x2="80" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#EA580C" />
      </linearGradient>
    </defs>
  </svg>
);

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
  const isEcosystemActive = scrollPos > vh * 0.4 && scrollPos < vh * 1.8;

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
          <a href="#ai-powerhouse" className="hover:text-primary transition-colors font-semibold">AI Solutions</a>
          <a href="#connectivity" className="hover:text-primary transition-colors font-semibold">Intelligence</a>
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
            <Button size="lg" className="h-14 px-8 text-lg font-headline gap-2 group shadow-xl hover:shadow-primary/20" asChild>
              <a href="#ecosystem">
                Explore Our Ecosystem
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="ecosystem" className="relative h-[150vh] flex flex-col items-center py-32 px-6 overflow-hidden">
        <div className="sticky top-32 max-w-7xl w-full relative z-10 flex flex-col">
          <div className={cn(
            "text-center transition-all duration-1000",
            isEcosystemActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <h2 className="text-5xl md:text-7xl font-headline font-bold mb-6">Unified <span className="text-primary">Ecosystem</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A seamless suite of integrated services powering every touchpoint of your enterprise.
            </p>
          </div>

          <div className="relative flex-1 min-h-[600px] w-full max-w-5xl mx-auto flex items-center justify-center mt-12">
            {ecosystemServices.map((service, i) => {
              const angle = (i / ecosystemServices.length) * Math.PI * 2;
              const radius = 320; 
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div 
                  key={i} 
                  className={cn(
                    "absolute glass-card p-5 rounded-2xl w-[260px] border-l-4 shadow-xl transition-all duration-1000 ease-out",
                    service.border,
                    isEcosystemActive 
                      ? "opacity-100 translate-x-0 translate-y-0 scale-100" 
                      : "opacity-0 scale-0 pointer-events-none"
                  )}
                  style={{ 
                    left: `calc(50% + ${x}px - 130px)`,
                    top: `calc(50% + ${y}px - 60px)`,
                    transitionDelay: `${i * 100}ms`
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

      {/* AI Powerhouse Section */}
      <section id="ai-powerhouse" className="py-24 px-6 bg-slate-50/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
          <div className="lg:sticky lg:top-32 h-fit space-y-8">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-5xl md:text-6xl font-headline font-bold tracking-tighter leading-[1.1]">
              Unlock the Power <br />of <span className="text-primary">Gen AI</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-md font-medium leading-relaxed">
              Boost productivity and creativity with tools built for content, automation, and insights powered by Vitel AI.
            </p>
            <div className="pt-4">
              <Button size="lg" className="rounded-full px-8 h-12 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 font-bold">
                Get App
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            {aiFeatures.map((feature, i) => (
              <Card key={i} className="glass-card border-none shadow-2xl shadow-black/5 overflow-hidden group hover:scale-[1.02] transition-all duration-500">
                <CardContent className="p-0 flex flex-col md:flex-row">
                  <div className="flex-1 p-8 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-xl shadow-sm border border-black/5">
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl font-headline font-bold">{feature.title}</h3>
                    </div>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="space-y-3 pt-2">
                      {feature.bullets.map((bullet, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          <span className="text-sm font-semibold text-foreground/80">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full md:w-[240px] bg-slate-100/50 relative min-h-[200px] overflow-hidden">
                    <Image 
                      src={feature.image} 
                      alt={feature.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint="smartphone interface"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-white/10 to-transparent" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Connectivity Hub Section */}
      <section id="connectivity" className="py-24 px-6 bg-white overflow-hidden border-b border-black/5">
        <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
          <Badge variant="outline" className="px-4 py-1.5 border-orange-200 bg-orange-50 text-orange-600 rounded-full mb-6">
            Intelligent Connectivity
          </Badge>
          <h2 className="text-5xl md:text-6xl font-headline font-bold mb-6">Omni-Channel <span className="text-orange-600">Sync</span></h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            The central nervous system of your business, connecting every service into a unified, high-speed intelligence hub.
          </p>
        </div>

        <div className="max-w-7xl mx-auto relative min-h-[850px]">
          {/* SVG Connecting Lines Background */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hubGradient" x1="600" y1="500" x2="300" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#F59E0B" stopOpacity="0.2" />
                <stop offset="1" stopColor="#EA580C" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            {/* Top Row Lines */}
            <path d="M600 500C500 500 300 400 200 150" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M600 500C600 400 600 300 600 150" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M600 500C700 500 900 400 1000 150" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="4 4" />
            {/* Bottom Row Lines */}
            <path d="M600 500C500 500 300 600 200 850" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M600 500C600 600 600 750 600 850" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M600 500C700 500 900 600 1000 850" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="4 4" />
            
            {/* Shining Paths */}
            <path d="M600 500C500 500 300 400 200 150" stroke="url(#hubGradient)" strokeWidth="2" />
            <path d="M600 500C600 400 600 300 600 150" stroke="url(#hubGradient)" strokeWidth="2" />
            <path d="M600 500C700 500 900 400 1000 150" stroke="url(#hubGradient)" strokeWidth="2" />
            <path d="M600 500C500 500 300 600 200 850" stroke="url(#hubGradient)" strokeWidth="2" />
            <path d="M600 500C600 600 600 750 600 850" stroke="url(#hubGradient)" strokeWidth="2" />
            <path d="M600 500C700 500 900 600 1000 850" stroke="url(#hubGradient)" strokeWidth="2" />
          </svg>

          {/* Central Hub Orb with Vitel Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-40 h-40 bg-white rounded-[3rem] shadow-2xl flex items-center justify-center p-2 relative group cursor-pointer transition-transform hover:scale-110 duration-500">
              <div className="absolute inset-0 bg-orange-500/10 blur-3xl group-hover:bg-orange-500/20 transition-all duration-500 rounded-full" />
              <div className="w-full h-full rounded-[2.5rem] bg-white shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)] border border-black/5 flex items-center justify-center relative overflow-hidden">
                <VitelLogo />
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Hub Feature Cards - 3x3 Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 grid-rows-3 gap-12 lg:gap-32 w-full relative z-10">
            {hubFeatures.map((feature, i) => (
              <div key={i} className={cn("flex justify-center items-center", feature.className)}>
                <Card className="glass-card w-full max-w-sm rounded-[2rem] border-none shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden hover:scale-[1.03] transition-transform duration-500 bg-orange-50/5">
                  <CardContent className="p-8 pt-10 space-y-6 text-center">
                    <div className="w-20 h-20 mx-auto bg-orange-50/50 rounded-3xl shadow-sm border border-orange-100 flex items-center justify-center group-hover:rotate-6 transition-transform">
                      {feature.icon}
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-headline font-bold text-foreground leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground font-medium text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Section */}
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
