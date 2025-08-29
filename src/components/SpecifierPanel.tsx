"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, CheckCircle, Package, ArrowRight } from 'lucide-react';

const specifierResources = [
  {
    icon: FileText,
    title: "3-Part CSI Specs",
    description: "Ready-to-use specification language for architects and engineers",
    features: ["MasterFormat compliant", "Performance requirements", "Installation procedures"],
    cta: "Browse Specs"
  },
  {
    icon: CheckCircle,
    title: "VOC/DOT Acceptance",
    description: "Compliance verification tool for state and federal requirements",
    features: ["State-by-state VOC limits", "DOT approval database", "Compliance certificates"],
    cta: "Check Compliance"
  },
  {
    icon: Package,
    title: "Document Bundles",
    description: "Complete submittal packages for streamlined project approval",
    features: ["SDS/TDS packages", "Test reports", "Installation guides"],
    cta: "Download Bundle"
  }
];

export default function SpecifierPanel() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            For Specifiers & DOT
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Specification Quick-Start
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get immediate access to specification tools, compliance verification, 
            and complete documentation packages. Reduce project delays with our specifier resources.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {specifierResources.map((resource, index) => {
            const IconComponent = resource.icon;
            return (
              <Card key={index} className="h-full hover:shadow-lg transition-smooth border-0 shadow-md">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{resource.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  {/* Features List */}
                  <ul className="space-y-2 mb-6">
                    {resource.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button className="w-full focus-ring">
                    {resource.cta}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Quick Links */}
        <div className="text-center mt-12">
          <div className="inline-flex flex-wrap gap-4 justify-center">
            <Button variant="outline" className="focus-ring">
              <FileText className="mr-2 w-4 h-4" />
              CAD Details
            </Button>
            <Button variant="outline" className="focus-ring">
              <CheckCircle className="mr-2 w-4 h-4" />
              Test Reports
            </Button>
            <Button variant="outline" className="focus-ring">
              <Package className="mr-2 w-4 h-4" />
              BIM Objects
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Need a custom specification? 
            <Button variant="link" className="p-0 h-auto ml-1 text-sm focus-ring">
              Contact our specification team
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
}
