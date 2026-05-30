import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Bell, Search } from 'lucide-react';
import Button from './ui/Button';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-muted-bg">
      <Sidebar />
      
      <div className="lg:pl-72 flex flex-col flex-1">
        {/* Desktop Top-bar */}
        <header className="hidden lg:flex sticky top-0 z-30 h-16 w-full items-center justify-between border-b border-border bg-card/80 backdrop-blur-md px-8">
          <div className="flex-1 max-w-md">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-muted-bg border border-border rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="relative p-2">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
            </Button>
            <div className="h-8 w-px bg-border mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">John Doe</p>
                <p className="text-xs text-muted">Premium Member</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-bold border-2 border-white/10">
                JD
              </div>
            </div>
          </div>
        </header>

        <Topbar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
