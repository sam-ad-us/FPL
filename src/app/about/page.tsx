
'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ImageSection } from '@/components/sections/image-section';

export default function AboutPage() {
  return (
    <>
      <div className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-6xl">
              About FRIENDS PREMIER LEAGUE
            </h1>
            <p className="mt-6 text-lg text-primary md:text-xl">
              Our Journey to the Top
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-16 max-w-4xl space-y-8 text-lg text-muted-foreground"
          >
            <p>
            Friends Premier League (FPL) is not just a cricket tournament, but a true symbol of friendship, unity, and sportsmanship.

            </p>
            <p>
              
Through this league, players and fans not only experience the thrill of cricket but also embrace the values of discipline, teamwork, and brotherhood.

            </p>
            <p>
            This season is going to be even more special with the introduction of night matches, where the passion of the players and the excitement of the audience will reach new heights.
            </p>
          </motion.div>
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border bg-muted">
                <Image
                  src="https://ik.imagekit.io/fplofficial01/old%20FLP%20Imgs/IMG-20250924-WA0016.jpg?updatedAt=1759067342323"
                  alt="Friends Premier League action photo 1"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border bg-muted">
                <Image
                  src="https://ik.imagekit.io/fplofficial01/old%20FLP%20Imgs/IMG-20250924-WA0013.jpg?updatedAt=1759067342722"
                  alt="Friends Premier League action photo 2"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ImageSection />
    </>
  );
}
