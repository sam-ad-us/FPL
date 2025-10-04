
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Check, X } from 'lucide-react';

type Request = {
  id: number;
  teamName: string;
  captainName: string;
  captainEmail: string;
};

const initialRequests: Request[] = [
  { id: 1, teamName: 'Warriors FC', captainName: 'John Doe', captainEmail: 'john.doe@example.com' },
  { id: 2, teamName: 'Titans United', captainName: 'Jane Smith', captainEmail: 'jane.smith@example.com' },
  { id: 3, teamName: 'Phoenix Rising', captainName: 'Sam Wilson', captainEmail: 'sam.wilson@example.com' },
];

export default function RequestsPage() {
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const { toast } = useToast();

  const handleApprove = (requestId: number) => {
    const request = requests.find(r => r.id === requestId);
    if (request) {
      toast({
        title: 'Request Approved',
        description: `Team "${request.teamName}" has been approved.`,
      });
      setRequests(prev => prev.filter(r => r.id !== requestId));
    }
  };

  const handleDeny = (requestId: number) => {
    const request = requests.find(r => r.id === requestId);
    if (request) {
        toast({
            title: 'Request Denied',
            description: `Team "${request.teamName}" has been denied.`,
            variant: 'destructive',
        });
        setRequests(prev => prev.filter(r => r.id !== requestId));
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="mb-4 text-2xl font-bold">Registration Requests</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Requests</CardTitle>
          <CardDescription>
            Approve or deny team registration requests.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {requests.length > 0 ? (
            <div className="space-y-4">
              {requests.map((request, index) => (
                <div key={request.id}>
                  <div className="flex items-center justify-between p-2">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{request.teamName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{request.teamName}</p>
                        <p className="text-sm text-muted-foreground">
                          {request.captainName} ({request.captainEmail})
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200" onClick={() => handleApprove(request.id)}>
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDeny(request.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {index < requests.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-muted-foreground">No pending requests.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
