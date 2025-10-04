'use client';
import { motion } from 'framer-motion';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Who We Are
          </h2>
          <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-primary" />
          <p className="mt-8 text-lg text-muted-foreground md:text-xl">
          Friends Premier League (FPL) is not just a cricket tournament, but a true symbol of friendship, unity, and sportsmanship.

Through this league, players and fans not only experience the thrill of cricket but also embrace the values of discipline, teamwork, and brotherhood.

This season is going to be even more special with the introduction of night matches, where the passion of the players and the excitement of the audience will reach new heights.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
