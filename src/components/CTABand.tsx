"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageSquare, Mail } from 'lucide-react';

export default function CTABand() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-primary to-primary/90">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Get expert guidance for your next project. Our technical team is here to help 
              you choose the right products and application methods.
            </p>
          </div>

          {/* Two-Lane CTAs */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Talk to Expert */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Talk to an Expert
              </h3>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Get immediate technical support and product recommendations
              </p>
              <Button 
                variant="secondary" 
                size="lg" 
                className="w-full bg-white text-primary hover:bg-gray-50 focus-ring"
              >
                Contact Technical Team
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* Email Submittal */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Email Me This Submittal
              </h3>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Get product specifications and documentation sent to your inbox
              </p>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full border-white text-white hover:bg-white hover:text-primary focus-ring"
              >
                Send Documentation
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-primary-foreground/70 text-sm">
              No account required • Fast response guaranteed • Expert guidance included
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
