"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, FileText, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern bg-repeat"></div>
      </div>
      
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                Concrete Construction Chemicals
              </span>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tight text-gray-900">
                Your Concrete{' '}
                <span className="text-primary">Solution</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-2xl">
                Field-tested products, expert support, and application guidance for contractors, distributors, and specifiers.
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 focus-ring text-lg px-8 py-6 h-auto"
              >
                Browse Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 focus-ring text-lg px-8 py-6 h-auto"
              >
                <FileText className="mr-2 w-5 h-5" />
                Find SDS/TDS
              </Button>
            </div>

            {/* Secondary CTA */}
            <div className="pt-4">
              <Button 
                variant="ghost" 
                className="text-primary hover:text-primary/80 hover:bg-primary/5 focus-ring p-0 h-auto text-base"
              >
                <Users className="mr-2 w-5 h-5" />
                Specifier Portal
                <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>U.S. Manufacturing</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>40+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>500+ DOT Approvals</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-48 bg-white/90 rounded-lg shadow-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto flex items-center justify-center">
                      <div className="w-8 h-8 bg-primary rounded"></div>
                    </div>
                    <div className="text-sm font-medium text-gray-600">
                      Jobsite Application
                    </div>
                    <div className="text-xs text-gray-500">
                      Real-world performance
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">98.5%</div>
                <div className="text-xs text-gray-500">On-Time</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 w-32 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">2,000+</div>
                <div className="text-xs text-gray-500">Distributors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
