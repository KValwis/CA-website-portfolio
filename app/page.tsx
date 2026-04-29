// app/page.tsx
'use client';

import { Metadata } from 'next';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Hero } from '@/components/ui/animated-hero';
import { TypewriterEffectSmooth } from '@/components/ui/typewriter-effect';
import { Feature108 } from '@/components/ui/feature108';
import { Layout, Pointer, Zap, UserCheck, Clock, Target, Handshake, ShoppingCart, Truck, Factory } from 'lucide-react';

// Types
interface ScrollAnimationProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

// Scroll Animation Components
function FadeInUp({ children, className = '', delay = 0 }: ScrollAnimationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeInLeft({ children, className = '', delay = 0 }: ScrollAnimationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -80 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeInRight({ children, className = '', delay = 0 }: ScrollAnimationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 80 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScaleIn({ children, className = '', delay = 0 }: ScrollAnimationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerContainer({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40, rotateX: -15 },
        visible: { 
          opacity: 1, 
          y: 0, 
          rotateX: 0,
          transition: {
            duration: 0.7,
            ease: [0.25, 0.46, 0.45, 0.94],
          }
        },
      }}
      className={className}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    >
      {children}
    </motion.div>
  );
}

// 3D Card Component
function Card3D({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateXValue = (mouseY / (rect.height / 2)) * -10;
    const rotateYValue = (mouseX / (rect.width / 2)) * 10;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div 
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave} 
      className="group perspective-1000"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        style={{
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

// Main Page Component
export default function HomePage() {
  const featureTabs = [
    {
      value: "tax",
      icon: <Zap className="h-auto w-4 shrink-0" />,
      label: "Tax Planning",
      content: {
        badge: "Optimization",
        title: "Minimize Liability, Maximize Growth",
        description:
          "Strategic tax planning to help you save more while staying fully compliant with the latest laws.",
        buttonText: "View Tax Plans",
         imageSrc: "/business-person-calculating-gst-tax-600nw-2750859497.webp",
        imageAlt: "Tax Planning",
      },
    },
    {
      value: "audit",
      icon: <Pointer className="h-auto w-4 shrink-0" />,
      label: "Audit & Assurance",
      content: {
        badge: "Transparency",
        title: "Build Trust with Accurate Audits",
        description:
          "Our rigorous audit processes ensure your financial statements are precise and reliable for stakeholders.",
         buttonText: "Our Audit Approach",
         imageSrc: "/audit_assurance",
         imageAlt: "Audit Services",
      },
    },
    {
      value: "gst",
      icon: <Layout className="h-auto w-4 shrink-0" />,
      label: "GST Management",
      content: {
        badge: "Compliance",
        title: "GST Registration & Filing",
        description:
          "From initial registration to monthly filings, we handle all the complexity so you can focus on your business.",
         buttonText: "GST Services",
         imageSrc: "/gst_management",
         imageAlt: "GST Compliance",
      },
    },
  ];

  return (
    <>
      <Navbar />
      <main>
<Hero
      accentWord="Tax & Compliance for"
      titles={["E-commerce", "Distribution", "Manufacturing", "Startups", "SMBs"]}
      tagline="Explore our services"
      description="We help product-driven businesses stay fully compliant — GST, income tax, audits, and advisory — so you can focus on growth."
      primaryButtonText="Book a Free Consultation"
      secondaryButtonText="Chat on WhatsApp"
      secondaryButtonHref="https://wa.me/917999999999"
      imageSrc="/business-person-calculating-gst-tax-600nw-2750859497.webp"
      imageAlt="Professional CA Services"
    />
         <div className="flex flex-col items-center justify-center py-16 sm:py-20 lg:py-28 bg-white">
           <p className="text-neutral-600 text-base mb-4">Our expertise includes</p>
          <TypewriterEffectSmooth 
            words={[
              { text: "GST" },
              { text: "Taxation" },
              { text: "Audit" },
              { text: "Compliance" },
              { text: "Advisory", className: "text-blue-500" },
            ]} 
          />
        </div>
        <Feature108 
          badge="Expert Financial Services"
          heading="Comprehensive Accounting Solutions for Your Business"
          description="We provide a wide range of professional services to ensure your business remains compliant and profitable."
          tabs={featureTabs}
        />
<ServicesSection />
    <WhoWeServeSection />
    <WhyChooseUsSection />
        <ProcessSection />
        <AboutSection />
        <TrustStatsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

// Navbar Component (Updated with animation)
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-white/90 backdrop-blur-sm'
      } border-b border-gray-100`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="text-2xl font-bold text-[#1E3A8A] tracking-tight">
            CA Firm
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-gray-600 hover:text-[#1E3A8A] transition-colors text-sm font-medium">
              Services
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-[#1E3A8A] transition-colors text-sm font-medium">
              About
            </Link>
            <Link href="#contact" className="text-gray-600 hover:text-[#1E3A8A] transition-colors text-sm font-medium">
              Contact
            </Link>
          </div>

           <Link
             href="#contact"
             className="hidden md:inline-flex bg-[#C5A059] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#b38f4d] transition-all shadow-sm hover:shadow-md"
           >
             Book Consultation
           </Link>

          <button className="md:hidden text-gray-600 p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}

// Services Section with 3D Cards
function ServicesSection() {
  const services = [
    {
      title: 'GST Filing & Compliance',
      description: 'End-to-end GST support including registration, filing, and advisory.',
      pricing: 'Starting from ₹5,000/month',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Income Tax Filing',
      description: 'Accurate and timely tax filing for individuals and businesses.',
      pricing: 'Starting from ₹8,000/year',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: 'from-indigo-500 to-indigo-600',
    },
    {
      title: 'Audit & Assurance',
      description: 'Ensuring compliance and financial transparency.',
      pricing: 'Starting from ₹25,000',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Business Advisory',
      description: 'Strategic financial insights for better decision-making.',
      pricing: 'Starting from ₹15,000/month',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      gradient: 'from-emerald-500 to-emerald-600',
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600">
            Comprehensive financial services tailored to your business needs
          </p>
        </FadeInUp>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <StaggerItem key={index}>
              <Card3D className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer">
                <div className={`bg-gradient-to-br ${service.gradient} p-6 sm:p-8 text-white`}>
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="mb-4"
                  >
                    {service.icon}
                  </motion.div>
<h3 className="text-lg sm:text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">{service.description}</p>
              <p className="text-white/70 text-sm mt-2">{service.pricing}</p>
            </div>
            <div className="p-4 bg-gray-50 flex justify-end">
              <Link href="#contact" className="text-sm text-[#C5A059] font-medium group-hover:translate-x-1 transition-transform inline-flex items-center">
                Get in touch
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
              </Card3D>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

// Who We Serve Section
function WhoWeServeSection() {
  const clients = [
    {
      title: 'E-commerce Businesses',
      description: 'GST on marketplace sales, TCS compliance, reconciliation across platforms like Amazon, Flipkart, and Meesho.',
      icon: <ShoppingCart className="w-8 h-8" />,
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Distributors & Wholesalers',
      description: 'Multi-state GST, stock transfer compliance, e-way bill management, and working capital advisory.',
      icon: <Truck className="w-8 h-8" />,
      gradient: 'from-indigo-500 to-indigo-600',
    },
    {
      title: 'Manufacturers & SMEs',
      description: 'Input tax credit optimization, audit readiness, and end-to-end compliance for production businesses.',
      icon: <Factory className="w-8 h-8" />,
      gradient: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Who We Serve</h2>
          <p className="text-lg text-gray-600">
            Specialized compliance and advisory services for product businesses across India
          </p>
        </FadeInUp>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {clients.map((client, index) => (
            <StaggerItem key={index}>
              <Card3D className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer">
                <div className={`bg-gradient-to-br ${client.gradient} p-6 sm:p-8 text-white`}>
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="mb-4"
                  >
                    {client.icon}
                  </motion.div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-3">{client.title}</h3>
                  <p className="text-white/90 text-sm sm:text-base leading-relaxed">{client.description}</p>
                </div>
                <div className="p-4 bg-gray-50 flex justify-end">
                  <Link href="#contact" className="text-sm text-[#C5A059] font-medium group-hover:translate-x-1 transition-transform inline-flex items-center">
                    Get in touch
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </Card3D>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

// Why Choose Us with Counter Animation
function WhyChooseUsSection() {
  const points = [
    {
      title: 'Experienced Professionals',
      description: 'Our team brings years of specialized expertise to your financial needs.',
      icon: <UserCheck className="w-8 h-8" />,
    },
    {
      title: 'Timely Compliance Support',
      description: 'Never miss a deadline with our proactive compliance management.',
      icon: <Clock className="w-8 h-8" />,
    },
    {
      title: 'Personalized Financial Guidance',
      description: 'Tailored strategies that align with your unique business goals.',
      icon: <Target className="w-8 h-8" />,
    },
    {
      title: 'Transparent & Reliable Service',
      description: 'Clear communication and unwavering commitment to your success.',
      icon: <Handshake className="w-8 h-8" />,
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
          <p className="text-lg text-gray-600">What sets us apart in delivering financial excellence</p>
        </FadeInUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, index) => (
            <FadeInUp key={index} delay={index * 0.2} className="text-center sm:text-left">
               <motion.div
                 whileHover={{ scale: 1.1, rotate: 5 }}
                 className="w-16 h-16 bg-slate-100 text-[#C5A059] rounded-2xl flex items-center justify-center mx-auto sm:mx-0 mb-4"
               >
                 {point.icon}
               </motion.div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{point.title}</h3>
              <p className="text-gray-600 text-sm">{point.description}</p>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// Process Section with Timeline Animation
function ProcessSection() {
  const steps = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We understand your requirements and financial goals.',
    },
    {
      step: '02',
      title: 'Document Review',
      description: 'Thorough examination of all necessary financial documents.',
    },
    {
      step: '03',
      title: 'Filing & Compliance',
      description: 'Accurate and timely submission of all regulatory requirements.',
    },
    {
      step: '04',
      title: 'Ongoing Support',
      description: 'Continuous guidance and updates throughout the financial year.',
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Process</h2>
          <p className="text-lg text-gray-600">A streamlined approach to your financial compliance</p>
        </FadeInUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <FadeInUp key={index} delay={index * 0.2} className="relative">
              <div className="flex items-center mb-4">
                <motion.span
                  whileHover={{ scale: 1.2, color: '#2563EB' }}
                  className="text-4xl font-bold text-gray-200 transition-colors"
                >
                  {step.step}
                </motion.span>
                {index < steps.length - 1 && (
                  <motion.div
                    className="flex-1 h-px bg-gray-300 ml-4 hidden lg:block"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                  />
                )}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// About Section with Parallax Image
function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
<FadeInLeft>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">About Our Practice</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            We are a specialized accounting practice focused on product businesses — e-commerce brands, distributors, and manufacturers. Our founder brings a background in operations and data analytics, which means we don&apos;t just file your returns — we help you understand your numbers and make better business decisions.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            We believe compliance should be a competitive advantage, not a burden.
          </p>
            <Link
              href="#contact"
              className="inline-flex items-center text-[#2563EB] font-semibold hover:text-[#1E3A8A] transition-colors group"
            >
              Learn more about our team
              <motion.svg
                className="ml-2 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </Link>
          </FadeInLeft>

          <FadeInRight>
            <Card3D className="relative">
              <div className="aspect-w-4 aspect-h-3 bg-gradient-to-br from-[#1E3A8A]/10 to-[#2563EB]/10 rounded-2xl flex items-center justify-center p-12">
                <div className="text-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <svg className="w-24 h-24 text-[#2563EB]/30 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </motion.div>
                  <p className="text-gray-400 text-lg font-medium">CA Firm Office</p>
                  <p className="text-gray-400 text-sm">Professional Workspace</p>
                </div>
              </div>
            </Card3D>
          </FadeInRight>
        </div>
      </div>
    </section>
  );
}

// Trust Stats Section
function TrustStatsSection() {
  const stats = [
    { value: "50+", label: "GST Returns Filed" },
    { value: "₹10Cr+", label: "Tax Filings Managed" },
    { value: "100%", label: "On-Time Compliance" },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-gradient-to-r from-[#334155] to-[#1E3A8A] text-white relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <FadeInUp key={index} delay={index * 0.2}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="text-4xl sm:text-5xl font-bold mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-blue-200 text-lg">{stat.label}</div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials with 3D effect
function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Switched to this firm last year — they cleaned up 3 years of pending GST returns and saved us ₹1.8L in penalties.",
      author: "Arjun Mehta",
      title: "E-commerce Founder, Pune",
      rating: 5,
    },
    {
      quote: "Finally a CA who understands our inventory-heavy business. Our books are clean and filings are never late.",
      author: "Priya Nair",
      title: "Distribution Business Owner, Hyderabad",
      rating: 5,
    },
    {
      quote: "They handle everything — GST, TDS, audit — and actually explain what's happening. Highly recommended.",
      author: "Rohit Sharma",
      title: "Manufacturing SME, Mumbai",
      rating: 5,
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Client Testimonials</h2>
          <p className="text-lg text-gray-600">What our clients say about our services</p>
        </FadeInUp>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index}>
              <Card3D className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 sm:p-8 border border-gray-100">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </motion.svg>
                  ))}
                </div>
                <motion.svg
                  className="w-8 h-8 text-[#2563EB]/20 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  initial={{ rotate: -10 }}
                  animate={{ rotate: 0 }}
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                </motion.svg>
<p className="text-gray-900 text-lg mb-4 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
            <p className="text-gray-600 font-medium">{testimonial.author}</p>
            <p className="text-gray-500 text-sm">{testimonial.title}</p>
              </Card3D>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

// Contact Section with form animation
function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Log form data (in production, this would be sent to a backend)
    console.log('Form submitted:', {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
    });

    // Show success message and reset form
    setFormSubmitted(true);
    form.reset();

    // Hide success message after 5 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeInUp className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Get Expert Financial Guidance</h2>
            <p className="text-lg text-gray-600">
              Speak with a qualified professional to discuss your tax and compliance needs.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <Card3D className="bg-white rounded-2xl shadow-sm border border-gray-100">
              {formSubmitted ? (
                <div className="p-6 sm:p-10 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">Thank you!</h3>
                  <p className="text-gray-600">We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 sm:p-10">
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.02 }}
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.02 }}
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-all"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <motion.textarea
                      whileFocus={{ scale: 1.02 }}
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-md hover:shadow-lg"
                  >
                    Send Message
                  </motion.button>
                </form>
              )}
            </Card3D>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#334155] text-gray-300 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-white text-2xl font-bold mb-2">CA Firm</h3>
            <p className="text-gray-400 text-sm mb-4">ICAI Registered | Membership No. [XXXXXX]</p>
            <p className="text-gray-400 mb-4 max-w-md">
              Specialized tax and compliance services for e-commerce, distribution, and manufacturing businesses.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2">
              <li className="text-sm">info@cafirm.com</li>
              <li className="text-sm">+91 00000 00000</li>
              <li className="text-sm">Mumbai, India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} CA Firm. All rights reserved. Portfolio Demo.</p>
        </div>
      </div>
    </footer>
  );
}

// Floating WhatsApp Button with pulse animation
function WhatsAppButton() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50"
    >
<Link
      href="https://wa.me/917999999999"
      target="_blank"
      rel="noopener noreferrer"
      className="relative block"
    >
        <motion.div
          className="absolute inset-0 bg-green-500 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          className="relative bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </motion.div>
      </Link>
    </motion.div>
  );
}