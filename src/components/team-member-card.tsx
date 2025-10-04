
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Button } from './ui/button';
import Link from 'next/link';


type TeamMemberCardProps = {
  name: string;
  role: string;
  slug: string;
  image?: ImagePlaceholder;
};

export function TeamMemberCard({ name, role, slug, image }: TeamMemberCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      className="group"
    >
        <Card className="overflow-hidden text-center">
          <CardContent className="relative p-0 bg-secondary flex items-center justify-center aspect-square">
            <Link href={`/team/${slug}`} className="relative w-full h-full flex items-center justify-center">
              {image && (
                <div className="relative h-4/5 w-4/5">
                  <Image
                    src={image.imageUrl}
                    alt={`Logo of ${name}`}
                    fill
                    className="object-contain transition-transform duration-300 ease-in-out group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
            </Link>
          </CardContent>
          <CardFooter className="flex-col items-center p-4">
            <h3 className="font-headline text-xl font-bold">{name}</h3>
            <p className="text-sm text-primary">{role}</p>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400, damping: 10 }} className="mt-4">
                <Button asChild className='transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-primary/40'>
                    <Link href={`/team/${slug}`}>View Team</Link>
                </Button>
            </motion.div>
          </CardFooter>
        </Card>
    </motion.div>
  );
}
