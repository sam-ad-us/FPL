
'use client';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons/logo';
import {
  LayoutDashboard,
  BarChart,
  Bell,
  GitPullRequest,
  User,
  Settings,
  Shield,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/admin-pannel', icon: <LayoutDashboard />, label: 'Dashboard' },
    { href: '/admin-pannel/analysis', icon: <BarChart />, label: 'Analysis' },
    { href: '/admin-pannel/notice', icon: <Bell />, label: 'Notice' },
    { href: '/admin-pannel/requests', icon: <GitPullRequest />, label: 'Requests' },
    { href: '/admin-pannel/fpl-teams', icon: <Shield />, label: 'FPL Teams' },
    { href: '/admin-pannel/profile', icon: <User />, label: 'Profile' },
    { href: '/admin-pannel/settings', icon: <Settings />, label: 'Settings' },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8" />
              <span className="font-headline text-xl font-bold">FPL Admin</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                  >
                    <Link href={item.href}>
                        {item.icon}
                        <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Link href="/admin-pannel/profile" className="flex items-center gap-2 p-2 rounded-md hover:bg-sidebar-accent">
              <Avatar className="h-8 w-8">
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm">
                  <span className="font-semibold text-sidebar-foreground">Admin</span>
                  <span className="text-xs text-sidebar-foreground/70">pwscout1045@gmail.com</span>
              </div>
            </Link>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 overflow-y-auto bg-gray-50">{children}</main>
      </div>
    </SidebarProvider>
  );
}
