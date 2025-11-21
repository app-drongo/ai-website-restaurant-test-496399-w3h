'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, Utensils } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Home', route: '#hero' },
    { label: 'Menu', route: '#restaurant-menu' },
  ];

  const handleNavClick = (route: string) => {
    navigate(route);
    setIsOpen(false);
  };

  return (
    <section id="navigation" className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`
          transition-all duration-500 ease-in-out
          ${
            isScrolled
              ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg'
              : 'bg-transparent'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => handleNavClick('#hero')}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Utensils className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="absolute -inset-1 bg-primary/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold text-foreground">
                  <span data-editable="restaurantName">Saveur</span>
                </h1>
                <p className="text-xs text-muted-foreground -mt-1">
                  <span data-editable="restaurantTagline">Fine Dining</span>
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.route)}
                  className="
                    relative px-6 py-2 text-foreground hover:text-primary
                    hover:bg-accent/50 rounded-lg transition-all duration-300
                    font-medium text-sm lg:text-base
                    group overflow-hidden
                  "
                >
                  <span className="relative z-10" data-editable={`nav${item.label}`}>
                    {item.label}
                  </span>
                  <div
                    className="
                    absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10
                    transform scale-x-0 group-hover:scale-x-100
                    transition-transform duration-300 origin-left
                  "
                  />
                </Button>
              ))}

              {/* CTA Button */}
              <Button
                onClick={() => handleNavClick('#restaurant-menu')}
                className="
                  ml-4 bg-primary text-primary-foreground
                  hover:bg-primary/90 hover:scale-105
                  transition-all duration-300
                  px-6 py-2 rounded-lg font-medium
                  shadow-lg hover:shadow-xl
                  relative overflow-hidden group
                "
              >
                <span className="relative z-10" data-editable="ctaText">
                  View Menu
                </span>
                <div
                  className="
                  absolute inset-0 bg-gradient-to-r from-accent to-primary
                  transform scale-x-0 group-hover:scale-x-100
                  transition-transform duration-300 origin-left
                "
                />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-10 h-10 hover:bg-accent/50 rounded-lg transition-colors duration-300"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-6">
                <Menu
                  className={`
                    absolute inset-0 w-6 h-6 text-foreground
                    transition-all duration-300 transform
                    ${isOpen ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'}
                  `}
                />
                <X
                  className={`
                    absolute inset-0 w-6 h-6 text-foreground
                    transition-all duration-300 transform
                    ${isOpen ? 'rotate-0 opacity-100' : '-rotate-180 opacity-0'}
                  `}
                />
              </div>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            md:hidden overflow-hidden transition-all duration-500 ease-in-out
            ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="bg-card/95 backdrop-blur-md border-t border-border">
            <div className="px-4 py-6 space-y-3">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.route)}
                  className="
                    w-full justify-start text-left px-4 py-3
                    text-card-foreground hover:text-primary
                    hover:bg-accent/50 rounded-lg
                    transition-all duration-300 font-medium
                    transform hover:translate-x-2
                  "
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <span data-editable={`navMobile${item.label}`}>{item.label}</span>
                </Button>
              ))}

              <div className="pt-4 border-t border-border">
                <Button
                  onClick={() => handleNavClick('#restaurant-menu')}
                  className="
                    w-full bg-primary text-primary-foreground
                    hover:bg-primary/90 hover:scale-105
                    transition-all duration-300 py-3 rounded-lg
                    font-medium shadow-lg hover:shadow-xl
                  "
                >
                  <span data-editable="ctaTextMobile">View Menu</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
