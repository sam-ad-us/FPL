'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function ImageSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-xl overflow-hidden rounded-lg shadow-2xl"
        >
          <Image
            src="https://ik.imagekit.io/2fj5e40ob2/FPL%20img/IMG-20250924-WA0012.jpg?updatedAt=1758730334470"
            alt="Esports tournament with a large crowd"
            width={360}
            height={600}
            className="object-cover"
            data-ai-hint="esports tournament"
          />
        </motion.div>
      </div>
    </section>
  );
}
