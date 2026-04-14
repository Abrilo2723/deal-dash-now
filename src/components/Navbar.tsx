import React from 'react';
import { Search, ShoppingBag, User, LayoutDashboard, Menu, X, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Category } from '../types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface NavbarProps {
  activeCategory: Category | 'All';
  setActiveCategory: (cat: Category | 'All') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setView: (view: 'home' | 'dashboard' | 'submit') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  setView
}) => {
  const categories: (Category | 'All')[] = ['All', 'Electronics', 'Fashion', 'Food', 'Travel', 'Home', 'Health'];

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setView('home')}
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <ShoppingBag className="text-primary-foreground w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tight hidden sm:block">DEALFLARE</span>
        </div>

        {/* Search Bar - Center */}
        <div className="flex-grow max-w-xl relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search for hot deals..."
            className="pl-10 w-full bg-muted/50 focus:bg-background transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setView('submit')} title="Submit a deal" className="hidden sm:flex">
            <LayoutDashboard className="w-5 h-5" />
          </Button>
          
          <Button variant="ghost" size="icon" onClick={() => setView('dashboard')} title="Merchant Dashboard">
            <User className="w-5 h-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">{activeCategory}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {categories.map((cat) => (
                <DropdownMenuItem 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={activeCategory === cat ? 'bg-primary/10 font-bold' : ''}
                >
                  {cat}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="font-bold sm:flex hidden">JOIN FREE</Button>
        </div>
      </div>
      
      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search deals..."
            className="pl-10 w-full bg-muted/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
    </nav>
  );
};