
'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Player } from '@/lib/team-rosters';
import { User } from 'lucide-react';
import { motion } from 'framer-motion';

export function PlayerCard({ name, role, avatarUrl }: Player) {
  return (
    <motion.div
        whileHover={{ y: -5, scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300 }}
    >
        <Card className="text-center overflow-hidden transition-all duration-300 ease-in-out hover:shadow-primary/20 hover:shadow-lg">
            <CardContent className="p-6 flex flex-col items-center">
                <Avatar className="h-24 w-24 mb-4 border-4 border-primary/20">
                    <AvatarImage src={avatarUrl} alt={name} />
                    <AvatarFallback>
                        <User className="h-12 w-12 text-muted-foreground" />
                    </AvatarFallback>
                </Avatar>
                <h3 className="font-headline text-xl font-bold">{name}</h3>
                <p className="text-sm text-primary">{role}</p>
            </CardContent>
        </Card>
    </motion.div>
  );
}
