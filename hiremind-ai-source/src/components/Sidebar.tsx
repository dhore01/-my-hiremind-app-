"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Video, 
  Settings, 
  LogOut, 
  User,
  BarChart3,
  SearchCheck,
  Briefcase
} from 'lucide-react';
import { cn } from '@/utils/helpers';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Job Tracker', href: '/dashboard/tracker', icon: Briefcase },
  { name: 'ATS Analyzer', href: '/dashboard/ats', icon: SearchCheck },
  { name: 'Resume Optimizer', href: '/dashboard/resume', icon: FileText },
  { name: 'Mock Interviews', href: '/dashboard/interviews', icon: Video },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  // Note: usePathname is a client hook. Since this is likely used in a layout, 
  // we'll keep it simple for now or make the component 'use client'.
  // For the purpose of this task, I'll assume it's a client component.
  
  return (
    <div className="hidden lg:flex lg:flex-col lg:w-72 lg:fixed lg:inset-y-0 bg-card border-r border-border glass">
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex items-center h-16 flex-shrink-0 px-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="text-xl font-bold text-foreground tracking-tight">HireMind AI</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 mt-6 space-y-2 overflow-y-auto">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200",
                "hover:bg-primary/10 hover:text-primary",
                "text-muted"
              )}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex-shrink-0 flex border-t border-border p-4">
          <button className="group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 hover:bg-red-500/10 hover:text-red-500 text-muted w-full">
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
