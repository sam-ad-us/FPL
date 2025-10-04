'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Briefcase, Calendar } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export type Member = {
  id?: number;
  _id?: string;
  name: string;
  mobile?: string;
  email?: string;
  role?: string;
  age?: number;
  avatarUrl?: string;
};

type PublicMemberViewDialogProps = {
  member: Member;
  trigger?: React.ReactNode;
};

export function PublicMemberViewDialog({ member, trigger }: PublicMemberViewDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="secondary" size="sm">
            Public View
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>Player Profile</DialogTitle>
          <DialogDescription>
            Public information for {member.name}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4">
            <Avatar className="h-40 w-40 border-4 border-primary/10">
              <AvatarImage src={member.avatarUrl} alt={member.name} />
              <AvatarFallback className="text-5xl">
                <User className="h-20 w-20" />
              </AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h3 className="text-2xl font-bold">{member.name}</h3>
              {member.role && (
                <p className="text-lg text-muted-foreground mt-1">{member.role}</p>
              )}
            </div>
          </div>

          <Separator />

          {/* Public Details */}
          <div className="space-y-4">
            {member.role && (
              <div className="flex items-center gap-3 justify-center">
                <Briefcase className="h-5 w-5 text-primary" />
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground">Position</p>
                  <p className="text-base font-semibold">{member.role}</p>
                </div>
              </div>
            )}

            {member.age && (
              <div className="flex items-center gap-3 justify-center">
                <Calendar className="h-5 w-5 text-primary" />
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground">Age</p>
                  <p className="text-base font-semibold">{member.age} years</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
