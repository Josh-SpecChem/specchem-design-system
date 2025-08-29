"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Globe,
  MapPin,
  Building,
  Users,
  Truck,
  Clock,
  Award,
  TrendingUp,
  CheckCircle,
  Star,
  ArrowRight,
  Phone,
  Mail,
  ExternalLink
} from 'lucide-react';

const globalRegions = [
  {
    region: "North America",
    headquarters: "Cleveland, Ohio, USA",
    coverage: "United States, Canada, Mexico",
    facilities: "45 distribution centers",
    teamSize: "850+ professionals",
    established: "1979",
    keyMarkets: ["Infrastructure", "Transportation", "Commercial Construction"],
    contact: {
      phone: "+1 (800) 842-8851",
      email: "info@specchemllc.com"
    },
    highlights: [
      "Primary manufacturing hub",
      "R&D headquarters",
      "SpecMasters training center",
      "24/7 technical support"
    ]
  },
  {
    region: "Europe",
    headquarters: "Amsterdam, Netherlands",
    coverage: "25 European countries",
    facilities: "18 distribution centers",
    teamSize: "220+ professionals",
    established: "2008",
    keyMarkets: ["Transportation Infrastructure", "Historic Preservation", "Industrial"],
    contact: {
      phone: "+31 20 123 4567",
      email: "europe@specchemllc.com"
    },
    highlights: [
      "EU compliance expertise",
      "Multilingual support team",
      "Local regulatory knowledge",
      "Sustainable product focus"
    ]
  },
  {
    region: "Asia Pacific",
    headquarters: "Singapore",
    coverage: "12 Asia-Pacific countries",
    facilities: "15 distribution centers",
    teamSize: "180+ professionals",
    established: "2012",
    keyMarkets: ["Rapid Transit", "Port Infrastructure", "Smart Cities"],
    contact: {
      phone: "+65 6789 0123",
      email: "asiapac@specchemllc.com"
    },
    highlights: [
      "Fastest-growing region",
      "Smart city partnerships",
      "Advanced logistics network",
      "Local manufacturing capability"
    ]
  },
  {
    region: "Latin America",
    headquarters: "São Paulo, Brazil",
    coverage: "11 Latin American countries",
    facilities: "12 distribution centers",
    teamSize: "90+ professionals",
    established: "2015",
    keyMarkets: ["Transportation", "Energy Infrastructure", "Mining"],
    contact: {
      phone: "+55 11 9876 5432",
      email: "latam@specchemllc.com"
    },
    highlights: [
      "Emerging market expertise",
      "Mining sector specialization",
      "Local partnership network",
      "Rapid response capability"
    ]
  }
];

const globalStats = [
  { label: "Countries Served", value: "48", description: "Worldwide market presence" },
  { label: "Distribution Centers", value: "90+", description: "Strategic global locations" },
  { label: "Local Partners", value: "200+", description: "Trusted regional distributors" },
  { label: "Time Zones Covered", value: "24", description: "Follow-the-sun support" }
];

const majorProjects = [
  {
    project: "London Underground Expansion",
    location: "London, UK",
    year: "2023",
    scope: "Tunnel waterproofing and structural solutions",
    impact: "12 miles of new rail infrastructure"
  },
  {
    project: "Sydney Harbor Bridge Restoration",
    location: "Sydney, Australia",
    year: "2022",
    scope: "Historic preservation and structural maintenance",
    impact: "85-year heritage preservation project"
  },
  {
    project: "Panama Canal Third Set of Locks",
    location: "Panama",
    year: "2021",
    scope: "Concrete repair and marine construction",
    impact: "Doubled canal capacity for global trade"
  },
  {
    project: "Singapore Smart Nation Initiative",
    location: "Singapore",
    year: "2023",
    scope: "Smart infrastructure sensors and connectivity",
    impact: "15 smart city pilot projects"
  }
];

const sustainabilityInitiatives = [
  {
    title: "Carbon Neutral by 2030",
    description: "Comprehensive carbon reduction program across all operations",
    progress: "65% reduction achieved",
    icon: TrendingUp
  },
  {
    title: "Local Sourcing Program",
    description: "Prioritizing local suppliers to reduce transportation emissions",
    progress: "40% of materials sourced locally",
    icon: MapPin
  },
  {
    title: "Green Product Innovation",
    description: "Developing eco-friendly formulations and sustainable solutions",
    progress: "25+ green products launched",
    icon: Award
  },
  {
    title: "Waste Reduction Initiative",
    description: "Zero-waste manufacturing and circular economy practices",
    progress: "85% waste diversion rate",
    icon: CheckCircle
  }
];

export default function GlobalPresence() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            Global Presence
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Serving Infrastructure Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From our headquarters in Cleveland to operations across 48 countries, 
            SpecChem delivers local expertise with global capabilities.
          </p>
        </div>

        {/* Global Statistics */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="grid md:grid-cols-4 gap-6">
            {globalStats.map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-smooth">
                <CardContent className="p-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {stat.value}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {stat.label}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Regional Operations */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Regional Operations
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our regional teams combine global expertise with local market knowledge 
              to deliver solutions tailored to each region&apos;s unique requirements.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {globalRegions.map((region, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{region.region}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {region.headquarters}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      Est. {region.established}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Coverage Info */}
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Globe className="w-4 h-4" />
                        <span>Coverage: {region.coverage}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Building className="w-4 h-4" />
                        <span>{region.facilities}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{region.teamSize}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{region.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{region.contact.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Key Markets */}
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2">Key Markets:</h5>
                    <div className="flex flex-wrap gap-2">
                      {region.keyMarkets.map((market, marketIndex) => (
                        <Badge key={marketIndex} variant="outline" className="text-xs">
                          {market}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2">Regional Highlights:</h5>
                    <ul className="space-y-1">
                      {region.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full" variant="outline">
                    Contact Regional Team
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Major Global Projects */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Major Global Projects
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Landmark infrastructure projects that showcase our global capabilities 
              and local expertise across diverse markets and applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {majorProjects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900 mb-1">
                        {project.project}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {project.location}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {project.year}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-3">
                    {project.scope}
                  </p>
                  
                  <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
                    <Star className="w-4 h-4" />
                    Impact: {project.impact}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sustainability Initiatives */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Global Sustainability Initiatives
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our commitment to environmental responsibility extends across all regions, 
              with initiatives tailored to local environmental priorities and global climate goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {sustainabilityInitiatives.map((initiative, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <initiative.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {initiative.title}
                      </h4>
                      <p className="text-gray-700 mb-3">
                        {initiative.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                        <CheckCircle className="w-4 h-4" />
                        {initiative.progress}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Global Partnership CTA */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-none">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                Partner with Us Globally
              </h3>
              
              <p className="text-xl mb-8 opacity-90 leading-relaxed max-w-2xl mx-auto">
                Whether you&apos;re working on infrastructure in New York, London, Singapore, or São Paulo, 
                our global team is ready to provide local expertise backed by worldwide capabilities.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  Find Your Regional Rep
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  Explore Global Projects
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
