"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar,
  MapPin,
  Users,
  Award,
  Lightbulb,
  Target,
  TrendingUp,
  Building,
  Globe,
  ArrowRight,
  CheckCircle,
  Star,
  Zap
} from 'lucide-react';

const milestones = [
  {
    year: "1979",
    title: "Founded in Cleveland",
    description: "SpecChem established as a specialty chemical supplier for construction industry",
    icon: Building,
    impact: "First products launched"
  },
  {
    year: "1985",
    title: "First Major Innovation",
    description: "Developed breakthrough structural glazing compounds for high-rise construction",
    icon: Lightbulb,
    impact: "Industry recognition"
  },
  {
    year: "1992",
    title: "National Expansion",
    description: "Opened distribution centers across North America to serve growing demand",
    icon: Globe,
    impact: "Coast-to-coast presence"
  },
  {
    year: "1998",
    title: "DOT Partnerships",
    description: "Became preferred supplier for state departments of transportation",
    icon: Award,
    impact: "Government certifications"
  },
  {
    year: "2005",
    title: "International Growth",
    description: "Expanded operations to serve infrastructure projects worldwide",
    icon: TrendingUp,
    impact: "Global footprint established"
  },
  {
    year: "2012",
    title: "SpecMasters Launch",
    description: "Introduced comprehensive training and certification program",
    icon: Users,
    impact: "12,000+ professionals trained"
  },
  {
    year: "2018",
    title: "Sustainability Initiative",
    description: "Committed to environmental responsibility and sustainable practices",
    icon: Target,
    impact: "Carbon neutral by 2030"
  },
  {
    year: "2024",
    title: "Digital Transformation",
    description: "Launched next-generation digital tools and customer portal",
    icon: Zap,
    impact: "Enhanced customer experience"
  }
];

const companyPrinciples = [
  {
    title: "Engineering Excellence",
    description: "We collaborate with leading engineers and architects to develop solutions that exceed industry standards and expectations.",
    icon: Award,
    examples: ["Partnership with major engineering firms", "Continuous R&D investment", "Advanced testing facilities"]
  },
  {
    title: "Customer Partnership",
    description: "Our success is measured by our customers' success. We build lasting relationships through exceptional service and support.",
    icon: Users,
    examples: ["98% customer satisfaction rate", "Dedicated support teams", "Long-term partnerships"]
  },
  {
    title: "Innovation Focus",
    description: "We continuously invest in research and development to solve tomorrow's infrastructure challenges today.",
    icon: Lightbulb,
    examples: ["25+ patents and proprietary formulations", "State-of-the-art R&D facilities", "Collaboration with universities"]
  }
];

export default function CompanyStory() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Story of Innovation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From a small specialty chemical company to a global leader in infrastructure solutions, 
            our journey has been defined by innovation, partnership, and unwavering commitment to excellence.
          </p>
        </div>

        {/* Company Principles */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="grid lg:grid-cols-3 gap-8">
            {companyPrinciples.map((principle, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <principle.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{principle.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {principle.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {principle.examples.map((example, exampleIndex) => (
                      <div key={exampleIndex} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{example}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">45+ Years of Milestones</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key moments that shaped our company and defined our commitment to infrastructure excellence.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 transform lg:-translate-x-0.5"></div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-start gap-6 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}>
                  {/* Timeline Node */}
                  <div className="absolute left-4 lg:left-1/2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center transform lg:-translate-x-1/2 z-10">
                    <milestone.icon className="w-4 h-4 text-white" />
                  </div>

                  {/* Content */}
                  <div className={`flex-1 ml-16 lg:ml-0 ${
                    index % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'
                  }`}>
                    <Card className="hover:shadow-md transition-smooth">
                      <CardContent className="p-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 justify-start lg:justify-end">
                            <Badge className="bg-blue-100 text-blue-800 text-sm font-semibold">
                              {milestone.year}
                            </Badge>
                          </div>
                          <h4 className="text-xl font-semibold text-gray-900">
                            {milestone.title}
                          </h4>
                          <p className="text-gray-600">
                            {milestone.description}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                            <Star className="w-4 h-4" />
                            {milestone.impact}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden lg:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legacy Statement */}
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="p-8 lg:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                Building on 45 Years of Excellence
              </h3>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Our rich history of innovation and partnership continues to drive us forward as we tackle 
                the infrastructure challenges of tomorrow. Every project we complete adds to our legacy 
                of excellence and strengthens our commitment to the professionals who trust us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  View Our Projects
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  Join Our Team
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
