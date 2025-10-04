'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'hero-background'
  );

  const FADE_IN_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' } },
  };

  return (
    <section
      id="home"
      className="relative flex h-[calc(100vh-5rem)] min-h-[600px] w-full items-center justify-center rounded-b-3xl overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-green-300 via-green-400 to-primary" />
      <div className="relative z-10 flex flex-col items-center text-center text-white">
        <motion.div
          initial="hidden"
          animate="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="flex flex-col items-center"
        >
          <motion.h1
            className="font-headline text-5xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl"
            variants={FADE_IN_ANIMATION_VARIANTS}
          >
            FRIENDS PREMIER LEAGUE
          </motion.h1>
          <motion.p
            className="mt-4 max-w-2xl text-lg text-white/80 md:text-xl"
            variants={FADE_IN_ANIMATION_VARIANTS}
          >
            CREATING AND REACHING MILESTONES IN CRICKET.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-4 sm:flex-row"
            variants={FADE_IN_ANIMATION_VARIANTS}
          >
            <Button
              asChild
              size="lg"
              className="bg-white text-primary transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/90 hover:shadow-lg"
            >
              <Link href="/team">Meet The Team</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/50 bg-transparent text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/10"
            >
              <Link href="/#contact">Get In Touch</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-10"
      >
        <Link href="#about" aria-label="Scroll down">
          <ArrowDown className="h-8 w-8 animate-bounce text-white" />
        </Link>
      </motion.div>
    </section>
  );
}
