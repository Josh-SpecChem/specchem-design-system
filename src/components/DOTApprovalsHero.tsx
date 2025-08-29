"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Shield, 
  Award,
  MapPin,
  FileText,
  CheckCircle,
  Search,
  Download,
  Clock
} from 'lucide-react';

const dotStats = [
  {
    label: "States Covered",
    value: "50",
    description: "Complete nationwide coverage",
    icon: <MapPin className="w-5 h-5" />
  },
  {
    label: "Approved Products", 
    value: "125+",
    description: "DOT-certified solutions",
    icon: <Award className="w-5 h-5" />
  },
  {
    label: "Active Approvals",
    value: "200+", 
    description: "Current state approvals",
    icon: <CheckCircle className="w-5 h-5" />
  },
  {
    label: "Updated Monthly",
    value: "100%",
    description: "Latest approval status",
    icon: <Clock className="w-5 h-5" />
  }
];

const quickLinks = [
  {
    title: "Most Popular States",
    items: ["Texas", "California", "Florida", "New York"],
    description: "High-traffic DOT specifications"
  },
  {
    title: "Recent Updates", 
    items: ["Ohio - Aug 2024", "Michigan - Jul 2024", "Arizona - Jul 2024"],
    description: "Latest approval changes"
  },
  {
    title: "Critical Infrastructure",
    items: ["Bridge Decks", "Highway Overlay", "Airport Runways"],
    description: "High-priority applications"
  }
];

const benefits = [
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Compliance Assured",
    description: "All products meet current DOT specifications"
  },
  {
    icon: <Search className="w-5 h-5" />,
    title: "Easy Discovery",
    description: "Find approved products by state or application"
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Complete Documentation",
    description: "Approval letters and specification details included"
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Always Current",
    description: "Real-time updates from state DOT agencies"
  }
];

export default function DOTApprovalsHero() {
  return (
    <section className="relative bg-gradient-to-b from-green-50 to-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-800 border-green-200">
            DOT Approvals Hub
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            State DOT Approved Products
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Access comprehensive, up-to-date information on state Department of Transportation 
            approved products. Find the right solutions for your infrastructure projects with 
            confidence in regulatory compliance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 focus-ring">
              Browse by State
              <MapPin className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 focus-ring">
              <Download className="mr-2 w-4 h-4" />
              Download Complete List
            </Button>
          </div>
        </div>

        {/* DOT Statistics */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dotStats.map((stat, index) => (
              <Card key={index} className="text-center border-0 shadow-sm bg-white/80">
                <CardContent className="pt-6">
                  <div className="text-green-600 mb-3 flex justify-center">{stat.icon}</div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <h3 className="font-semibold text-gray-900 mb-1">{stat.label}</h3>
                  <p className="text-sm text-gray-600">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Why Use Our DOT Approvals Database?
            </h2>
            <p className="text-gray-600">
              The most comprehensive and current source for DOT approval information
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-green-600 mb-3 flex justify-center">{benefit.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Quick Access
            </h3>
            <p className="text-gray-600">
              Popular searches and recent updates
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {quickLinks.map((section, index) => (
              <Card key={index} className="hover:shadow-md transition-smooth">
                <CardHeader>
                  <CardTitle className="text-lg">{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <Button
                        key={itemIndex}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-left focus-ring"
                      >
                        <ArrowRight className="w-3 h-3 mr-2" />
                        {item}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Notice */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white">
            <CardContent className="text-center py-12">
              <Award className="w-12 h-12 mx-auto mb-4 text-green-100" />
              <h3 className="text-2xl font-bold mb-4">
                Trusted by Infrastructure Professionals
              </h3>
              <p className="text-green-100 mb-6 text-lg">
                Our DOT approvals database is the industry standard for verifying 
                product compliance on critical infrastructure projects nationwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="bg-white text-green-600 hover:bg-gray-100 focus-ring"
                >
                  Start Product Search
                  <Search className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-green-200 text-white hover:bg-green-500 focus-ring"
                >
                  Contact DOT Specialist
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              
              <div className="mt-8 pt-6 border-t border-green-500">
                <p className="text-sm text-green-200">
                  Database updated monthly with the latest DOT specifications and approvals.
                  <br />
                  Contact us for project-specific compliance verification.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
