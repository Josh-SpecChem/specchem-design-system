"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  CheckCircle, 
  Calculator,
  FileText,
  Users,
  Clock,
  Target
} from 'lucide-react';

const applicationTypes = [
  {
    id: "bridge-decks",
    title: "Bridge Decks",
    description: "Critical infrastructure requiring DOT-approved solutions",
    complexity: "High",
    timeline: "3-7 days",
    requirements: ["DOT Approval", "Weather Resistant", "Fast Cure"],
    popular: true
  },
  {
    id: "parking-structures", 
    title: "Parking Structures",
    description: "Multi-level structures with traffic loading considerations",
    complexity: "Medium",
    timeline: "2-5 days",
    requirements: ["Chloride Resistant", "Slip Resistant", "Durable"],
    popular: true
  },
  {
    id: "industrial-floors",
    title: "Industrial Floors",
    description: "Heavy-duty applications requiring chemical resistance",
    complexity: "Medium",
    timeline: "1-3 days", 
    requirements: ["Chemical Resistant", "Heavy Traffic", "Low Maintenance"],
    popular: false
  },
  {
    id: "sidewalks-pathways",
    title: "Sidewalks & Pathways",
    description: "Pedestrian areas focused on aesthetics and safety",
    complexity: "Low",
    timeline: "1-2 days",
    requirements: ["Slip Resistant", "UV Stable", "Easy Application"],
    popular: true
  },
  {
    id: "highway-construction",
    title: "Highway Construction",
    description: "Large-scale roadway projects with strict specifications",
    complexity: "High", 
    timeline: "5-14 days",
    requirements: ["DOT Specification", "Fast Traffic Return", "Weather Resistant"],
    popular: false
  },
  {
    id: "precast-concrete",
    title: "Precast Elements",
    description: "Manufacturing environments with controlled conditions",
    complexity: "Low",
    timeline: "4-8 hours",
    requirements: ["Fast Cure", "Form Release", "Quality Finish"],
    popular: false
  }
];

const benefits = [
  {
    icon: <CheckCircle className="w-5 h-5" />,
    title: "Simplified Selection",
    description: "Step-by-step guidance eliminates guesswork"
  },
  {
    icon: <Calculator className="w-5 h-5" />,
    title: "Accurate Estimates", 
    description: "Built-in calculators for materials and labor"
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Complete Documentation",
    description: "All specs, data sheets, and approvals included"
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Expert Support",
    description: "Direct access to technical specialists"
  }
];

export default function ApplicationCenterHero() {
  return (
    <section className="relative bg-gradient-to-b from-primary/5 to-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Application Center
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Find the Right Solution for Your Project
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Our Application Center guides you through product selection, specifications, 
            and installation requirements. Get expert recommendations based on your 
            specific project needs and conditions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 focus-ring">
              Start Application Guide
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 focus-ring">
              Contact Application Expert
              <Users className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-0 shadow-sm bg-white/50">
                <CardContent className="pt-6">
                  <div className="text-primary mb-3 flex justify-center">{benefit.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Application Types */}
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose Your Application Type
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Select your project type to get customized product recommendations, 
              specifications, and step-by-step application guidance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applicationTypes.map((type) => (
              <Card key={type.id} className="group cursor-pointer hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex flex-wrap gap-1">
                      {type.popular && (
                        <Badge className="bg-orange-100 text-orange-800 text-xs">Popular</Badge>
                      )}
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          type.complexity === 'High' ? 'border-red-200 text-red-700' :
                          type.complexity === 'Medium' ? 'border-yellow-200 text-yellow-700' :
                          'border-green-200 text-green-700'
                        }`}
                      >
                        {type.complexity} Complexity
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-smooth">
                    {type.title}
                  </CardTitle>
                  <CardDescription>{type.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Timeline */}
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Timeline: </span>
                    <span className="font-medium">{type.timeline}</span>
                  </div>

                  {/* Requirements */}
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Key Requirements:</div>
                    <div className="flex flex-wrap gap-1">
                      {type.requirements.slice(0, 2).map((req, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {req}
                        </Badge>
                      ))}
                      {type.requirements.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{type.requirements.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-white transition-smooth focus-ring"
                  >
                    Get Application Guide
                    <ArrowRight className="ml-2 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto text-center mt-16">
          <Card className="bg-gradient-to-r from-gray-50 to-white border-2">
            <CardContent className="py-12">
              <Target className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Not Sure Where to Start?
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Our application experts can help you identify the best solution 
                for your specific project requirements and conditions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="focus-ring">
                  Talk to Application Expert
                  <Users className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="focus-ring">
                  Download Selection Guide
                  <FileText className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
