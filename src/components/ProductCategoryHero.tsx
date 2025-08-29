"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, FileText, Calculator, Phone } from 'lucide-react';

interface ProductCategoryHeroProps {
  category?: string;
  title?: string;
  description?: string;
  features?: string[];
  applications?: string[];
}

export default function ProductCategoryHero({
  category = "Curing Compounds",
  title = "Cure & Seal Solutions",
  description = "Single-step curing and sealing compounds that reduce cracking and improve concrete durability. Ideal for new construction and repair applications.",
  features = [
    "Reduces water loss during curing",
    "Improves concrete strength development", 
    "Provides long-term surface protection",
    "DOT approved formulations available"
  ],
  applications = ["New Construction", "Parking Structures", "Bridge Decks", "Industrial Floors"]
}: ProductCategoryHeroProps) {
  
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 pt-24 pb-16 lg:pt-32 lg:pb-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern bg-repeat"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                  {category}
                </Badge>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tight text-gray-900">
                  {title}
                </h1>
                <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Benefits</h3>
                <ul className="space-y-2">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2.5"></div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="focus-ring">
                  Browse Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="focus-ring">
                  <FileText className="mr-2 w-5 h-5" />
                  Download Specs
                </Button>
              </div>

              {/* Quick Links */}
              <div className="flex flex-wrap gap-3 pt-4">
                <Button variant="ghost" size="sm" className="focus-ring">
                  <Calculator className="mr-2 w-4 h-4" />
                  Coverage Calculator
                </Button>
                <Button variant="ghost" size="sm" className="focus-ring">
                  <Phone className="mr-2 w-4 h-4" />
                  Technical Support
                </Button>
              </div>
            </div>

            {/* Applications */}
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Common Applications</h3>
                <div className="grid grid-cols-2 gap-4">
                  {applications.map((application, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-primary rounded-sm"></div>
                      </div>
                      <span className="font-medium text-gray-800 text-sm">{application}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg">
                  <div className="text-2xl font-bold text-primary">15+</div>
                  <div className="text-sm text-gray-600">Product Options</div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg">
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-gray-600">DOT Approvals</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
