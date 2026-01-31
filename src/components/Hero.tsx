/**
 * Hero Component
 * Reflect-inspired hero section with calm, roomy design
 */

import { Button } from '@/components/ui/button';
import type { HeroProps } from '@/types/ui';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Hero({
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  image,
}: HeroProps) {
  return (
    <section className="section-spacing">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6 md:space-y-8">
            {subtitle && (
              <p className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wide">
                {subtitle}
              </p>
            )}
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-foreground">
              {title}
            </h1>
            
            {description && (
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
            
            {/* Actions */}
            {(primaryAction || secondaryAction) && (
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                {primaryAction && (
                  <Button
                    size="lg"
                    onClick={primaryAction.onClick}
                    className="group"
                  >
                    {primaryAction.label}
                    {primaryAction.icon || (
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    )}
                  </Button>
                )}
                {secondaryAction && (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={secondaryAction.onClick}
                    className="group"
                  >
                    {secondaryAction.label}
                    {secondaryAction.icon}
                  </Button>
                )}
              </div>
            )}
          </div>
          
          {/* Image */}
          {image && (
            <div className="relative">
              <div className="clay elevation-2 rounded-2xl overflow-hidden">
                <img
                  src={image.src}
                  srcSet={image.srcset}
                  alt={image.alt}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

