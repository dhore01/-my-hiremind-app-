"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Bell, User } from 'lucide-react';
import Button from './ui/Button';

const Topbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-card/80 backdrop-blur-md px-4 sm:px-6 lg:px-8 lg:hidden">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">H</span>
        </div>
        <span className="text-xl font-bold text-foreground tracking-tight">HireMind AI</span>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="relative p-2">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <Menu className="h-6 w-6" />
        </Button>
      </div>
    </header>
  );
};

export default Topbar;
