/**
 * Policy Page Layout Component
 * Shared layout for policy pages (Privacy, Terms, Shipping, Cancellation)
 */

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import TubelightNavbar from '@/components/TubelightNavbar';
import Footer from '@/components/Footer';
import { ReactNode } from 'react';

interface PolicyPageLayoutProps {
  title: string;
  effectiveDate: string;
  children: ReactNode;
  introText?: string;
}

export function PolicyPageLayout({ 
  title, 
  effectiveDate, 
  children,
  introText 
}: PolicyPageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <a 
        href="#main-content" 
        className="skip-to-content"
        aria-label="Skip to main content"
      >
        Skip to main content
      </a>
      
      <TubelightNavbar />
      
      <main id="main-content" className="pt-24 pb-16 px-4 md:px-6 lg:px-8">
        <div className="container-narrow">
          <Card className="clay elevation-2">
            <CardHeader className="space-y-4">
              <CardTitle className="text-4xl md:text-5xl font-semibold text-foreground">
                {title}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                <strong>Effective Date:</strong> {effectiveDate}
              </p>
            </CardHeader>
            <CardContent className="space-y-8">
              {introText && (
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {introText}
                </p>
              )}
              {children}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}

