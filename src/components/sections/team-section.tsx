'use client';

import { motion } from 'framer-motion';
import { teamMembers } from '@/lib/data';
import { TeamMemberCard } from '@/components/team-member-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function TeamSection() {
  const FADE_UP_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' } },
  };

  return (
    <section id="team" className="w-full bg-background py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={FADE_UP_ANIMATION_VARIANTS}
          className="text-center"
        >
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Meet the Team
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
            The elite players and brilliant minds behind our success.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
              },
            },
          }}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {teamMembers.map((member) => (
            <motion.div key={member.name} variants={FADE_UP_ANIMATION_VARIANTS}>
              <TeamMemberCard {...member} />
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={FADE_UP_ANIMATION_VARIANTS}
            transition={{delay: 0.5}}
            className="mt-12 text-center"
        >
            <Button asChild size="lg" className="transition-all duration-300 ease-in-out hover:scale-105">
                <Link href="/team">
                    View All Teams <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </motion.div>

      </div>
    </section>
  );
}
