'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const navigate = useSmartNavigation();

  const quickLinks = [
    { label: 'Menu', href: '/menu' },
    { label: 'Reservations', href: '/reservations' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Events', href: '/events' },
    { label: 'Gift Cards', href: '/gift-cards' },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      content: '123 Culinary Street, Gourmet District, NY 10001',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'hello@elegantbistro.com',
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Mon-Sun: 5:00 PM - 11:00 PM',
    },
  ];

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-primary mb-2">
                <span data-editable="restaurantName">Elegant Bistro</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                <span data-editable="footerDescription">
                  Experience culinary excellence in an atmosphere of refined elegance. Where every
                  meal is a celebration of flavor and artistry.
                </span>
              </p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="icon"
                  className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                  onClick={() => window.open(social.href, '_blank')}
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-foreground">
              <span data-editable="quickLinksTitle">Quick Links</span>
            </h4>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => navigate(link.href)}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200 text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-semibold mb-6 text-foreground">
              <span data-editable="contactTitle">Contact Information</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <info.icon className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium text-foreground mb-1">
                      <span data-editable={`contact${info.title}`}>{info.title}</span>
                    </h5>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <span data-editable={`contact${info.title}Content`}>{info.content}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-muted rounded-xl p-8 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold mb-3 text-foreground">
              <span data-editable="newsletterTitle">Stay Updated</span>
            </h4>
            <p className="text-muted-foreground mb-6">
              <span data-editable="newsletterDescription">
                Subscribe to our newsletter for exclusive offers, seasonal menu updates, and special
                events.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            <span data-editable="copyright">© 2024 Elegant Bistro. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <button
              onClick={() => navigate('/privacy')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigate('/terms')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Terms of Service
            </button>
            <button
              onClick={() => navigate('/accessibility')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Accessibility
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
