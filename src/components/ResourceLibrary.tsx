"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search,
  Download,
  Eye,
  Calendar,
  Clock,
  Star,
  FileText,
  BookOpen,
  Video,
  TrendingUp,
  Users,
  ArrowRight,
  Grid3X3,
  List
} from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  type: 'whitepaper' | 'guide' | 'video' | 'case-study' | 'article';
  category: string;
  description: string;
  author: string;
  publishDate: string;
  readTime: string;
  downloads: number;
  views: number;
  rating: number;
  tags: string[];
  featured: boolean;
  trending: boolean;
  fileSize?: string;
  duration?: string;
}

const resourceLibrary: Resource[] = [
  {
    id: "1",
    title: "Advanced Polymer Science in Construction Materials",
    type: "whitepaper",
    category: "Research Papers",
    description: "Comprehensive analysis of polymer-modified construction materials and their long-term performance characteristics.",
    author: "Dr. Sarah Chen",
    publishDate: "2025-08-25",
    readTime: "22 min read",
    downloads: 2890,
    views: 8900,
    rating: 4.8,
    tags: ["Polymer Science", "Materials", "Research"],
    featured: true,
    trending: true,
    fileSize: "3.2 MB"
  },
  {
    id: "2",
    title: "DOT Specification Compliance Checklist",
    type: "guide",
    category: "Compliance",
    description: "Step-by-step guide to ensuring your projects meet all DOT requirements across all 50 states.",
    author: "Michael Rodriguez",
    publishDate: "2025-08-20",
    readTime: "15 min read",
    downloads: 3250,
    views: 12100,
    rating: 4.9,
    tags: ["DOT", "Compliance", "Checklist"],
    featured: true,
    trending: true,
    fileSize: "2.1 MB"
  },
  {
    id: "3",
    title: "Crack Repair Techniques Masterclass",
    type: "video",
    category: "Training",
    description: "Professional training video covering advanced crack repair techniques for infrastructure applications.",
    author: "James Thompson",
    publishDate: "2025-08-18",
    readTime: "45 min watch",
    downloads: 1850,
    views: 6700,
    rating: 4.7,
    tags: ["Crack Repair", "Training", "Infrastructure"],
    featured: false,
    trending: true,
    duration: "45 minutes"
  },
  {
    id: "4",
    title: "Highway Bridge Joint Restoration Case Study",
    type: "case-study",
    category: "Infrastructure",
    description: "Complete project analysis of the I-95 bridge joint restoration using advanced sealing technologies.",
    author: "Lisa Park",
    publishDate: "2025-08-15",
    readTime: "18 min read",
    downloads: 2100,
    views: 7800,
    rating: 4.6,
    tags: ["Bridge", "Joint Sealing", "Highway"],
    featured: true,
    trending: false,
    fileSize: "4.8 MB"
  },
  {
    id: "5",
    title: "Sustainable Construction Materials Trends 2025",
    type: "article",
    category: "Sustainability",
    description: "Analysis of emerging trends in sustainable construction materials and their market adoption.",
    author: "Dr. Emily Watson",
    publishDate: "2025-08-12",
    readTime: "12 min read",
    downloads: 1650,
    views: 5400,
    rating: 4.5,
    tags: ["Sustainability", "Trends", "Green Building"],
    featured: false,
    trending: false,
    fileSize: "1.8 MB"
  },
  {
    id: "6",
    title: "Quality Control Best Practices Manual",
    type: "guide",
    category: "Quality Control",
    description: "Comprehensive manual covering quality control procedures for material application and testing.",
    author: "Robert Kim",
    publishDate: "2025-08-10",
    readTime: "28 min read",
    downloads: 2400,
    views: 9200,
    rating: 4.8,
    tags: ["Quality Control", "Testing", "Best Practices"],
    featured: false,
    trending: false,
    fileSize: "5.1 MB"
  },
  {
    id: "7",
    title: "Airport Runway Maintenance Best Practices",
    type: "video",
    category: "Aviation",
    description: "Expert demonstration of runway maintenance techniques and material selection for airport applications.",
    author: "Captain David Rodriguez",
    publishDate: "2025-08-08",
    readTime: "38 min watch",
    downloads: 980,
    views: 3200,
    rating: 4.4,
    tags: ["Airport", "Runway", "Maintenance"],
    featured: false,
    trending: false,
    duration: "38 minutes"
  },
  {
    id: "8",
    title: "Winter Weather Material Performance Study",
    type: "whitepaper",
    category: "Research Papers",
    description: "Research study on material performance in extreme winter conditions across northern climates.",
    author: "Dr. Anna Kowalski",
    publishDate: "2025-08-05",
    readTime: "20 min read",
    downloads: 1450,
    views: 4900,
    rating: 4.6,
    tags: ["Winter", "Performance", "Climate"],
    featured: false,
    trending: false,
    fileSize: "2.9 MB"
  }
];

const categories = ["All Categories", "Research Papers", "Compliance", "Training", "Infrastructure", "Sustainability", "Quality Control", "Aviation"];
const types = ["All Types", "Whitepaper", "Guide", "Video", "Case Study", "Article"];
const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "popular", label: "Most Popular" },
  { value: "downloads", label: "Most Downloaded" },
  { value: "rating", label: "Highest Rated" }
];

export default function ResourceLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedType, setSelectedType] = useState('All Types');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const filteredResources = resourceLibrary
    .filter(resource => {
      const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'All Categories' || resource.category === selectedCategory;
      const matchesType = selectedType === 'All Types' || resource.type === selectedType.toLowerCase().replace(' ', '-');
      const matchesFeatured = !showFeaturedOnly || resource.featured;
      return matchesSearch && matchesCategory && matchesType && matchesFeatured;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime();
        case 'popular':
          return b.views - a.views;
        case 'downloads':
          return b.downloads - a.downloads;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
        default:
          return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
      }
    });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'whitepaper': return <FileText className="w-4 h-4" />;
      case 'guide': return <BookOpen className="w-4 h-4" />;
      case 'video': return <Video className="w-4 h-4" />;
      case 'case-study': return <TrendingUp className="w-4 h-4" />;
      case 'article': return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'whitepaper': return 'bg-purple-100 text-purple-800';
      case 'guide': return 'bg-blue-100 text-blue-800';
      case 'video': return 'bg-green-100 text-green-800';
      case 'case-study': return 'bg-orange-100 text-orange-800';
      case 'article': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
            Complete Resource Library
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse, search, and filter our comprehensive collection of technical resources, 
            research papers, training materials, and industry insights.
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
                  placeholder="Search resources, topics, authors..."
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

            {/* Filters */}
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

              {/* Type Filter */}
              <div className="flex gap-2 flex-wrap">
                {types.slice(0, 4).map((type) => (
                  <Button
                    key={type}
                    variant={selectedType === type ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedType(type)}
                    className="focus-ring"
                  >
                    {type}
                  </Button>
                ))}
              </div>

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
              Showing {filteredResources.length} of {resourceLibrary.length} resources
            </p>
            <Button variant="outline" size="sm" className="focus-ring">
              <Download className="w-4 h-4 mr-2" />
              Export Results
            </Button>
          </div>
        </div>

        {/* Resources Grid/List */}
        <div className="max-w-7xl mx-auto">
          {viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="hover:shadow-lg transition-smooth">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={`${getTypeColor(resource.type)}`}>
                        {getTypeIcon(resource.type)}
                        <span className="ml-1 capitalize">{resource.type.replace('-', ' ')}</span>
                      </Badge>
                      <div className="flex gap-1">
                        {resource.featured && (
                          <Badge className="bg-orange-100 text-orange-800 text-xs">
                            <Star className="w-3 h-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                        {resource.trending && (
                          <Badge className="bg-red-100 text-red-800 text-xs">Trending</Badge>
                        )}
                      </div>
                    </div>
                    
                    <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
                    <CardDescription className="text-sm">{resource.category}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 line-clamp-3">{resource.description}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{resource.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{resource.publishDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{resource.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="w-3 h-3" />
                        <span>{formatNumber(resource.downloads)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400" />
                        <span>{resource.rating}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {resource.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1 focus-ring">
                        {resource.type === 'video' ? 'Watch' : 'Read'}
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
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="hover:shadow-md transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${getTypeColor(resource.type)} bg-opacity-20 flex-shrink-0`}>
                        {getTypeIcon(resource.type)}
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{resource.title}</h3>
                            <p className="text-sm text-gray-600">{resource.category} • {resource.author}</p>
                          </div>
                          <div className="flex gap-2">
                            {resource.featured && (
                              <Badge className="bg-orange-100 text-orange-800 text-xs">Featured</Badge>
                            )}
                            {resource.trending && (
                              <Badge className="bg-red-100 text-red-800 text-xs">Trending</Badge>
                            )}
                          </div>
                        </div>
                        
                        <p className="text-gray-600 line-clamp-2">{resource.description}</p>
                        
                        <div className="flex items-center gap-6 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{resource.readTime}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Download className="w-4 h-4" />
                            <span>{formatNumber(resource.downloads)} downloads</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{formatNumber(resource.views)} views</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span>{resource.rating}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {resource.tags.slice(0, 4).map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex gap-2">
                            <Button size="sm" className="focus-ring">
                              {resource.type === 'video' ? 'Watch' : 'Read'}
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
          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search terms or filters</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSearchTerm(''); 
                  setSelectedCategory('All Categories'); 
                  setSelectedType('All Types');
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
        {filteredResources.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="focus-ring">
              Load More Resources
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
