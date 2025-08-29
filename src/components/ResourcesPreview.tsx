"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, FileText, Calculator, Book, CheckCircle } from 'lucide-react';
import { resourceContent } from '@/lib/fixtures';

const iconMap = {
  'Tool': Calculator,
  'Guide': Book, 
  'Reference': FileText,
  'Template': CheckCircle
};

export default function ResourcesPreview() {
  const featuredResources = resourceContent.filter(resource => resource.featured).slice(0, 3);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            SpecPros Resources
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Tools & Resources for Pros
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get the technical resources you need to succeed. From calculators to compliance guides, 
            we provide the tools that make your job easier.
          </p>
        </div>

        {/* Featured Resources */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="grid md:grid-cols-3 gap-8">
            {featuredResources.map((resource) => {
              const IconComponent = iconMap[resource.type as keyof typeof iconMap] || FileText;
              
              return (
                <Card key={resource.id} className="group hover:shadow-lg transition-smooth border-0 shadow-md">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-smooth">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex flex-wrap justify-center gap-1 mb-3">
                      {resource.audience.map((audience) => (
                        <Badge key={audience} variant="outline" className="text-xs">
                          {audience}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                      {resource.title}
                    </CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 text-center">
                    <Button className="w-full focus-ring group-hover:bg-primary/90 transition-smooth">
                      Access {resource.type}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Resource Categories */}
        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Browse by Category
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Calculators', 'Specifications', 'Technical', 'Compliance', 'Documentation'].map((category) => (
              <Button
                key={category}
                variant="outline"
                className="h-auto py-4 px-4 flex flex-col items-center gap-2 hover:bg-primary/5 hover:border-primary/20 focus-ring"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-primary rounded-sm"></div>
                </div>
                <span className="text-sm font-medium">{category}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-center">
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <Button variant="ghost" className="focus-ring">
              <Calculator className="mr-2 w-4 h-4" />
              Coverage Calculator
            </Button>
            <Button variant="ghost" className="focus-ring">
              <FileText className="mr-2 w-4 h-4" />
              Specification Guide
            </Button>
            <Button variant="ghost" className="focus-ring">
              <CheckCircle className="mr-2 w-4 h-4" />
              Troubleshooting Guide
            </Button>
          </div>
          
          <Button size="lg" variant="outline" className="border-2 focus-ring">
            Explore All Resources
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
