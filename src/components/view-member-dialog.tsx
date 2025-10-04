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
import { User, Mail, Phone, Calendar, Briefcase } from 'lucide-react';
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

type ViewMemberDialogProps = {
  member: Member;
  trigger?: React.ReactNode;
};

export function ViewMemberDialog({ member, trigger }: ViewMemberDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            View Details
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Player Details</DialogTitle>
          <DialogDescription>
            Complete information for {member.name}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {/* Avatar Section */}
          <div className="flex justify-center">
            <Avatar className="h-32 w-32">
              <AvatarImage src={member.avatarUrl} alt={member.name} />
              <AvatarFallback className="text-4xl">
                <User className="h-16 w-16" />
              </AvatarFallback>
            </Avatar>
          </div>

          <Separator />

          {/* Details Grid */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <User className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Name</p>
                <p className="text-base font-semibold">{member.name}</p>
              </div>
            </div>

            {member.email && (
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p className="text-base">{member.email}</p>
                </div>
              </div>
            )}

            {member.mobile && (
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Mobile</p>
                  <p className="text-base">{member.mobile}</p>
                </div>
              </div>
            )}

            {member.role && (
              <div className="flex items-start gap-3">
                <Briefcase className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Role</p>
                  <p className="text-base">{member.role}</p>
                </div>
              </div>
            )}

            {member.age && (
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Age</p>
                  <p className="text-base">{member.age} years</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
