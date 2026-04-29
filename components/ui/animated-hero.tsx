import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface HeroProps {
  titles?: string[];
  tagline?: string;
  description?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  accentWord?: string;
  imageSrc?: string;
  imageAlt?: string;
}

function Hero({
  titles = ["Simplified", "Modern", "Professional", "Trusted", "Efficient"],
  tagline = "Explore our services",
  description = "We help product-driven businesses stay fully compliant — GST, income tax, audits, and advisory — so you can focus on growth.",
  primaryButtonText = "Book a Free Consultation",
  secondaryButtonText = "Chat on WhatsApp",
  secondaryButtonHref = "https://wa.me/917999999999",
  accentWord = "Tax & Compliance for",
  imageSrc,
  imageAlt = "Professional CA Services",
}: HeroProps) {
  const [titleNumber, setTitleNumber] = useState(0);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 py-20 lg:py-40 items-center justify-center">
          <div className="flex flex-col gap-8 items-center lg:items-start text-center lg:text-left flex-1">
            <div>
              <Button variant="secondary" size="sm" className="gap-4">
                {tagline} <MoveRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex gap-4 flex-col">
              <h1 className="text-5xl md:text-7xl max-w-2xl tracking-tighter font-regular">
                <span className="text-spektr-cyan-50">{accentWord}</span>
                <span className="relative flex w-full justify-center lg:justify-start overflow-hidden md:pb-4 md:pt-1">
                  &nbsp;
                  {titles.map((title, index) => (
                    <motion.span
                      key={index}
                      className="absolute font-semibold"
                      initial={{ opacity: 0, y: "-100" }}
                      transition={{ type: "spring", stiffness: 50 }}
                      animate={
                        titleNumber === index
                          ? {
                              y: 0,
                              opacity: 1,
                            }
                          : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                      }
                    >
                      {title}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <p className="text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl">
                {description}
              </p>
            </div>
<div className="flex flex-row gap-3">
              <Link href={secondaryButtonHref} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-4" variant="outline">
                  {secondaryButtonText} <PhoneCall className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="#contact">
                <Button size="lg" className="gap-4 bg-[#334155] hover:bg-[#1E293B] text-white" variant="default">
                  {primaryButtonText} <MoveRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
          {imageSrc && (
            <div className="flex-1 relative w-full max-w-lg">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                <Image 
                  src={imageSrc} 
                  alt={imageAlt} 
                  className="rounded-3xl shadow-2xl w-full h-auto object-cover"
                  width={800}
                  height={600}
                />
              </motion.div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-primary/10 rounded-3xl -z-10 blur-2xl" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export { Hero };
