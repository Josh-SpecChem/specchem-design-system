"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  GraduationCap,
  Calendar,
  Users,
  Award,
  Search,
  MapPin,
  Clock,
  BookOpen,
  Video,
  FileText,
  Star,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Play,
  Download,
  Globe,
  Zap,
  Target,
  Trophy
} from 'lucide-react';

const heroStats = [
  { label: "Active SpecMasters", value: "12,400+", icon: Users, color: "text-blue-600" },
  { label: "Training Programs", value: "47", icon: BookOpen, color: "text-green-600" },
  { label: "Annual Events", value: "150+", icon: Calendar, color: "text-purple-600" },
  { label: "Certification Levels", value: "6", icon: Award, color: "text-orange-600" }
];

const featuredPrograms = [
  {
    title: "Advanced Bridge Joint Systems",
    type: "Live Workshop",
    date: "September 15, 2025",
    time: "9:00 AM - 4:00 PM EST",
    location: "Chicago, IL",
    instructor: "Dr. James Patterson",
    level: "Advanced",
    spots: 8,
    ceuCredits: 6.0,
    price: "$485",
    description: "Comprehensive hands-on training covering installation, troubleshooting, and performance optimization for bridge joint systems.",
    highlights: ["Hands-on installation practice", "Real-world case studies", "Performance testing methods"],
    image: "/images/bridge-training.jpg"
  },
  {
    title: "Structural Glazing Fundamentals",
    type: "Virtual Course",
    date: "September 22, 2025", 
    time: "1:00 PM - 5:00 PM EST",
    location: "Virtual",
    instructor: "Sarah Chen, PE",
    level: "Intermediate",
    spots: 25,
    ceuCredits: 4.0,
    price: "$295",
    description: "Essential principles and best practices for structural glazing applications in commercial construction.",
    highlights: ["Live demonstrations", "Q&A with experts", "Digital resources included"],
    image: "/images/glazing-training.jpg"
  },
  {
    title: "Marine Coating Systems Mastery",
    type: "Field Training",
    date: "October 5, 2025",
    time: "8:00 AM - 5:00 PM EST",
    location: "Port of Long Beach, CA",
    instructor: "Mike Rodriguez",
    level: "Expert",
    spots: 12,
    ceuCredits: 8.0,
    price: "$675",
    description: "On-site training at active marine facility covering advanced coating applications and environmental considerations.",
    highlights: ["Real marine environment", "Equipment operation training", "Safety certification included"],
    image: "/images/marine-training.jpg"
  }
];

const quickActions = [
  {
    title: "Find Local Events",
    description: "Search training events near you",
    icon: MapPin,
    color: "bg-blue-50 text-blue-600",
    action: "Search Events"
  },
  {
    title: "On-Demand Library",
    description: "Access 200+ recorded sessions",
    icon: Video,
    color: "bg-green-50 text-green-600",
    action: "Browse Library"
  },
  {
    title: "Certification Path",
    description: "Plan your SpecMasters journey",
    icon: Target,
    color: "bg-purple-50 text-purple-600",
    action: "View Paths"
  },
  {
    title: "CEU Tracker",
    description: "Track your continuing education",
    icon: Trophy,
    color: "bg-orange-50 text-orange-600",
    action: "View Progress"
  }
];

export default function TrainingHero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');

  const typeOptions = ['All Types', 'Live Workshop', 'Virtual Course', 'Field Training', 'Webinar'];

  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-blue-800 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/20">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
      </div>

      <div className="relative container mx-auto px-4 py-16 lg:py-24">
        {/* Main Hero Content */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Main Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-100 text-blue-800 px-3 py-1">
                    <GraduationCap className="w-4 h-4 mr-1" />
                    SpecMasters Training
                  </Badge>
                  <Badge className="bg-green-100 text-green-800 px-3 py-1">
                    CEU Accredited
                  </Badge>
                </div>

                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  Master the Science of 
                  <span className="block text-blue-300">Infrastructure Solutions</span>
                </h1>

                <p className="text-xl lg:text-2xl text-gray-200 leading-relaxed">
                  Join the elite SpecMasters network. Access world-class training, earn professional credentials, 
                  and advance your expertise in structural systems and protective technologies.
                </p>
              </div>

              {/* Hero Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {heroStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center mx-auto mb-3">
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Search Bar */}
              <div className="max-w-2xl">
                <div className="bg-white/10 backdrop-blur rounded-lg p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-3">Find Your Next Training</h3>
                  
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search courses, topics, or instructors..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-white/20 border-white/20 text-white placeholder-gray-300 focus:bg-white/30 focus-ring"
                      />
                    </div>
                    <select 
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="px-4 py-2 bg-white/20 border border-white/20 rounded text-white focus-ring"
                    >
                      {typeOptions.map(type => (
                        <option key={type} value={type} className="bg-gray-800 text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white focus-ring">
                    Search Training Programs
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-4 bg-white/10 border-white/20 hover:bg-white/20 text-left group focus-ring"
                  >
                    <div className="space-y-2">
                      <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <action.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-white text-sm">{action.title}</div>
                        <div className="text-xs text-gray-300">{action.description}</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Right Column - Featured Programs */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl font-bold text-white mb-2">Featured Training Programs</h2>
                <p className="text-gray-300">Upcoming courses with limited availability</p>
              </div>

              <div className="space-y-4">
                {featuredPrograms.map((program, index) => (
                  <Card key={index} className="bg-white/10 backdrop-blur border-white/20 overflow-hidden hover:bg-white/15 transition-smooth">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge className="bg-blue-100 text-blue-800 text-xs">
                              {program.type}
                            </Badge>
                            <Badge className="bg-orange-100 text-orange-800 text-xs">
                              {program.level}
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold text-white">{program.title}</h3>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-green-300">{program.price}</div>
                          <div className="text-xs text-gray-300">{program.ceuCredits} CEUs</div>
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-4 text-sm text-gray-300">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{program.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{program.time}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-300">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{program.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{program.spots} spots left</span>
                          </div>
                        </div>

                        <p className="text-sm text-gray-200 line-clamp-2">{program.description}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-400">
                          Instructor: {program.instructor}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/20 focus-ring">
                            Details
                          </Button>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white focus-ring">
                            Register
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/20 focus-ring">
                  View All Training Programs
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="max-w-7xl mx-auto mt-16 pt-12 border-t border-white/20">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Ready to Become a SpecMaster?</h3>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Join thousands of professionals advancing their careers through expert-led training and certification programs.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white focus-ring">
                <GraduationCap className="mr-2 w-5 h-5" />
                Start Your Journey
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/20 focus-ring">
                <Play className="mr-2 w-5 h-5" />
                Watch Program Overview
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/20 focus-ring">
                <Download className="mr-2 w-5 h-5" />
                Download Catalog
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
