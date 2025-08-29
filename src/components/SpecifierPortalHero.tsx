"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Shield, 
  FileText,
  Calculator,
  Users,
  Award,
  Clock,
  Download,
  Search,
  CheckCircle
} from 'lucide-react';

const specifierTools = [
  {
    id: "spec-generator",
    title: "Specification Generator",
    description: "Create custom specifications tailored to your project requirements",
    icon: <FileText className="w-6 h-6" />,
    features: ["CSI Format", "Custom Parameters", "Export Options"],
    popular: true
  },
  {
    id: "product-selector",
    title: "Product Selection Tool", 
    description: "Find the right product based on performance criteria",
    icon: <Search className="w-6 h-6" />,
    features: ["Performance Filters", "Comparison Charts", "Technical Data"],
    popular: true
  },
  {
    id: "submittal-builder",
    title: "Submittal Builder",
    description: "Generate complete submittals with all required documentation",
    icon: <Award className="w-6 h-6" />,
    features: ["Auto-Generated", "Compliance Verified", "Professional Format"],
    popular: false
  },
  {
    id: "performance-calculator",
    title: "Performance Calculator",
    description: "Calculate expected performance metrics for your application",
    icon: <Calculator className="w-6 h-6" />,
    features: ["Life Cycle Analysis", "Cost Modeling", "ROI Calculations"],
    popular: false
  }
];

const quickAccess = [
  {
    title: "Standard Specifications",
    description: "Pre-written specs for common applications",
    count: "150+ specs",
    link: "#"
  },
  {
    title: "DOT Approvals Database",
    description: "State-by-state approval listings",
    count: "All 50 states",
    link: "#"
  },
  {
    title: "Technical Data Sheets",
    description: "Complete product documentation",
    count: "200+ products",
    link: "#"
  },
  {
    title: "Application Guides",
    description: "Step-by-step installation procedures",
    count: "75+ guides",
    link: "#"
  }
];

const benefits = [
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Save Time",
    description: "Reduce specification writing time by 75%"
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Ensure Compliance",
    description: "All specs meet current industry standards"
  },
  {
    icon: <CheckCircle className="w-5 h-5" />,
    title: "Reduce Risk",
    description: "Pre-verified product compatibility and performance"
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Expert Support",
    description: "Direct access to technical specialists"
  }
];

export default function SpecifierPortalHero() {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 to-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 border-blue-200">
            Specifier Portal
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Professional Specification Tools
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Streamline your specification process with professional-grade tools designed for 
            architects, engineers, and specifiers. Create accurate, compliant specifications 
            in minutes, not hours.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 focus-ring">
              Access Specification Tools
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 focus-ring">
              Request Portal Access
              <Users className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-0 shadow-sm bg-white/80">
                <CardContent className="pt-6">
                  <div className="text-blue-600 mb-3 flex justify-center">{benefit.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Tools Grid */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Professional Specification Tools
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Access our comprehensive suite of tools designed to streamline your 
              specification workflow and ensure project success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {specifierTools.map((tool) => (
              <Card key={tool.id} className="group cursor-pointer hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="text-blue-600 group-hover:text-blue-700 transition-smooth">
                      {tool.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="group-hover:text-blue-600 transition-smooth">
                          {tool.title}
                        </CardTitle>
                        {tool.popular && (
                          <Badge className="bg-orange-100 text-orange-800 text-xs">Popular</Badge>
                        )}
                      </div>
                      <CardDescription>{tool.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">Key Features:</div>
                    <div className="flex flex-wrap gap-1">
                      {tool.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-blue-600 group-hover:text-white transition-smooth focus-ring"
                  >
                    Launch Tool
                    <ArrowRight className="ml-2 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Access Resources */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Quick Access Resources
            </h3>
            <p className="text-gray-600">
              Frequently used resources for immediate access
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickAccess.map((resource, index) => (
              <Card key={index} className="hover:shadow-md transition-smooth cursor-pointer">
                <CardContent className="p-6 text-center">
                  <h4 className="font-semibold text-gray-900 mb-2">{resource.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
                  <Badge variant="outline" className="text-blue-600 border-blue-200 mb-3">
                    {resource.count}
                  </Badge>
                  <Button size="sm" variant="outline" className="w-full focus-ring">
                    Access Now
                    <ArrowRight className="ml-1 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Portal Access CTA */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="text-center py-12">
              <Shield className="w-12 h-12 mx-auto mb-4 text-blue-100" />
              <h3 className="text-2xl font-bold mb-4">
                Ready to Streamline Your Specifications?
              </h3>
              <p className="text-blue-100 mb-6 text-lg">
                Join thousands of professionals who rely on SpecChem&apos;s specification tools 
                to deliver accurate, compliant project documentation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="bg-white text-blue-600 hover:bg-gray-100 focus-ring"
                >
                  Request Portal Access
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-blue-200 text-white hover:bg-blue-500 focus-ring"
                >
                  <Download className="mr-2 w-4 h-4" />
                  Download Capabilities Guide
                </Button>
              </div>
              
              <div className="mt-8 pt-6 border-t border-blue-500">
                <p className="text-sm text-blue-200">
                  Portal access includes technical support, training materials, and regular updates.
                  <br />
                  Contact our team for enterprise licensing options.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
