/**
 * Example Components - Certopus Theme
 * 
 * This file contains example implementations of common UI patterns
 * using the new Tailwind CSS theme setup.
 * 
 * Copy these examples into your actual components as needed.
 */

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// ============================================================================
// BUTTON COMPONENT EXAMPLE
// ============================================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline-primary' | 'outline-secondary';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children,
  ...props 
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
  
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    'outline-primary': 'btn-outline-primary',
    'outline-secondary': 'btn-outline-secondary',
  };
  
  const sizeClasses = {
    sm: 'h-9 px-6 text-sm',
    md: 'h-11 px-8 text-base',
    lg: 'h-13 px-10 text-lg',
  };
  
  return (
    <button 
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

// ============================================================================
// CARD COMPONENT EXAMPLE
// ============================================================================

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'glass';
}

export function Card({ variant = 'elevated', className, children, ...props }: CardProps) {
  const variantClasses = {
    elevated: 'card-elevated',
    glass: 'card-glass',
  };
  
  return (
    <div className={cn(variantClasses[variant], className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('text-2xl font-playfair font-bold leading-none tracking-tight', className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center p-6 pt-0', className)} {...props} />;
}

// ============================================================================
// HERO SECTION EXAMPLE
// ============================================================================

export function HeroSection() {
  return (
    <section className="relative bg-gradient-brand py-20 md:py-32 text-white overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 animate-fadeInUp">
            Digital Credentials Made Simple
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 text-white/90 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            Create, issue, and verify certificates with ease using Certopus
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <Button variant="secondary" size="lg">
              Get Started Free
            </Button>
            <Button variant="outline-secondary" size="lg" className="bg-white/10 backdrop-blur-sm hover:bg-white/20">
              Watch Demo
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}

// ============================================================================
// FEATURE CARD EXAMPLE
// ============================================================================

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="pt-6">
        <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center mb-4 shadow-brand-glow">
          {icon}
        </div>
        <CardTitle className="text-xl mb-3">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

// ============================================================================
// FEATURE GRID SECTION EXAMPLE
// ============================================================================

export function FeaturesSection() {
  const features = [
    {
      icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: "Easy Certificate Creation",
      description: "Design beautiful certificates with our intuitive drag-and-drop builder"
    },
    {
      icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
      title: "Instant Issuance",
      description: "Issue thousands of credentials in seconds with bulk upload support"
    },
    {
      icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
      title: "Blockchain Verified",
      description: "Secure verification with blockchain technology for tamper-proof credentials"
    },
  ];

  return (
    <section className="py-20 bg-gradient-soft">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-4 heading-gradient-brand">
            Why Choose Certopus?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create, manage, and verify digital credentials
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// CTA SECTION EXAMPLE
// ============================================================================

export function CTASection() {
  return (
    <section className="bg-brand-primary py-16 md:py-24">
      <div className="container-custom text-center">
        <h2 className="text-3xl md:text-5xl font-playfair font-bold text-white mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Join thousands of organizations worldwide using Certopus for their digital credentialing needs
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="secondary" size="lg">
            Start Free Trial
          </Button>
          <Button variant="outline-secondary" size="lg" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white text-white">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// NAVIGATION BAR EXAMPLE
// ============================================================================

export function NavigationBar() {
  return (
    <nav className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-brand rounded-full"></div>
              <span className="font-playfair font-bold text-xl text-brand-primary">Certopus</span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-6">
              <a href="#features" className="text-foreground hover:text-brand-secondary transition-colors font-medium">
                Features
              </a>
              <a href="#pricing" className="text-foreground hover:text-brand-secondary transition-colors font-medium">
                Pricing
              </a>
              <a href="#about" className="text-foreground hover:text-brand-secondary transition-colors font-medium">
                About
              </a>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="outline-primary" size="sm" className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button variant="secondary" size="sm">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ============================================================================
// TESTIMONIAL CARD EXAMPLE
// ============================================================================

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export function TestimonialCard({ quote, author, role, avatar }: TestimonialProps) {
  return (
    <Card variant="glass">
      <CardContent className="pt-6">
        <div className="mb-4 text-brand-secondary">
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>
        <p className="text-base mb-6 leading-relaxed">{quote}</p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-brand rounded-full flex items-center justify-center text-white font-bold">
            {author.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-foreground">{author}</p>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================================================
// STATS SECTION EXAMPLE
// ============================================================================

export function StatsSection() {
  const stats = [
    { value: '10M+', label: 'Certificates Issued' },
    { value: '50K+', label: 'Organizations' },
    { value: '150+', label: 'Countries' },
    { value: '99.9%', label: 'Uptime' },
  ];

  return (
    <section className="py-16 bg-brand-primary">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-white/80 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// Example 1: Full Landing Page
export default function LandingPage() {
  return (
    <>
      <NavigationBar />
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <CTASection />
    </>
  );
}

// Example 2: Using Individual Components
export default function MyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-custom py-20">
        <h1 className="text-4xl font-playfair font-bold mb-8 heading-gradient-brand">
          My Custom Page
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Your content here</p>
            </CardContent>
            <CardFooter>
              <Button variant="primary">Action</Button>
            </CardFooter>
          </Card>
        </div>
        
        <div className="flex gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline-primary">Outline</Button>
        </div>
      </div>
    </div>
  );
}
*/
