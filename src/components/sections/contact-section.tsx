'use client';
import { motion } from 'framer-motion';
import { ContactForm } from '@/components/contact-form';

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-20 md:py-32">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-6">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            Have a question, a partnership proposal, or just want to say hi?
            Drop us a line and we'll get back to you as soon as possible.
          </p>
          <div className="mt-8 rounded-lg bg-secondary p-8">
            <h3 className="font-headline text-2xl font-semibold">Contact Info</h3>
            <div className="mt-4 space-y-2 text-muted-foreground">
                <p><strong>Email:</strong> contact@fpl.gg</p>
                <p><strong>Press:</strong> press@fpl.gg</p>
                <p><strong>Location:</strong> Triveniganj, Bihar</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-lg bg-card p-8 shadow-lg"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
