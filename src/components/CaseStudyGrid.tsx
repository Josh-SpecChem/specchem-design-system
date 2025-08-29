"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search,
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
  Calendar,
  Filter,
  Grid3X3,
  List,
  Eye,
  Star,
  CheckCircle
} from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  location: string;
  state: string;
  category: string;
  value: string;
  duration: string;
  completionDate: string;
  client: string;
  description: string;
  challenge: string;
  keyResults: {
    savings: string;
    timeline: string;
    performance: string;
  };
  featured: boolean;
  trending: boolean;
  views: number;
  downloads: number;
  rating: number;
  tags: string[];
  imageUrl: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "Highway I-95 Bridge Joint Restoration",
    location: "Baltimore",
    state: "Maryland",
    category: "Infrastructure",
    value: "$32.5M",
    duration: "14 months",
    completionDate: "July 2025",
    client: "Maryland State Highway Administration",
    description: "Complete restoration of expansion joints on critical highway bridge serving 150,000+ vehicles daily.",
    challenge: "Replace failing expansion joints while maintaining traffic flow on one of the busiest highways on the East Coast.",
    keyResults: {
      savings: "30% cost reduction",
      timeline: "2 months ahead",
      performance: "40-year design life"
    },
    featured: false,
    trending: true,
    views: 2840,
    downloads: 456,
    rating: 4.8,
    tags: ["Highway", "Bridge Joints", "High Traffic", "Infrastructure"],
    imageUrl: "/images/i95-bridge.jpg"
  },
  {
    id: "2",
    title: "Los Angeles Metro Rail Tunnel Sealing",
    location: "Los Angeles", 
    state: "California",
    category: "Transportation",
    value: "$18.7M",
    duration: "10 months",
    completionDate: "June 2025",
    client: "Los Angeles County Metropolitan Transportation Authority",
    description: "Comprehensive tunnel waterproofing and joint sealing for subway system expansion project.",
    challenge: "Install waterproofing systems in active subway tunnels with minimal service disruption during peak hours.",
    keyResults: {
      savings: "25% vs alternatives",
      timeline: "On schedule",
      performance: "Zero leakage achieved"
    },
    featured: true,
    trending: true,
    views: 3120,
    downloads: 587,
    rating: 4.9,
    tags: ["Transit", "Tunnel Sealing", "Waterproofing", "Urban"],
    imageUrl: "/images/la-metro.jpg"
  },
  {
    id: "3",
    title: "Chicago O'Hare Terminal Expansion",
    location: "Chicago",
    state: "Illinois", 
    category: "Aviation",
    value: "$89.2M",
    duration: "30 months",
    completionDate: "May 2025",
    client: "Chicago Department of Aviation",
    description: "Structural glazing and weatherproofing for new international terminal expansion project.",
    challenge: "Install advanced weatherproofing systems while maintaining airport operations and passenger flow.",
    keyResults: {
      savings: "18% material savings",
      timeline: "1 month early",
      performance: "Exceeds design specs"
    },
    featured: true,
    trending: false,
    views: 2650,
    downloads: 398,
    rating: 4.7,
    tags: ["Aviation", "Terminal", "Weatherproofing", "Commercial"],
    imageUrl: "/images/ohare-terminal.jpg"
  },
  {
    id: "4",
    title: "Seattle Port Container Terminal Upgrade",
    location: "Seattle",
    state: "Washington",
    category: "Marine",
    value: "$41.3M",
    duration: "16 months", 
    completionDate: "April 2025",
    client: "Port of Seattle",
    description: "Marine-grade protective coatings and joint systems for heavy-duty container terminal operations.",
    challenge: "Apply marine coatings in aggressive saltwater environment while maintaining 24/7 port operations.",
    keyResults: {
      savings: "35% lifecycle cost",
      timeline: "3 months early",
      performance: "25-year warranty"
    },
    featured: false,
    trending: false,
    views: 1890,
    downloads: 267,
    rating: 4.6,
    tags: ["Marine", "Port Operations", "Heavy Duty", "Saltwater"],
    imageUrl: "/images/seattle-port.jpg"
  },
  {
    id: "5",
    title: "Texas Chemical Plant Infrastructure",
    location: "Houston",
    state: "Texas",
    category: "Industrial",
    value: "$26.8M",
    duration: "12 months",
    completionDate: "March 2025",
    client: "ExxonMobil Chemical Company",
    description: "Chemical-resistant protective systems for critical infrastructure in petrochemical processing facility.",
    challenge: "Install chemical-resistant systems in active facility with stringent safety and environmental requirements.",
    keyResults: {
      savings: "22% vs specification",
      timeline: "On schedule",
      performance: "Chemical resistance exceeded"
    },
    featured: false,
    trending: false,
    views: 2180,
    downloads: 341,
    rating: 4.5,
    tags: ["Industrial", "Chemical Resistance", "Petrochemical", "Safety"],
    imageUrl: "/images/texas-chemical.jpg"
  },
  {
    id: "6",
    title: "Boston Harbor Tunnel Maintenance",
    location: "Boston",
    state: "Massachusetts",
    category: "Infrastructure",
    value: "$15.4M",
    duration: "8 months",
    completionDate: "February 2025",
    client: "Massachusetts Department of Transportation",
    description: "Preventive maintenance and joint sealing for underwater tunnel system serving downtown Boston.",
    challenge: "Perform maintenance in underwater tunnel environment with strict traffic management requirements.",
    keyResults: {
      savings: "40% vs replacement",
      timeline: "2 weeks early",
      performance: "Extended 20-year life"
    },
    featured: false,
    trending: true,
    views: 2450,
    downloads: 423,
    rating: 4.8,
    tags: ["Tunnel", "Underwater", "Preventive Maintenance", "Urban"],
    imageUrl: "/images/boston-tunnel.jpg"
  }
];

const categories = ["All Categories", "Infrastructure", "Aviation", "Marine", "Transportation", "Industrial"];
const states = ["All States", "California", "Texas", "Florida", "New York", "Illinois", "Pennsylvania"];
const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "value", label: "Project Value" },
  { value: "popular", label: "Most Popular" },
  { value: "rating", label: "Highest Rated" }
];

export default function CaseStudyGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedState, setSelectedState] = useState('All States');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const filteredStudies = caseStudies
    .filter(study => {
      const matchesSearch = study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           study.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           study.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'All Categories' || study.category === selectedCategory;
      const matchesState = selectedState === 'All States' || study.state === selectedState;
      const matchesFeatured = !showFeaturedOnly || study.featured;
      return matchesSearch && matchesCategory && matchesState && matchesFeatured;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'value':
          return parseFloat(b.value.replace(/[$M]/g, '')) - parseFloat(a.value.replace(/[$M]/g, ''));
        case 'popular':
          return b.views - a.views;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
        default:
          return new Date(b.completionDate).getTime() - new Date(a.completionDate).getTime();
      }
    });

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Complete Case Study Library
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our comprehensive collection of successful infrastructure projects with 
            detailed analysis, outcomes, and lessons learned.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            {/* Search Bar */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search case studies, locations, or challenges..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 focus-ring"
                />
              </div>
              <Button 
                variant={showFeaturedOnly ? "default" : "outline"}
                onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
                className="focus-ring"
              >
                <Star className="w-4 h-4 mr-2" />
                Featured Only
              </Button>
            </div>

            {/* Filters and View Controls */}
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              {/* Category Filter */}
              <div className="flex gap-2 flex-wrap">
                {categories.slice(0, 4).map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="focus-ring"
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* State Filter */}
              <select 
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="px-3 py-1 text-sm border rounded focus-ring"
              >
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>

              {/* Sort & View Controls */}
              <div className="flex gap-2 ml-auto">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1 text-sm border rounded focus-ring"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                
                <div className="flex border rounded">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none focus-ring"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none focus-ring"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="max-w-7xl mx-auto mb-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Showing {filteredStudies.length} of {caseStudies.length} case studies
            </p>
            <Button variant="outline" size="sm" className="focus-ring">
              <Download className="w-4 h-4 mr-2" />
              Export Results
            </Button>
          </div>
        </div>

        {/* Case Studies Grid/List */}
        <div className="max-w-7xl mx-auto">
          {viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudies.map((study) => (
                <Card key={study.id} className="overflow-hidden hover:shadow-lg transition-smooth">
                  {/* Project Image */}
                  <div className="h-48 bg-gradient-to-br from-gray-600 to-gray-800 relative">
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <Badge className="bg-gray-800 text-white">
                        {study.category}
                      </Badge>
                      <div className="flex gap-2">
                        {study.featured && (
                          <Badge className="bg-orange-100 text-orange-800 text-xs">
                            <Star className="w-3 h-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                        {study.trending && (
                          <Badge className="bg-red-100 text-red-800 text-xs">Trending</Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="font-semibold line-clamp-2 mb-1">{study.title}</h3>
                      <div className="flex items-center gap-3 text-sm opacity-90">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{study.location}, {study.state}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          <span>{study.value}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CardHeader className="pb-3">
                    <CardDescription className="flex items-center gap-4 text-sm mb-2">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span className="truncate">{study.client}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{study.completionDate}</span>
                      </div>
                    </CardDescription>
                    
                    <p className="text-sm text-gray-600 line-clamp-3">{study.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Key Results */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Key Results:</h4>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Cost Savings:</span>
                          <span className="font-medium text-green-600">{study.keyResults.savings}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Timeline:</span>
                          <span className="font-medium text-blue-600">{study.keyResults.timeline}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Performance:</span>
                          <span className="font-medium text-purple-600">{study.keyResults.performance}</span>
                        </div>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          <span>{formatNumber(study.views)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          <span>{study.downloads}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span>{study.rating}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {study.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1 focus-ring">
                        Read Case Study
                      </Button>
                      <Button size="sm" variant="outline" className="focus-ring">
                        <Download className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredStudies.map((study) => (
                <Card key={study.id} className="hover:shadow-md transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      {/* Thumbnail */}
                      <div className="w-32 h-24 bg-gradient-to-br from-gray-600 to-gray-800 rounded flex-shrink-0 relative">
                        <div className="absolute inset-0 flex items-center justify-center text-white text-xs">
                          <Building className="w-6 h-6" />
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{study.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{study.location}, {study.state}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <DollarSign className="w-4 h-4" />
                                <span>{study.value}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{study.duration}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {study.featured && (
                              <Badge className="bg-orange-100 text-orange-800 text-xs">Featured</Badge>
                            )}
                            {study.trending && (
                              <Badge className="bg-red-100 text-red-800 text-xs">Trending</Badge>
                            )}
                          </div>
                        </div>
                        
                        <p className="text-gray-600 line-clamp-2">{study.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              <span className="truncate max-w-48">{study.client}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              <span>{formatNumber(study.views)} views</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400" />
                              <span>{study.rating}</span>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button size="sm" className="focus-ring">
                              Read Case Study
                              <ArrowRight className="ml-1 w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="focus-ring">
                              <Download className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* No Results */}
          {filteredStudies.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No case studies found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search terms or filters</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSearchTerm(''); 
                  setSelectedCategory('All Categories'); 
                  setSelectedState('All States');
                  setShowFeaturedOnly(false); 
                }}
                className="focus-ring"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>

        {/* Load More */}
        {filteredStudies.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="focus-ring">
              Load More Case Studies
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
