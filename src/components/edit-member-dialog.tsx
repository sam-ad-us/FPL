
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Member } from '@/app/admin-pannel/fpl-teams/[slug]/edit/page';
import { Pencil, Upload, Trash2, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

type EditMemberDialogProps = {
  member: Member;
  onSave: (updatedMember: Member) => void;
};

export function EditMemberDialog({ member, onSave }: EditMemberDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<Member>>(member);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setFormData(member);
      setImagePreview(member.avatarUrl || null);
    }
  }, [isOpen, member]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value ? parseInt(value, 10) : '') : value,
    }));
  };

  const handleRoleChange = (value: string) => {
    setFormData(prev => ({ ...prev, role: value }));
  };

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      
      // Show preview immediately
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      // Upload to ImageKit
      const formData = new FormData();
      formData.append('file', file);
      formData.append('memberName', member.name);

      const res = await fetch('/api/upload-member-avatar', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.ok && data.url) {
        setFormData(prev => ({ ...prev, avatarUrl: data.url }));
        setImagePreview(data.url);
        toast({
          title: 'Image uploaded',
          description: 'Avatar uploaded successfully to ImageKit.',
        });
      } else {
        throw new Error(data.error || 'Upload failed');
      }
    } catch (err: any) {
      toast({
        title: 'Upload failed',
        description: err?.message ?? 'Failed to upload image',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setFormData(prev => ({ ...prev, avatarUrl: undefined }));
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
    toast({
        title: "Image Removed",
        description: "The profile picture will be removed upon saving.",
    });
  }

  const handleSave = () => {
    onSave({ ...member, ...formData });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
            <Pencil className="mr-2 h-4 w-4" />
            Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Member: {member.name}</DialogTitle>
          <DialogDescription>
            Make changes to the player's details here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Avatar</Label>
                <div className="col-span-3 flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={imagePreview ?? undefined} alt={formData.name} />
                        <AvatarFallback><User className="h-8 w-8" /></AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2">
                        <Button type="button" size="sm" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                            <Upload className="mr-2 h-4 w-4" />
                            {isUploading ? 'Uploading...' : 'Upload'}
                        </Button>
                        <Button type="button" size="sm" variant="destructive" onClick={handleRemoveImage} disabled={!imagePreview || isUploading}>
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
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="avatarUrl" className="text-right">
                  Avatar URL
                </Label>
                <Input
                  id="avatarUrl"
                  name="avatarUrl"
                  placeholder="https://..."
                  value={formData.avatarUrl || ''}
                  onChange={(e) => {
                    const url = e.target.value;
                    setFormData(prev => ({ ...prev, avatarUrl: url }));
                    setImagePreview(url || null);
                  }}
                  className="col-span-3"
                />
            </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name || ''}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="mobile" className="text-right">
              Mobile No.
            </Label>
            <Input
              id="mobile"
              name="mobile"
              value={formData.mobile || ''}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email || ''}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">
              Role
            </Label>
            <Select value={formData.role || ''} onValueChange={handleRoleChange}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Captain">Captain</SelectItem>
                <SelectItem value="Batsmen">Batsmen</SelectItem>
                <SelectItem value="Bowlers">Bowlers</SelectItem>
                <SelectItem value="Wicketkeeper">Wicketkeeper</SelectItem>
                <SelectItem value="Fielders">Fielders</SelectItem>
                <SelectItem value="Player">Player</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="age" className="text-right">
              Age
            </Label>
            <Input
              id="age"
              name="age"
              type="number"
              value={formData.age || ''}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button type="button" onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
