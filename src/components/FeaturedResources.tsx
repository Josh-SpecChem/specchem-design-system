"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileText,
  Download,
  Eye,
  Calendar,
  Clock,
  Star,
  TrendingUp,
  BookOpen,
  Video,
  Users,
  ArrowRight,
  Heart,
  Share2
} from 'lucide-react';

interface FeaturedResource {
  id: string;
  title: string;
  type: 'whitepaper' | 'guide' | 'video' | 'case-study';
  category: string;
  description: string;
  author: string;
  authorTitle: string;
  publishDate: string;
  readTime: string;
  downloads: number;
  views: number;
  rating: number;
  featured: boolean;
  trending: boolean;
  tags: string[];
  thumbnail: string;
  excerpt: string;
}

const featuredResources: FeaturedResource[] = [
  {
    id: "1",
    title: "The Complete Guide to Infrastructure Crack Repair",
    type: "guide",
    category: "Technical Guides",
    description: "Comprehensive 50-page guide covering everything from crack assessment to long-term maintenance strategies.",
    author: "Dr. Sarah Chen",
    authorTitle: "Senior Materials Engineer",
    publishDate: "2025-08-20",
    readTime: "25 min read",
    downloads: 3240,
    views: 12500,
    rating: 4.8,
    featured: true,
    trending: true,
    tags: ["Crack Repair", "Infrastructure", "Best Practices"],
    thumbnail: "/images/crack-repair-guide.jpg",
    excerpt: "Learn the proven methodologies that have helped engineers achieve 95% success rates in infrastructure crack repair projects..."
  },
  {
    id: "2", 
    title: "2025 Highway Infrastructure Investment Trends",
    type: "whitepaper",
    category: "Industry Reports",
    description: "In-depth analysis of $1.2 trillion infrastructure investment and its impact on material specifications.",
    author: "Michael Rodriguez",
    authorTitle: "Market Research Director",
    publishDate: "2025-08-15",
    readTime: "18 min read",
    downloads: 2890,
    views: 9800,
    rating: 4.9,
    featured: true,
    trending: true,
    tags: ["Infrastructure", "Investment", "Market Analysis"],
    thumbnail: "/images/infrastructure-trends.jpg",
    excerpt: "Discover how the largest infrastructure investment in decades is reshaping material requirements and creating new opportunities..."
  },
  {
    id: "3",
    title: "Joint Sealing Masterclass: Advanced Techniques",
    type: "video",
    category: "Training Videos",
    description: "3-part video series featuring expert demonstrations of advanced joint sealing techniques for maximum durability.",
    author: "James Thompson",
    authorTitle: "Technical Training Manager",
    publishDate: "2025-08-10",
    readTime: "45 min watch",
    downloads: 1950,
    views: 7800,
    rating: 4.7,
    featured: true,
    trending: false,
    tags: ["Joint Sealing", "Training", "Video Series"],
    thumbnail: "/images/joint-sealing-video.jpg",
    excerpt: "Master the techniques used by industry professionals to achieve superior joint sealing results in challenging conditions..."
  },
  {
    id: "4",
    title: "Denver International Airport Runway Restoration",
    type: "case-study",
    category: "Case Studies", 
    description: "Complete project breakdown of the $45M runway restoration using advanced polymer-modified materials.",
    author: "Lisa Park",
    authorTitle: "Project Engineering Lead",
    publishDate: "2025-07-28",
    readTime: "12 min read",
    downloads: 2150,
    views: 8900,
    rating: 4.6,
    featured: true,
    trending: false,
    tags: ["Airport", "Case Study", "Runway Repair"],
    thumbnail: "/images/denver-airport-case.jpg",
    excerpt: "See how innovative material solutions delivered 40% faster installation and 25% longer service life in this major airport project..."
  }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'whitepaper': return <FileText className="w-4 h-4" />;
    case 'guide': return <BookOpen className="w-4 h-4" />;
    case 'video': return <Video className="w-4 h-4" />;
    case 'case-study': return <TrendingUp className="w-4 h-4" />;
    default: return <FileText className="w-4 h-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'whitepaper': return 'bg-purple-100 text-purple-800';
    case 'guide': return 'bg-blue-100 text-blue-800';
    case 'video': return 'bg-green-100 text-green-800';
    case 'case-study': return 'bg-orange-100 text-orange-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function FeaturedResources() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev => 
      prev.includes(id) 
        ? prev.filter(fId => fId !== id)
        : [...prev, id]
    );
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Featured Resources
          </h2>
          <p className="text-xl text-gray-600">
            Hand-picked by our experts - the most valuable and impactful resources 
            for construction professionals and material specifiers.
          </p>
        </div>

        {/* Featured Resources Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {featuredResources.map((resource) => (
              <Card key={resource.id} className="overflow-hidden hover:shadow-lg transition-smooth">
                {/* Thumbnail/Header */}
                <div className="relative h-48 bg-gradient-to-br from-blue-500 to-indigo-600">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <div className="flex gap-2">
                      <Badge className={`${getTypeColor(resource.type)}`}>
                        {getTypeIcon(resource.type)}
                        <span className="ml-1 capitalize">{resource.type.replace('-', ' ')}</span>
                      </Badge>
                      {resource.trending && (
                        <Badge className="bg-red-100 text-red-800">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost" 
                        className="bg-white/20 hover:bg-white/30 text-white border-0"
                        onClick={() => toggleFavorite(resource.id)}
                      >
                        <Heart className={`w-4 h-4 ${favoriteIds.includes(resource.id) ? 'fill-current text-red-400' : ''}`} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-white/20 hover:bg-white/30 text-white border-0"
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Content Preview Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-lg font-semibold mb-1 line-clamp-2">{resource.title}</h3>
                    <p className="text-sm text-blue-100">{resource.category}</p>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <CardDescription className="flex items-center gap-4 text-sm mb-2">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{resource.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{resource.publishDate}</span>
                    </div>
                  </CardDescription>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">{resource.excerpt}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Metrics */}
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{resource.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="w-3 h-3" />
                        <span>{formatNumber(resource.downloads)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        <span>{formatNumber(resource.views)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{resource.rating}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {resource.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-700">
                          {resource.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{resource.author}</div>
                        <div className="text-xs text-gray-600">{resource.authorTitle}</div>
                      </div>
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
                </CardContent>
              </Card>
            ))}
          </div>

          {/* More Resources CTA */}
          <div className="text-center">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Explore Our Complete Resource Library
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Access over 850 technical resources, whitepapers, training materials, 
                and case studies curated by our team of experts.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="focus-ring">
                  Browse All Resources
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="focus-ring">
                  <Star className="mr-2 w-4 h-4" />
                  View Most Popular
                </Button>
              </div>
            </div>
          </div>

          {/* Resource Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {featuredResources.reduce((acc, r) => acc + r.downloads, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {(featuredResources.reduce((acc, r) => acc + r.rating, 0) / featuredResources.length).toFixed(1)}
              </div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">
                {featuredResources.reduce((acc, r) => acc + r.views, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Views</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {new Set(featuredResources.map(r => r.author)).size}
              </div>
              <div className="text-sm text-gray-600">Expert Authors</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
