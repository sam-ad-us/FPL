
'use client';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';

type Notice = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
};

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await fetch('/api/notices', { cache: 'no-store' });
        const data = await res.json();
        if (data.ok) {
          setNotices(data.notices);
        }
      } catch (e) {
        console.error('Failed to load notices', e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotices();

    // Refresh when tab becomes visible (helps show newly added admin notices)
    const onVisible = () => document.visibilityState === 'visible' && fetchNotices();
    document.addEventListener('visibilitychange', onVisible);
    // Poll periodically to auto-update without manual reload
    const interval = setInterval(fetchNotices, 15000); // 15s

    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-6xl">
            Notice Board
          </h1>
          <p className="mt-6 text-lg text-primary md:text-xl">
            Stay up-to-date with the latest news and announcements from the league.
          </p>
        </motion.div>

        <motion.div 
            className="mt-16 mx-auto max-w-3xl space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            {isLoading ? (
              <div className="flex justify-center items-center py-16">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : notices.length > 0 ? (
              notices.map((notice, index) => (
                <motion.div
                  key={notice._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>{notice.title}</CardTitle>
                      <CardDescription>
                        {format(new Date(notice.createdAt), 'MMMM d, yyyy')}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{notice.content}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-16">No notices have been posted yet. Please check back later.</p>
            )}
        </motion.div>
      </div>
    </div>
  );
}
