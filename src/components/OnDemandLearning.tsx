"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Play,
  BookOpen,
  Search,
  Filter,
  Clock,
  Users,
  Star,
  Download,
  Bookmark,
  Eye,
  Grid,
  List,
  ChevronRight,
  Video,
  FileText,
  Headphones,
  Presentation,
  Award,
  TrendingUp,
  Calendar,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

interface LearningResource {
  id: string;
  title: string;
  type: 'video' | 'document' | 'webinar' | 'interactive' | 'podcast' | 'presentation';
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  duration: string;
  description: string;
  instructor?: string;
  views: number;
  rating: number;
  reviews: number;
  ceuCredits?: number;
  featured: boolean;
  trending: boolean;
  recent: boolean;
  thumbnailUrl?: string;
  tags: string[];
}

const onDemandResources: LearningResource[] = [
  {
    id: "1",
    title: "Structural Glazing Systems: Complete Installation Guide",
    type: "video",
    category: "Structural Systems",
    level: "Intermediate",
    duration: "45 min",
    description: "Comprehensive video guide covering installation techniques, common challenges, and quality control for structural glazing systems.",
    instructor: "Dr. Sarah Chen, PE",
    views: 3240,
    rating: 4.8,
    reviews: 127,
    ceuCredits: 1.0,
    featured: true,
    trending: true,
    recent: false,
    tags: ["Glazing", "Installation", "Quality Control", "Commercial"]
  },
  {
    id: "2", 
    title: "Bridge Joint Failure Analysis and Prevention",
    type: "webinar",
    category: "Infrastructure",
    level: "Advanced",
    duration: "90 min",
    description: "Deep dive into bridge joint failure modes, root cause analysis techniques, and preventive maintenance strategies.",
    instructor: "James Patterson, PE",
    views: 2890,
    rating: 4.9,
    reviews: 89,
    ceuCredits: 2.0,
    featured: true,
    trending: false,
    recent: true,
    tags: ["Bridge", "Failure Analysis", "Maintenance", "DOT"]
  },
  {
    id: "3",
    title: "Marine Environment Protection Systems",
    type: "presentation",
    category: "Marine Protection",
    level: "Intermediate", 
    duration: "35 min",
    description: "Interactive presentation on protective systems for marine environments, including material selection and application methods.",
    instructor: "Mike Rodriguez",
    views: 1950,
    rating: 4.7,
    reviews: 64,
    ceuCredits: 0.5,
    featured: false,
    trending: true,
    recent: false,
    tags: ["Marine", "Saltwater", "Corrosion", "Protection"]
  },
  {
    id: "4",
    title: "SpecChem Product Specification Guide 2025",
    type: "document",
    category: "Product Information",
    level: "Beginner",
    duration: "30 min read",
    description: "Comprehensive specification guide covering all SpecChem products with technical data, application guidelines, and selection criteria.",
    views: 4520,
    rating: 4.6,
    reviews: 203,
    featured: false,
    trending: false,
    recent: true,
    tags: ["Specifications", "Product Guide", "Technical Data", "Selection"]
  },
  {
    id: "5",
    title: "Safety Protocols in Chemical-Resistant Applications",
    type: "interactive",
    category: "Safety & Training",
    level: "Advanced",
    duration: "60 min",
    description: "Interactive training module on safety protocols when working with chemical-resistant systems in industrial environments.",
    instructor: "Lisa Thompson, PE",
    views: 2340,
    rating: 4.8,
    reviews: 95,
    ceuCredits: 1.5,
    featured: false,
    trending: false,
    recent: false,
    tags: ["Safety", "Chemical Resistance", "Industrial", "Protocols"]
  },
  {
    id: "6",
    title: "Airport Runway Joint Systems Podcast Series",
    type: "podcast",
    category: "Aviation",
    level: "Expert",
    duration: "Series (6 episodes)",
    description: "6-part podcast series covering all aspects of airport runway joint systems, FAA compliance, and maintenance best practices.",
    instructor: "Aviation Team",
    views: 1680,
    rating: 4.9,
    reviews: 34,
    ceuCredits: 3.0,
    featured: true,
    trending: false,
    recent: true,
    tags: ["Aviation", "FAA", "Runway", "Podcast", "Series"]
  }
];

const categories = [
  { name: "All Categories", count: 6 },
  { name: "Structural Systems", count: 1 },
  { name: "Infrastructure", count: 1 },
  { name: "Marine Protection", count: 1 },
  { name: "Product Information", count: 1 },
  { name: "Safety & Training", count: 1 },
  { name: "Aviation", count: 1 }
];

const learningPaths = [
  {
    title: "New Professional Track",
    description: "Essential knowledge for construction professionals new to structural sealants",
    modules: 8,
    duration: "12 hours",
    ceuCredits: 12,
    participants: 1250,
    completion: 89,
    color: "bg-green-50 border-green-200"
  },
  {
    title: "Bridge Specialist Path",
    description: "Comprehensive training for bridge and highway infrastructure specialists",
    modules: 12,
    duration: "18 hours",
    ceuCredits: 18,
    participants: 680,
    completion: 92,
    color: "bg-blue-50 border-blue-200"
  },
  {
    title: "Marine Expert Path",
    description: "Advanced training for marine and coastal infrastructure applications",
    modules: 10,
    duration: "15 hours",
    ceuCredits: 15,
    participants: 340,
    completion: 87,
    color: "bg-purple-50 border-purple-200"
  },
  {
    title: "Aviation Professional Path",
    description: "Specialized certification for airport and aviation facility applications",
    modules: 14,
    duration: "21 hours", 
    ceuCredits: 21,
    participants: 290,
    completion: 94,
    color: "bg-orange-50 border-orange-200"
  }
];

export default function OnDemandLearning() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [selectedType, setSelectedType] = useState('All Types');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const types = ['All Types', 'Video', 'Webinar', 'Document', 'Interactive', 'Podcast', 'Presentation'];

  const filteredResources = onDemandResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All Categories' || resource.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All Levels' || resource.level === selectedLevel;
    const matchesType = selectedType === 'All Types' || 
                       resource.type.toLowerCase() === selectedType.toLowerCase();
    
    return matchesSearch && matchesCategory && matchesLevel && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'webinar': return Presentation;
      case 'document': return FileText;
      case 'interactive': return Grid;
      case 'podcast': return Headphones;
      case 'presentation': return BookOpen;
      default: return Play;
    }
  };

  const formatViews = (views: number) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`;
    }
    return views.toString();
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            On-Demand Learning Library
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access our comprehensive library of training videos, webinars, documentation, 
            and interactive content available 24/7 to support your professional development.
          </p>
        </div>

        {/* Learning Stats */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-blue-600 mb-1">200+</div>
              <div className="text-sm text-gray-600">Video Courses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-green-600 mb-1">150+</div>
              <div className="text-sm text-gray-600">Webinars</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-purple-600 mb-1">75+</div>
              <div className="text-sm text-gray-600">Interactive Modules</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-orange-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">CEU Hours Available</div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            {/* Search Bar */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search courses, topics, or instructors..."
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
                Filters
              </Button>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="flex flex-wrap gap-4 pt-4 border-t">
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 text-sm border rounded focus-ring"
                >
                  {categories.map(category => (
                    <option key={category.name} value={category.name}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>

                <select 
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-3 py-2 text-sm border rounded focus-ring"
                >
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>

                <select 
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-2 text-sm border rounded focus-ring"
                >
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                <div className="flex border rounded ml-auto">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none focus-ring"
                  >
                    <Grid className="w-4 h-4" />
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
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="max-w-7xl mx-auto mb-6">
          <p className="text-gray-600">
            Showing {filteredResources.length} of {onDemandResources.length} learning resources
          </p>
        </div>

        {/* Learning Resources */}
        <div className="max-w-7xl mx-auto mb-16">
          {viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => {
                const TypeIcon = getTypeIcon(resource.type);

                return (
                  <Card key={resource.id} className="overflow-hidden hover:shadow-lg transition-smooth">
                    {/* Resource Thumbnail */}
                    <div className="h-48 bg-gradient-to-br from-gray-600 to-gray-800 relative">
                      <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                        <Badge className="bg-blue-100 text-blue-800 text-xs">
                          <TypeIcon className="w-3 h-3 mr-1" />
                          {resource.type}
                        </Badge>
                        <div className="flex gap-1">
                          {resource.featured && (
                            <Badge className="bg-orange-100 text-orange-800 text-xs">Featured</Badge>
                          )}
                          {resource.trending && (
                            <Badge className="bg-red-100 text-red-800 text-xs">Trending</Badge>
                          )}
                          {resource.recent && (
                            <Badge className="bg-green-100 text-green-800 text-xs">New</Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-black/30 rounded-full flex items-center justify-center hover:bg-black/40 transition-colors cursor-pointer">
                          <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                      </div>

                      <div className="absolute bottom-4 right-4">
                        <Badge className="bg-black/60 text-white text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          {resource.duration}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          {resource.level}
                        </Badge>
                        {resource.ceuCredits && (
                          <Badge className="bg-purple-100 text-purple-800 text-xs">
                            {resource.ceuCredits} CEUs
                          </Badge>
                        )}
                      </div>
                      
                      <CardTitle className="text-lg leading-tight line-clamp-2">
                        {resource.title}
                      </CardTitle>
                      
                      <CardDescription className="line-clamp-2">
                        {resource.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      {/* Instructor */}
                      {resource.instructor && (
                        <div className="text-sm text-gray-600">
                          <span>Instructor: </span>
                          <span className="font-medium text-gray-900">{resource.instructor}</span>
                        </div>
                      )}

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>{formatViews(resource.views)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-400" />
                            <span>{resource.rating}</span>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost" className="p-1 focus-ring">
                          <Bookmark className="w-3 h-3" />
                        </Button>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" className="flex-1 focus-ring">
                          <Play className="w-3 h-3 mr-1" />
                          Start Learning
                        </Button>
                        <Button size="sm" variant="outline" className="focus-ring">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredResources.map((resource) => {
                const TypeIcon = getTypeIcon(resource.type);

                return (
                  <Card key={resource.id} className="hover:shadow-md transition-smooth">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        {/* Thumbnail */}
                        <div className="w-32 h-24 bg-gradient-to-br from-gray-600 to-gray-800 rounded flex-shrink-0 relative">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Play className="w-8 h-8 text-white" />
                          </div>
                          <div className="absolute bottom-2 right-2">
                            <Badge className="bg-black/60 text-white text-xs">
                              {resource.duration}
                            </Badge>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-blue-100 text-blue-800 text-xs">
                                  <TypeIcon className="w-3 h-3 mr-1" />
                                  {resource.type}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {resource.level}
                                </Badge>
                                {resource.ceuCredits && (
                                  <Badge className="bg-purple-100 text-purple-800 text-xs">
                                    {resource.ceuCredits} CEUs
                                  </Badge>
                                )}
                              </div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                {resource.title}
                              </h3>
                              <p className="text-gray-600 line-clamp-2">{resource.description}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              {resource.instructor && (
                                <span>By {resource.instructor}</span>
                              )}
                              <div className="flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                <span>{formatViews(resource.views)} views</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span>{resource.rating} ({resource.reviews})</span>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="focus-ring">
                                <Bookmark className="w-3 h-3" />
                              </Button>
                              <Button size="sm" className="focus-ring">
                                <Play className="w-3 h-3 mr-1" />
                                Start Learning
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
          )}

          {/* No Results */}
          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSearchQuery('');
                  setSelectedCategory('All Categories');
                  setSelectedLevel('All Levels');
                  setSelectedType('All Types');
                }}
                className="focus-ring"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>

        {/* Learning Paths */}
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Structured Learning Paths
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow curated learning paths designed to build expertise progressively 
              in specific areas of structural systems and protective technologies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {learningPaths.map((path, index) => (
              <Card key={index} className={`${path.color} hover:shadow-md transition-smooth`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{path.title}</h4>
                      <p className="text-gray-600 line-clamp-2">{path.description}</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800 text-xs">
                      {path.completion}% avg completion
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center mb-4">
                    <div>
                      <div className="text-lg font-bold text-gray-900">{path.modules}</div>
                      <div className="text-xs text-gray-600">Modules</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">{path.duration}</div>
                      <div className="text-xs text-gray-600">Duration</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">{path.ceuCredits}</div>
                      <div className="text-xs text-gray-600">CEU Credits</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      {path.participants.toLocaleString()} enrolled
                    </div>
                    <Button size="sm" className="focus-ring">
                      Start Path
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
