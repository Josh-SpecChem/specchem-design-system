"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Download,
  FileText,
  Search,
  Filter,
  ExternalLink,
  BookOpen,
  Video,
  Calendar,
  Clock,
  Eye,
  Star,
  Bookmark,
  Share,
  Printer,
  ArrowRight,
  ChevronRight,
  Folder,
  Image,
  File,
  Link,
  Award,
  CheckCircle,
  TrendingUp
} from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  type: 'guide' | 'datasheet' | 'case-study' | 'whitepaper' | 'checklist' | 'video' | 'webinar' | 'template';
  category: string;
  description: string;
  fileSize?: string;
  pages?: number;
  downloadCount: number;
  rating: number;
  reviews: number;
  featured: boolean;
  recent: boolean;
  updated: string;
  tags: string[];
  previewAvailable: boolean;
}

const trainingResources: Resource[] = [
  {
    id: "1",
    title: "Structural Glazing Installation Guide",
    type: "guide",
    category: "Installation Guides",
    description: "Comprehensive installation guide covering preparation, application, and quality control for structural glazing systems.",
    fileSize: "2.4 MB",
    pages: 24,
    downloadCount: 3240,
    rating: 4.8,
    reviews: 89,
    featured: true,
    recent: false,
    updated: "August 2025",
    tags: ["Glazing", "Installation", "Quality Control"],
    previewAvailable: true
  },
  {
    id: "2",
    title: "Bridge Joint Systems Technical Data Sheet",
    type: "datasheet",
    category: "Technical Data",
    description: "Complete technical specifications, performance data, and compliance information for bridge joint systems.",
    fileSize: "1.8 MB",
    pages: 12,
    downloadCount: 2890,
    rating: 4.9,
    reviews: 67,
    featured: true,
    recent: true,
    updated: "July 2025",
    tags: ["Bridge", "Technical Data", "DOT"],
    previewAvailable: true
  },
  {
    id: "3",
    title: "Marine Environment Protection Case Study",
    type: "case-study",
    category: "Case Studies",
    description: "Detailed case study of marine protection system installation at Port of Long Beach with lessons learned.",
    fileSize: "3.1 MB",
    pages: 18,
    downloadCount: 1950,
    rating: 4.7,
    reviews: 34,
    featured: false,
    recent: false,
    updated: "June 2025",
    tags: ["Marine", "Case Study", "Port"],
    previewAvailable: true
  },
  {
    id: "4",
    title: "Chemical Resistance Selection Whitepaper",
    type: "whitepaper",
    category: "Technical Papers",
    description: "In-depth analysis of chemical resistance properties and material selection criteria for industrial applications.",
    fileSize: "4.2 MB",
    pages: 32,
    downloadCount: 1680,
    rating: 4.8,
    reviews: 45,
    featured: true,
    recent: true,
    updated: "August 2025",
    tags: ["Chemical Resistance", "Material Selection", "Industrial"],
    previewAvailable: false
  },
  {
    id: "5",
    title: "Pre-Installation Safety Checklist",
    type: "checklist",
    category: "Safety Resources",
    description: "Comprehensive safety checklist covering PPE, site preparation, and hazard identification procedures.",
    fileSize: "0.8 MB",
    pages: 6,
    downloadCount: 4520,
    rating: 4.6,
    reviews: 156,
    featured: false,
    recent: false,
    updated: "May 2025",
    tags: ["Safety", "Checklist", "PPE"],
    previewAvailable: true
  },
  {
    id: "6",
    title: "Airport Runway Systems Webinar Recording",
    type: "webinar",
    category: "Recorded Training",
    description: "90-minute recorded webinar covering FAA compliance requirements and installation best practices.",
    fileSize: "180 MB",
    downloadCount: 890,
    rating: 4.9,
    reviews: 23,
    featured: false,
    recent: true,
    updated: "July 2025",
    tags: ["Aviation", "FAA", "Webinar"],
    previewAvailable: false
  }
];

const resourceCategories = [
  { name: "All Resources", count: 6 },
  { name: "Installation Guides", count: 1 },
  { name: "Technical Data", count: 1 },
  { name: "Case Studies", count: 1 },
  { name: "Technical Papers", count: 1 },
  { name: "Safety Resources", count: 1 },
  { name: "Recorded Training", count: 1 }
];

const popularDownloads = [
  { title: "Complete Product Catalog 2025", downloads: 12400, category: "Product Information" },
  { title: "DOT Approval Database", downloads: 8900, category: "Compliance" },
  { title: "Safety Data Sheets Collection", downloads: 7650, category: "Safety" },
  { title: "Installation Video Library", downloads: 6230, category: "Training Videos" }
];

const quickLinks = [
  { title: "Product Specifications", description: "Technical specs for all products", icon: FileText },
  { title: "Safety Data Sheets", description: "Complete SDS library", icon: Shield },
  { title: "Installation Videos", description: "Step-by-step video guides", icon: Video },
  { title: "DOT Approvals", description: "State approval database", icon: Award },
  { title: "Training Calendar", description: "Upcoming training events", icon: Calendar },
  { title: "Technical Support", description: "Expert support resources", icon: Phone }
];

export default function TrainingResources() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Resources');
  const [showFilters, setShowFilters] = useState(false);

  const filteredResources = trainingResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All Resources' || resource.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return BookOpen;
      case 'datasheet': return FileText;
      case 'case-study': return File;
      case 'whitepaper': return FileText;
      case 'checklist': return CheckCircle;
      case 'video': return Video;
      case 'webinar': return Video;
      case 'template': return Folder;
      default: return File;
    }
  };

  const formatDownloads = (downloads: number) => {
    if (downloads >= 1000) {
      return `${(downloads / 1000).toFixed(1)}k`;
    }
    return downloads.toString();
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Training Resources & Downloads
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access comprehensive technical documentation, installation guides, case studies, 
            and training materials to support your projects and professional development.
          </p>
        </div>

        {/* Resource Stats */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-blue-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">Technical Documents</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-green-600 mb-1">150+</div>
              <div className="text-sm text-gray-600">Installation Guides</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-purple-600 mb-1">75+</div>
              <div className="text-sm text-gray-600">Case Studies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-orange-600 mb-1">250K+</div>
              <div className="text-sm text-gray-600">Total Downloads</div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Search and Filter */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search resources, guides, or topics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 focus-ring"
                      />
                    </div>
                    <Button 
                      variant="outline"
                      onClick={() => setShowFilters(!showFilters)}
                      className="flex items-center gap-2 focus-ring"
                    >
                      <Filter className="w-4 h-4" />
                      Categories
                    </Button>
                  </div>

                  {showFilters && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t">
                      {resourceCategories.map((category) => (
                        <Button
                          key={category.name}
                          variant={selectedCategory === category.name ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedCategory(category.name)}
                          className="focus-ring"
                        >
                          {category.name}
                          <Badge variant="outline" className="ml-2 text-xs">
                            {category.count}
                          </Badge>
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Featured Resources */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Featured Resources</h3>
                <div className="space-y-4">
                  {filteredResources.filter(r => r.featured).map((resource) => {
                    const TypeIcon = getTypeIcon(resource.type);

                    return (
                      <Card key={resource.id} className="hover:shadow-md transition-smooth">
                        <CardContent className="p-6">
                          <div className="flex gap-6">
                            {/* Icon */}
                            <div className="flex-shrink-0">
                              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                                <TypeIcon className="w-8 h-8 text-blue-600" />
                              </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 space-y-3">
                              <div className="flex items-start justify-between">
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Badge className="bg-blue-100 text-blue-800 text-xs">
                                      {resource.type.replace('-', ' ')}
                                    </Badge>
                                    {resource.recent && (
                                      <Badge className="bg-green-100 text-green-800 text-xs">New</Badge>
                                    )}
                                    <Badge variant="outline" className="text-xs">Featured</Badge>
                                  </div>
                                  <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                    {resource.title}
                                  </h4>
                                  <p className="text-gray-600 line-clamp-2">{resource.description}</p>
                                </div>
                              </div>

                              <div className="flex items-center gap-6 text-sm text-gray-500">
                                {resource.fileSize && (
                                  <span>{resource.fileSize}</span>
                                )}
                                {resource.pages && (
                                  <span>{resource.pages} pages</span>
                                )}
                                <div className="flex items-center gap-1">
                                  <Download className="w-4 h-4" />
                                  <span>{formatDownloads(resource.downloadCount)}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-400" />
                                  <span>{resource.rating}</span>
                                </div>
                                <span>Updated {resource.updated}</span>
                              </div>

                              <div className="flex items-center justify-between">
                                <div className="flex gap-1">
                                  {resource.tags.slice(0, 3).map((tag, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                                <div className="flex gap-2">
                                  {resource.previewAvailable && (
                                    <Button size="sm" variant="outline" className="focus-ring">
                                      <Eye className="w-3 h-3 mr-1" />
                                      Preview
                                    </Button>
                                  )}
                                  <Button size="sm" className="focus-ring">
                                    <Download className="w-3 h-3 mr-1" />
                                    Download
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* All Resources */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  All Resources ({filteredResources.length})
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredResources.map((resource) => {
                    const TypeIcon = getTypeIcon(resource.type);

                    return (
                      <Card key={resource.id} className="hover:shadow-md transition-smooth">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <TypeIcon className="w-6 h-6 text-gray-600" />
                            </div>
                            <div className="flex-1 space-y-2">
                              <div className="flex items-start justify-between">
                                <h4 className="font-medium text-gray-900 line-clamp-2 text-sm">
                                  {resource.title}
                                </h4>
                                {resource.recent && (
                                  <Badge className="bg-green-100 text-green-800 text-xs ml-2">New</Badge>
                                )}
                              </div>
                              <p className="text-xs text-gray-600 line-clamp-2">{resource.description}</p>
                              <div className="flex items-center justify-between text-xs text-gray-500">
                                <div className="flex items-center gap-2">
                                  {resource.fileSize && <span>{resource.fileSize}</span>}
                                  <span>{formatDownloads(resource.downloadCount)} downloads</span>
                                </div>
                                <Button size="sm" className="focus-ring h-6 px-2 text-xs">
                                  <Download className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Popular Downloads */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Popular Downloads
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {popularDownloads.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm text-gray-900 line-clamp-1">
                          {item.title}
                        </div>
                        <div className="text-xs text-gray-500">{item.category}</div>
                      </div>
                      <div className="text-sm font-medium text-blue-600">
                        {formatDownloads(item.downloads)}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {quickLinks.map((link, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start h-auto p-3 focus-ring"
                    >
                      <link.icon className="w-4 h-4 mr-3 text-blue-600" />
                      <div className="text-left">
                        <div className="text-sm font-medium text-gray-900">{link.title}</div>
                        <div className="text-xs text-gray-500">{link.description}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
                    </Button>
                  ))}
                </CardContent>
              </Card>

              {/* Resource Request */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6 text-center">
                  <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2">Need Something Specific?</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Can&apos;t find the resource you need? Request custom documentation or technical support.
                  </p>
                  <Button size="sm" className="w-full focus-ring">
                    Request Resource
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Additional imports needed
import { Shield, Phone } from 'lucide-react';
