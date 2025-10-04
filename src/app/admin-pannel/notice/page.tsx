
'use client';

import { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, Loader2 } from 'lucide-react';
import { AddNoticeDialog } from '@/components/add-notice-dialog';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export type Notice = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
};

export default function NoticePage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [noticeToDelete, setNoticeToDelete] = useState<Notice | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  const fetchNotices = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/notices', { cache: 'no-store' });
      const data = await response.json();
      if (data.ok) {
        setNotices(data.notices);
      } else {
        throw new Error(data.error || 'Failed to fetch notices.');
      }
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

  const handleDeleteNotice = async () => {
    if (!noticeToDelete) return;
    try {
      setIsDeleting(true);
      const response = await fetch(`/api/notices?id=${noticeToDelete._id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (response.ok && result.ok) {
        toast({ title: 'Success', description: 'Notice deleted successfully.' });
        fetchNotices();
      } else {
        throw new Error(result.error || 'Failed to delete notice.');
      }
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setIsDeleting(false);
      setNoticeToDelete(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="mb-4 text-2xl font-bold">Notice Board</h1>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Manage Notices</CardTitle>
              <CardDescription>
                Create, update, and publish notices for your users.
              </CardDescription>
            </div>
            <AddNoticeDialog
              isOpen={isDialogOpen}
              onOpenChange={setIsDialogOpen}
              onNoticeAdded={fetchNotices}
            >
              <Button onClick={() => setIsDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Notice
              </Button>
            </AddNoticeDialog>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : notices.length > 0 ? (
            <div className="space-y-4">
              {notices.map(notice => (
                <Card key={notice._id} className="p-4 flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{notice.title}</CardTitle>
                    <CardDescription className="pt-1">{format(new Date(notice.createdAt), 'MMMM d, yyyy')}</CardDescription>
                    <p className="mt-2 text-sm text-muted-foreground">{notice.content}</p>
                  </div>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => setNoticeToDelete(notice)}
                    title="Remove Notice"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No notices have been added yet.</p>
          )}
        </CardContent>
      </Card>
      <AlertDialog open={!!noticeToDelete} onOpenChange={(open) => !open && setNoticeToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "<strong>{noticeToDelete?.title}</strong>".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteNotice} disabled={isDeleting} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isDeleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
