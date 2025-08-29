"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  BookOpen,
  FileText,
  Video,
  Download,
  Users,
  TrendingUp,
  Calendar,
  Star,
  ArrowRight,
  Clock,
  Eye
} from 'lucide-react';

const featuredContent = [
  {
    id: "1",
    title: "2025 Infrastructure Trends Report",
    type: "whitepaper",
    category: "Industry Insights",
    description: "Comprehensive analysis of infrastructure investment trends and material innovations shaping the construction industry.",
    readTime: "12 min read",
    downloads: "2.3k",
    views: "8.5k",
    publishDate: "2025-08-15",
    featured: true,
    tags: ["Infrastructure", "Trends", "Market Analysis"]
  },
  {
    id: "2", 
    title: "Joint Sealing Best Practices Guide",
    type: "guide",
    category: "Technical Resources",
    description: "Step-by-step guide to proper joint sealing techniques for maximum durability and performance.",
    readTime: "8 min read", 
    downloads: "1.8k",
    views: "6.2k",
    publishDate: "2025-08-10",
    featured: true,
    tags: ["Joint Sealing", "Best Practices", "Technical"]
  },
  {
    id: "3",
    title: "Crack Repair Masterclass Series",
    type: "video",
    category: "Training",
    description: "Complete video series covering advanced crack repair techniques and product selection criteria.",
    readTime: "45 min watch",
    downloads: "950",
    views: "4.1k", 
    publishDate: "2025-07-28",
    featured: true,
    tags: ["Crack Repair", "Training", "Video Series"]
  }
];

const quickStats = [
  { label: "Resources Available", value: "850+", icon: BookOpen },
  { label: "Monthly Downloads", value: "12.5k", icon: Download },
  { label: "Expert Contributors", value: "45", icon: Users },
  { label: "Success Stories", value: "200+", icon: TrendingUp }
];

export default function ResourcesHero() {
  const [searchTerm, setSearchTerm] = useState('');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'whitepaper': return <FileText className="w-4 h-4" />;
      case 'guide': return <BookOpen className="w-4 h-4" />;
      case 'video': return <Video className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'whitepaper': return 'bg-purple-100 text-purple-800';
      case 'guide': return 'bg-blue-100 text-blue-800';
      case 'video': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10"></div>
      
      <div className="container mx-auto px-4 py-16 lg:py-24 relative">
        {/* Main Hero Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - Hero Text */}
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge className="bg-blue-600 text-white border-blue-500">
                  <BookOpen className="w-3 h-3 mr-1" />
                  SpecPros Resource Hub
                </Badge>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  Expert Knowledge at Your Fingertips
                </h1>
                <p className="text-xl lg:text-2xl text-blue-100 max-w-2xl">
                  Access comprehensive technical resources, industry insights, and best practices 
                  from SpecChem&apos;s team of material science experts and field specialists.
                </p>
              </div>

              {/* Quick Search */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold">Quick Resource Search</h3>
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search whitepapers, guides, videos..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white text-gray-900 border-0 focus-ring"
                    />
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white focus-ring">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Infrastructure", "Joint Sealing", "Crack Repair", "DOT Specs"].map((tag) => (
                    <Badge key={tag} variant="outline" className="text-white border-white/30 hover:bg-white/20 cursor-pointer">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white focus-ring">
                  Browse All Resources
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 focus-ring">
                  <Calendar className="mr-2 w-4 h-4" />
                  Schedule Expert Consultation
                </Button>
              </div>
            </div>

            {/* Right Column - Featured Resources */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Featured This Week</h3>
                <Button variant="ghost" className="text-blue-200 hover:text-white hover:bg-white/10">
                  View All
                  <ArrowRight className="ml-1 w-3 h-3" />
                </Button>
              </div>
              
              <div className="space-y-4">
                {featuredContent.map((content) => (
                  <Card key={content.id} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-smooth">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${getTypeColor(content.type)} bg-opacity-20`}>
                          {getTypeIcon(content.type)}
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-white line-clamp-2">{content.title}</h4>
                              <p className="text-sm text-blue-200">{content.category}</p>
                            </div>
                            <Star className="w-4 h-4 text-orange-400 fill-current flex-shrink-0 ml-2" />
                          </div>
                          
                          <p className="text-sm text-blue-100 line-clamp-2">{content.description}</p>
                          
                          <div className="flex items-center gap-4 text-xs text-blue-200">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {content.readTime}
                            </div>
                            <div className="flex items-center gap-1">
                              <Download className="w-3 h-3" />
                              {content.downloads}
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {content.views}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {content.tags.slice(0, 2).map((tag, index) => (
                              <Badge key={index} className="text-xs bg-blue-700 text-blue-100 border-blue-600">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/15 transition-smooth">
                  <stat.icon className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                  <div className="text-2xl lg:text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-blue-200">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-white">
          <path d="M0,60 C400,120 800,0 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
