"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  TrendingUp,
  Building,
  MapPin,
  DollarSign,
  Clock,
  Award,
  Users,
  Briefcase,
  ArrowRight,
  Filter,
  Calendar,
  CheckCircle,
  Star
} from 'lucide-react';

const featuredStats = [
  { label: "Successful Projects", value: "250+", icon: CheckCircle, color: "green" },
  { label: "Total Project Value", value: "$2.8B", icon: DollarSign, color: "blue" },
  { label: "Geographic Coverage", value: "48 States", icon: MapPin, color: "orange" },
  { label: "Average ROI", value: "340%", icon: TrendingUp, color: "purple" }
];

const recentProjects = [
  {
    id: "1",
    title: "I-75 Bridge Rehabilitation",
    location: "Michigan",
    value: "$45M",
    duration: "18 months",
    category: "Infrastructure",
    status: "completed",
    savings: "35%",
    featured: true,
    description: "Complete rehabilitation of 12-span bridge using advanced polymer-modified materials for enhanced durability."
  },
  {
    id: "2", 
    title: "Denver Airport Runway Restoration",
    location: "Colorado",
    value: "$67M",
    duration: "24 months", 
    category: "Aviation",
    status: "completed",
    savings: "28%",
    featured: true,
    description: "Full runway surface restoration with specialized high-performance materials for extreme weather conditions."
  },
  {
    id: "3",
    title: "Port Authority Dock Repairs",
    location: "California",
    value: "$23M",
    duration: "12 months",
    category: "Marine",
    status: "ongoing",
    savings: "42%",
    featured: false,
    description: "Marine-grade repair solutions for critical port infrastructure exposed to saltwater conditions."
  }
];

const projectCategories = [
  { name: "All Projects", count: 250, active: true },
  { name: "Infrastructure", count: 89, active: false },
  { name: "Aviation", count: 45, active: false },
  { name: "Marine", count: 32, active: false },
  { name: "Industrial", count: 58, active: false },
  { name: "Municipal", count: 26, active: false }
];

export default function CaseStudiesHero() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'ongoing': return 'bg-blue-100 text-blue-800';
      case 'planning': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatColor = (color: string) => {
    const colors = {
      green: 'text-green-600',
      blue: 'text-blue-600', 
      orange: 'text-orange-600',
      purple: 'text-purple-600'
    };
    return colors[color as keyof typeof colors] || 'text-gray-600';
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10"></div>
      
      <div className="container mx-auto px-4 py-16 lg:py-24 relative">
        <div className="max-w-7xl mx-auto">
          {/* Main Hero Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - Hero Text */}
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge className="bg-gray-700 text-white border-gray-600">
                  <Briefcase className="w-3 h-3 mr-1" />
                  Success Stories
                </Badge>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  Proven Results in Real-World Projects
                </h1>
                <p className="text-xl lg:text-2xl text-gray-300 max-w-2xl">
                  Explore detailed case studies showcasing successful infrastructure projects, 
                  innovative solutions, and measurable outcomes across diverse applications.
                </p>
              </div>

              {/* Quick Search */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold">Find Relevant Projects</h3>
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by location, project type, or challenge..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white text-gray-900 border-0 focus-ring"
                    />
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white focus-ring">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
                
                {/* Category Pills */}
                <div className="flex flex-wrap gap-2">
                  {projectCategories.slice(0, 5).map((category) => (
                    <Badge 
                      key={category.name}
                      variant={activeCategory === category.name ? "default" : "outline"}
                      className={`cursor-pointer transition-colors ${
                        activeCategory === category.name 
                          ? "bg-orange-500 text-white border-orange-500" 
                          : "text-white border-white/30 hover:bg-white/20"
                      }`}
                      onClick={() => setActiveCategory(category.name)}
                    >
                      {category.name} ({category.count})
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white focus-ring">
                  Browse All Case Studies
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 focus-ring">
                  <Filter className="mr-2 w-4 h-4" />
                  Advanced Filters
                </Button>
              </div>
            </div>

            {/* Right Column - Recent Projects */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Recent Success Stories</h3>
                <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-white/10">
                  View All
                  <ArrowRight className="ml-1 w-3 h-3" />
                </Button>
              </div>
              
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <Card key={project.id} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-smooth">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-white line-clamp-1">{project.title}</h4>
                            <div className="flex items-center gap-3 text-sm text-gray-300 mt-1">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span>{project.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <DollarSign className="w-3 h-3" />
                                <span>{project.value}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {project.featured && (
                              <Star className="w-4 h-4 text-orange-400 fill-current" />
                            )}
                            <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                              {project.status}
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-300 line-clamp-2">{project.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{project.duration}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <TrendingUp className="w-3 h-3 text-green-400" />
                              <span>{project.savings} savings</span>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs text-gray-300 border-gray-500">
                            {project.category}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Statistics Row */}
          <div className="grid md:grid-cols-4 gap-6">
            {featuredStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/15 transition-smooth">
                  <stat.icon className={`w-8 h-8 mx-auto mb-3 ${getStatColor(stat.color)}`} />
                  <div className="text-2xl lg:text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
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
