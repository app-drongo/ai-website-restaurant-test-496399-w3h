'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChefHat, Star, Clock, MapPin } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    '/api/placeholder/1920/1080',
    '/api/placeholder/1920/1080',
    '/api/placeholder/1920/1080',
  ];

  useEffect(() => {
    setIsVisible(true);

    const imageInterval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(imageInterval);
  }, [heroImages.length]);

  const stats = [
    { icon: Star, value: '4.9', label: 'Rating' },
    { icon: Clock, value: '30min', label: 'Avg Time' },
    { icon: MapPin, value: '3', label: 'Locations' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${image})` }}
            />
            <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          </div>
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-20 animate-bounce">
        <ChefHat className="w-16 h-16 text-primary" />
      </div>
      <div className="absolute bottom-32 right-16 opacity-20 animate-pulse">
        <Star className="w-12 h-12 text-accent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-md border border-primary/20 rounded-full px-6 py-2 mb-8">
            <ChefHat className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary" data-editable="badge">
              Michelin Recommended
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-6 leading-tight">
            <span data-editable="title-line1" className="block">
              Exquisite
            </span>
            <span
              data-editable="title-line2"
              className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse"
            >
              Culinary
            </span>
            <span data-editable="title-line3" className="block">
              Experience
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Discover the perfect harmony of traditional techniques and modern innovation, crafted
              by our award-winning chefs using the finest seasonal ingredients.
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              onClick={() => navigate('/reservations')}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-full shadow-2xl hover:shadow-primary/25 transition-all duration-300 transform hover:scale-105"
            >
              <span data-editable="cta-primary">Reserve Your Table</span>
            </Button>
            <Button
              onClick={() => navigate('/menu')}
              variant="outline"
              size="lg"
              className="border-2 border-primary/30 text-foreground hover:bg-primary/10 px-8 py-6 text-lg font-semibold rounded-full backdrop-blur-md transition-all duration-300 transform hover:scale-105"
            >
              <span data-editable="cta-secondary">Explore Menu</span>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`bg-card/80 backdrop-blur-md border border-border/50 rounded-2xl p-6 transition-all duration-500 transform hover:scale-105 hover:bg-card/90 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div
                  className="text-2xl font-bold text-foreground mb-1"
                  data-editable={`stat-${index}-value`}
                >
                  {stat.value}
                </div>
                <div
                  className="text-sm text-muted-foreground"
                  data-editable={`stat-${index}-label`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-primary scale-125'
                : 'bg-primary/30 hover:bg-primary/60'
            }`}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
