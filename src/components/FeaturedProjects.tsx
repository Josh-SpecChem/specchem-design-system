"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MapPin,
  DollarSign,
  Clock,
  TrendingUp,
  Building,
  Award,
  Users,
  ArrowRight,
  ExternalLink,
  Download,
  Star,
  Calendar,
  Target,
  CheckCircle
} from 'lucide-react';

interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  state: string;
  category: string;
  value: string;
  duration: string;
  completionDate: string;
  client: string;
  challenge: string;
  solution: string;
  results: {
    savings: string;
    timeline: string;
    performance: string;
    sustainability: string;
  };
  keyMetrics: {
    label: string;
    value: string;
    improvement: string;
  }[];
  featured: boolean;
  trending: boolean;
  caseStudyUrl: string;
  images: string[];
  tags: string[];
}

const featuredProjects: FeaturedProject[] = [
  {
    id: "1",
    title: "I-75 Bridge Rehabilitation Project",
    subtitle: "Complete Infrastructure Overhaul with Advanced Materials",
    location: "Detroit",
    state: "Michigan",
    category: "Infrastructure",
    value: "$45.2M",
    duration: "18 months",
    completionDate: "August 2025",
    client: "Michigan Department of Transportation",
    challenge: "Critical bridge infrastructure showing severe deterioration from freeze-thaw cycles and heavy traffic loading requiring complete rehabilitation while maintaining traffic flow.",
    solution: "Implemented advanced polymer-modified joint sealing systems and high-performance crack repair materials specifically designed for extreme weather conditions and heavy traffic loads.",
    results: {
      savings: "35% cost reduction vs. replacement",
      timeline: "6 months ahead of schedule", 
      performance: "50-year design life extension",
      sustainability: "40% reduction in carbon footprint"
    },
    keyMetrics: [
      { label: "Bridge Spans", value: "12", improvement: "100% restored" },
      { label: "Joint Linear Feet", value: "2,400", improvement: "Zero leakage" },
      { label: "Traffic Impact", value: "Minimal", improvement: "98% uptime" },
      { label: "Performance Rating", value: "Excellent", improvement: "+85% improvement" }
    ],
    featured: true,
    trending: true,
    caseStudyUrl: "/case-studies/i75-bridge-rehabilitation",
    images: ["/images/i75-bridge-1.jpg", "/images/i75-bridge-2.jpg"],
    tags: ["Bridge Rehabilitation", "Infrastructure", "Joint Sealing", "High Traffic"]
  },
  {
    id: "2",
    title: "Denver International Airport Runway 16R/34L",
    subtitle: "High-Performance Runway Surface Restoration",
    location: "Denver",
    state: "Colorado", 
    category: "Aviation",
    value: "$67.8M",
    duration: "24 months",
    completionDate: "June 2025",
    client: "Denver International Airport Authority",
    challenge: "Critical runway surface degradation due to extreme temperature variations, heavy aircraft loads, and environmental exposure requiring complete restoration without disrupting airport operations.",
    solution: "Deployed specialized aviation-grade materials with enhanced thermal stability and rapid-cure formulations to minimize operational downtime while ensuring maximum durability.",
    results: {
      savings: "28% vs. traditional methods",
      timeline: "4 months faster installation",
      performance: "30-year service life",
      sustainability: "25% recycled content"
    },
    keyMetrics: [
      { label: "Runway Length", value: "16,000 ft", improvement: "100% restored" },
      { label: "Operational Downtime", value: "72 hours", improvement: "60% reduction" },
      { label: "Temperature Range", value: "-40°F to 140°F", improvement: "Extreme rated" },
      { label: "Aircraft Operations", value: "500+ daily", improvement: "Zero delays" }
    ],
    featured: true,
    trending: true,
    caseStudyUrl: "/case-studies/denver-airport-runway",
    images: ["/images/denver-runway-1.jpg", "/images/denver-runway-2.jpg"],
    tags: ["Aviation", "Runway Restoration", "High Performance", "Rapid Cure"]
  },
  {
    id: "3",
    title: "Port of Long Beach Marine Terminal",
    subtitle: "Comprehensive Dock Infrastructure Restoration",
    location: "Long Beach",
    state: "California",
    category: "Marine",
    value: "$23.4M", 
    duration: "12 months",
    completionDate: "December 2024",
    client: "Port of Long Beach Authority",
    challenge: "Severe marine environment damage to critical dock infrastructure from saltwater exposure, heavy container loading, and seismic activity requiring specialized marine-grade solutions.",
    solution: "Applied marine-specific protective systems with enhanced chloride resistance and flexible formulations to accommodate structural movement while providing long-term protection.",
    results: {
      savings: "42% lifecycle cost reduction",
      timeline: "3 months early completion",
      performance: "25-year design life",
      sustainability: "Zero environmental impact"
    },
    keyMetrics: [
      { label: "Dock Area", value: "450,000 sq ft", improvement: "100% protected" },
      { label: "Container Capacity", value: "2.5M TEU", improvement: "No restrictions" },
      { label: "Chloride Resistance", value: "Excellent", improvement: "10x improvement" },
      { label: "Seismic Rating", value: "Zone 4", improvement: "Full compliance" }
    ],
    featured: true,
    trending: false,
    caseStudyUrl: "/case-studies/port-long-beach",
    images: ["/images/port-longbeach-1.jpg", "/images/port-longbeach-2.jpg"],
    tags: ["Marine", "Port Infrastructure", "Saltwater Resistance", "Seismic Design"]
  }
];

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const formatValue = (value: string) => {
    return value.replace('$', '$').replace('M', 'M');
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Featured Success Stories
          </h2>
          <p className="text-xl text-gray-600">
            Discover how innovative solutions and expert execution delivered exceptional 
            results in challenging infrastructure projects across diverse industries.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="max-w-7xl mx-auto">
          <div className="space-y-8">
            {featuredProjects.map((project, index) => (
              <Card 
                key={project.id} 
                className={`overflow-hidden hover:shadow-xl transition-smooth ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } ${selectedProject === project.id ? 'ring-2 ring-orange-500' : ''}`}
              >
                <div className="lg:flex">
                  {/* Project Image/Visual */}
                  <div className="lg:w-1/2 h-64 lg:h-auto bg-gradient-to-br from-blue-500 to-indigo-600 relative">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <div className="flex gap-2">
                        <Badge className="bg-orange-500 text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                        {project.trending && (
                          <Badge className="bg-red-100 text-red-800">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                      </div>
                      <Badge className="bg-white/20 text-white border-0">
                        {project.category}
                      </Badge>
                    </div>
                    
                    {/* Project Overview Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          <span>{project.value}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{project.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{project.location}, {project.state}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{project.completionDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="lg:w-1/2 p-6 lg:p-8">
                    <CardHeader className="p-0 pb-4">
                      <CardTitle className="text-xl lg:text-2xl mb-2">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {project.subtitle}
                      </CardDescription>
                      <div className="flex items-center gap-2 mt-2">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{project.client}</span>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0 space-y-6">
                      {/* Challenge & Solution */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Target className="w-4 h-4" />
                            Challenge
                          </h4>
                          <p className="text-sm text-gray-600 line-clamp-3">{project.challenge}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4" />
                            Solution
                          </h4>
                          <p className="text-sm text-gray-600 line-clamp-3">{project.solution}</p>
                        </div>
                      </div>

                      {/* Key Results */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          Key Results
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-green-50 rounded p-3">
                            <div className="text-sm font-medium text-green-800">Cost Savings</div>
                            <div className="text-xs text-green-600">{project.results.savings}</div>
                          </div>
                          <div className="bg-blue-50 rounded p-3">
                            <div className="text-sm font-medium text-blue-800">Timeline</div>
                            <div className="text-xs text-blue-600">{project.results.timeline}</div>
                          </div>
                          <div className="bg-purple-50 rounded p-3">
                            <div className="text-sm font-medium text-purple-800">Performance</div>
                            <div className="text-xs text-purple-600">{project.results.performance}</div>
                          </div>
                          <div className="bg-orange-50 rounded p-3">
                            <div className="text-sm font-medium text-orange-800">Sustainability</div>
                            <div className="text-xs text-orange-600">{project.results.sustainability}</div>
                          </div>
                        </div>
                      </div>

                      {/* Key Metrics */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Key Metrics</h4>
                        <div className="space-y-2">
                          {project.keyMetrics.slice(0, 2).map((metric, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">{metric.label}:</span>
                              <div className="text-right">
                                <div className="font-medium text-gray-900">{metric.value}</div>
                                <div className="text-xs text-green-600">{metric.improvement}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.tags.length - 3}
                          </Badge>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 pt-4">
                        <Button className="flex-1 focus-ring">
                          Read Full Case Study
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                        <Button variant="outline" className="focus-ring">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" className="focus-ring">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* View More CTA */}
          <div className="text-center mt-12">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Explore More Success Stories
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Discover additional case studies showcasing innovative solutions across 
                infrastructure, aviation, marine, and industrial applications.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="focus-ring">
                  Browse All Case Studies
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="focus-ring">
                  <Building className="mr-2 w-4 h-4" />
                  Filter by Industry
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
