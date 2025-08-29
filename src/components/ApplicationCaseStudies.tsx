"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  ArrowLeft,
  MapPin,
  Calendar,
  Target,
  TrendingUp,
  Award,
  ExternalLink,
  Download
} from 'lucide-react';

const caseStudies = [
  {
    id: "downtown-bridge",
    title: "Downtown Bridge Deck Rehabilitation",
    location: "Portland, OR",
    date: "March 2024",
    applicationType: "Bridge Deck",
    product: "Cure & Seal 25% DOT",
    area: "12,500 sq ft",
    challenge: "High-traffic bridge requiring minimal downtime and DOT compliance",
    solution: "Fast-cure formulation allowed traffic return in 6 hours vs standard 24 hours",
    results: {
      timeReduction: "75%",
      costSavings: "$45,000",
      performance: "Exceeded DOT durability specs by 20%"
    },
    testimonial: {
      quote: "SpecChem's fast-cure solution saved us 3 days of lane closures. The cost savings on traffic control alone paid for the premium product.",
      author: "Mike Rodriguez",
      title: "Project Manager, Metro Construction"
    },
    images: [
      { url: "#", caption: "Before: Deteriorated bridge deck" },
      { url: "#", caption: "Application in progress" },
      { url: "#", caption: "Completed restoration" }
    ],
    featured: true
  },
  {
    id: "airport-parking",
    title: "Regional Airport Parking Structure",
    location: "Denver, CO", 
    date: "January 2024",
    applicationType: "Parking Structure",
    product: "Penetrating Sealer Plus",
    area: "85,000 sq ft",
    challenge: "Chloride exposure from deicing salts and harsh winter conditions",
    solution: "Deep-penetrating sealer with enhanced chloride resistance for long-term protection",
    results: {
      durability: "15-year warranty",
      coverage: "35% better than standard",
      maintenance: "50% reduction expected"
    },
    testimonial: {
      quote: "The enhanced chloride protection was exactly what we needed for our high-salt environment. Application went smoothly despite winter conditions.",
      author: "Sarah Chen",
      title: "Facilities Director, Denver Regional Airport"
    },
    images: [
      { url: "#", caption: "Multi-level parking structure" },
      { url: "#", caption: "Sealer application" },
      { url: "#", caption: "Protected concrete surface" }
    ],
    featured: true
  },
  {
    id: "manufacturing-floor",
    title: "Chemical Manufacturing Facility",
    location: "Houston, TX",
    date: "November 2023",
    applicationType: "Industrial Floor", 
    product: "Chemical-Resistant Sealer",
    area: "25,000 sq ft",
    challenge: "Aggressive chemical exposure requiring specialized protection",
    solution: "Custom formulation with enhanced chemical resistance for manufacturing environment",
    results: {
      chemicalResistance: "98% acid resistance",
      downtime: "24 hours total",
      performance: "Zero failures after 6 months"
    },
    testimonial: {
      quote: "We've tried other products that failed within months. SpecChem's solution has performed flawlessly in our harsh chemical environment.",
      author: "David Kim",
      title: "Plant Engineer, ChemCorp Industries"
    },
    images: [
      { url: "#", caption: "Industrial manufacturing floor" },
      { url: "#", caption: "Chemical-resistant application" },
      { url: "#", caption: "Protected surface after cure" }
    ],
    featured: false
  },
  {
    id: "highway-project",
    title: "Interstate Highway Reconstruction",
    location: "Phoenix, AZ",
    date: "September 2023",
    applicationType: "Highway",
    product: "Fast-Set Cure & Seal",
    area: "150,000 sq ft",
    challenge: "Extreme heat conditions and tight construction schedule",
    solution: "Heat-resistant formulation designed for desert climates and rapid application",
    results: {
      temperatureRange: "Up to 120°F surface temp",
      schedule: "2 weeks ahead of timeline",
      quality: "100% DOT specification compliance"
    },
    testimonial: {
      quote: "Working in 115°F heat, we needed a product that could perform. SpecChem's heat-resistant formula was perfect for Arizona conditions.",
      author: "Carlos Martinez",
      title: "Senior Superintendent, Desert Highway Contractors"
    },
    images: [
      { url: "#", caption: "Highway construction in progress" },
      { url: "#", caption: "Heat-resistant application" },
      { url: "#", caption: "Completed highway surface" }
    ],
    featured: false
  }
];

export default function ApplicationCaseStudies() {
  const [currentStudy, setCurrentStudy] = useState(0);
  const [showAllStudies, setShowAllStudies] = useState(false);

  const currentCase = caseStudies[currentStudy];
  const visibleStudies = showAllStudies ? caseStudies : caseStudies.filter(cs => cs.featured);

  const nextStudy = () => {
    setCurrentStudy((prev) => (prev + 1) % caseStudies.length);
  };

  const prevStudy = () => {
    setCurrentStudy((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Real-World Applications
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how SpecChem solutions perform in challenging real-world conditions. 
            Learn from successful projects and proven results.
          </p>
        </div>

        {/* Featured Case Study */}
        <div className="max-w-6xl mx-auto mb-16">
          <Card className="overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Content */}
              <div className="p-8">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-primary/10 text-primary">Case Study</Badge>
                    <Badge variant="outline">{currentCase.applicationType}</Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {currentCase.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {currentCase.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {currentCase.date}
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">The Challenge</h4>
                    <p className="text-gray-600">{currentCase.challenge}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Our Solution</h4>
                    <p className="text-gray-600">{currentCase.solution}</p>
                    <div className="mt-2">
                      <span className="text-sm font-medium text-primary">Product Used: </span>
                      <span className="text-sm text-gray-700">{currentCase.product}</span>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Results</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(currentCase.results).map(([key, value], index) => (
                      <div key={index} className="bg-green-50 p-3 rounded-lg text-center">
                        <TrendingUp className="w-4 h-4 text-green-600 mx-auto mb-1" />
                        <div className="font-bold text-green-900">{value}</div>
                        <div className="text-xs text-green-700 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <blockquote className="text-gray-700 italic mb-2">
                    &ldquo;{currentCase.testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">{currentCase.testimonial.author}</div>
                    <div className="text-gray-600">{currentCase.testimonial.title}</div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={prevStudy}
                    className="focus-ring"
                  >
                    <ArrowLeft className="w-3 h-3 mr-1" />
                    Previous
                  </Button>
                  
                  <div className="flex gap-2">
                    {caseStudies.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentStudy(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentStudy ? 'bg-primary' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={nextStudy}
                    className="focus-ring"
                  >
                    Next
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>

              {/* Visual Content */}
              <div className="bg-gray-100 p-8 flex items-center justify-center">
                <div className="text-center">
                  <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h4 className="font-bold text-gray-900 mb-2">Project Success</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div><strong>Area:</strong> {currentCase.area}</div>
                    <div><strong>Product:</strong> {currentCase.product}</div>
                    <div><strong>Application:</strong> {currentCase.applicationType}</div>
                  </div>
                  <div className="mt-4 flex gap-2 justify-center">
                    <Button size="sm" variant="outline" className="focus-ring">
                      <Download className="w-3 h-3 mr-1" />
                      Full Case Study
                    </Button>
                    <Button size="sm" variant="outline" className="focus-ring">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      View Project
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Case Study Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900">More Case Studies</h3>
            <Button 
              variant="outline"
              onClick={() => setShowAllStudies(!showAllStudies)}
              className="focus-ring"
            >
              {showAllStudies ? 'Show Featured Only' : 'View All Studies'}
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleStudies.slice(1).map((study) => (
              <Card key={study.id} className="cursor-pointer hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">{study.applicationType}</Badge>
                    {study.featured && (
                      <Badge className="bg-orange-100 text-orange-800 text-xs">Featured</Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{study.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {study.location}
                    </span>
                    <span>{study.date}</span>
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {study.challenge}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="text-xs text-gray-500">
                      <strong>Product:</strong> {study.product}
                    </div>
                    <div className="text-xs text-gray-500">
                      <strong>Area:</strong> {study.area}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full focus-ring"
                    onClick={() => setCurrentStudy(caseStudies.findIndex(cs => cs.id === study.id))}
                  >
                    View Case Study
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <Card className="bg-gradient-to-r from-primary/5 to-blue-50">
            <CardContent className="py-12">
              <Target className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Have a Challenging Project?
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Let our application experts help you find the right solution for your specific requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="focus-ring">
                  Discuss Your Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="focus-ring">
                  <Download className="mr-2 w-4 h-4" />
                  Case Study Library
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
