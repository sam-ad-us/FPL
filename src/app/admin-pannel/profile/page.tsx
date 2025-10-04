
'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload, User, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
    const [name, setName] = useState('Admin');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [fileToUpload, setFileToUpload] = useState<File | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [removeImage, setRemoveImage] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    // Load current profile
    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch('/api/profile', { cache: 'no-store' });
                const data = await res.json();
                if (data?.ok && data.profile) {
                    setName(data.profile.name ?? 'Admin');
                    setImagePreview(data.profile.avatarUrl ?? null);
                }
            } catch (e) {
                console.error(e);
            }
        };
        load();
    }, []);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
                setFileToUpload(file);
                setRemoveImage(false);
                toast({
                    title: 'Image Selected',
                    description: 'Click "Save changes" to apply the new profile picture.',
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setImagePreview(null);
        setFileToUpload(null);
        setRemoveImage(true);
        if(fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        toast({
            title: "Image Removed",
            description: "The profile picture will be removed upon saving.",
        });
    }

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSaving(true);
            const form = new FormData();
            form.append('name', name);
            form.append('removeImage', String(removeImage));
            if (fileToUpload && !removeImage) {
                form.append('file', fileToUpload);
            }

            const res = await fetch('/api/profile', {
                method: 'POST',
                body: form,
            });
            const data = await res.json();
            if (data?.ok) {
                setName(data.profile?.name ?? 'Admin');
                setImagePreview(data.profile?.avatarUrl ?? null);
                setFileToUpload(null);
                setRemoveImage(false);
                if (fileInputRef.current) fileInputRef.current.value = '';
                toast({ title: 'Profile Updated', description: 'Your changes have been saved successfully.' });
            } else {
                throw new Error(data?.error || 'Failed to update');
            }
        } catch (err: any) {
            toast({ title: 'Update failed', description: err?.message ?? 'Unknown error', variant: 'destructive' });
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        // Reset to original state if needed
        setName('Admin');
        setImagePreview(null);
        setFileToUpload(null);
        setRemoveImage(false);
        toast({
            title: 'Changes Canceled',
            description: 'Your profile information has not been changed.',
            variant: 'destructive'
        });
    }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold mb-4">Admin Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>
            View and edit your administrator profile information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-6">
            <div className="space-y-2">
                <Label>Profile Picture</Label>
                <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={imagePreview ?? undefined} alt="Admin profile picture" />
                        <AvatarFallback><User className="h-10 w-10" /></AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2">
                        <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Picture
                        </Button>
                        <Button type="button" variant="ghost" className="text-destructive" onClick={handleRemoveImage} disabled={!imagePreview}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Remove
                        </Button>
                        <Input
                            type="file"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            accept="image/png, image/jpeg, image/webp"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
                <Button type="submit" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save changes'}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

