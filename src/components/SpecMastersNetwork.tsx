"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Users,
  MapPin,
  Award,
  Star,
  TrendingUp,
  MessageCircle,
  Calendar,
  Clock,
  Briefcase,
  GraduationCap,
  Target,
  Network,
  Search,
  Filter,
  Globe,
  Building,
  Phone,
  Mail,
  ExternalLink,
  ChevronRight,
  UserPlus,
  Share,
  Bookmark,
  ArrowRight,
  CheckCircle,
  Trophy,
  Zap,
  Shield,
  Heart
} from 'lucide-react';

interface SpecMaster {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  certificationLevel: 'Foundation' | 'Professional' | 'Expert';
  specializations: string[];
  yearsExperience: number;
  projectsCompleted: number;
  mentorAvailable: boolean;
  rating: number;
  reviews: number;
  bio: string;
  recentActivity: string;
  profileImage: string;
  featured: boolean;
  topContributor: boolean;
}

const specMasters: SpecMaster[] = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    title: "Senior Structural Engineer",
    company: "Metropolitan Infrastructure Solutions",
    location: "New York, NY",
    certificationLevel: "Expert",
    specializations: ["Structural Glazing", "High-Rise Systems", "Seismic Applications"],
    yearsExperience: 15,
    projectsCompleted: 127,
    mentorAvailable: true,
    rating: 4.9,
    reviews: 89,
    bio: "Leading expert in structural glazing systems with extensive experience in high-rise commercial projects. Published researcher and frequent conference speaker.",
    recentActivity: "Shared case study on One World Trade Center glazing project",
    profileImage: "/images/sarah-chen.jpg",
    featured: true,
    topContributor: true
  },
  {
    id: "2",
    name: "James Patterson",
    title: "Bridge Systems Specialist",
    company: "State Department of Transportation",
    location: "Chicago, IL",
    certificationLevel: "Expert",
    specializations: ["Bridge Joints", "DOT Compliance", "Infrastructure Maintenance"],
    yearsExperience: 22,
    projectsCompleted: 89,
    mentorAvailable: true,
    rating: 4.8,
    reviews: 67,
    bio: "Veteran bridge engineer specializing in joint systems and DOT compliance. Mentor to over 200 professionals and active training instructor.",
    recentActivity: "Posted Q&A on bridge joint installation in cold weather",
    profileImage: "/images/james-patterson.jpg",
    featured: true,
    topContributor: true
  },
  {
    id: "3",
    name: "Maria Rodriguez",
    title: "Marine Construction Manager",
    company: "Coastal Infrastructure Corp",
    location: "Miami, FL",
    certificationLevel: "Professional",
    specializations: ["Marine Systems", "Saltwater Protection", "Coastal Infrastructure"],
    yearsExperience: 12,
    projectsCompleted: 45,
    mentorAvailable: false,
    rating: 4.7,
    reviews: 34,
    bio: "Experienced marine construction professional with expertise in saltwater environments and coastal protection systems.",
    recentActivity: "Completed advanced marine certification program",
    profileImage: "/images/maria-rodriguez.jpg",
    featured: false,
    topContributor: false
  },
  {
    id: "4",
    name: "David Kim",
    title: "Aviation Systems Engineer",
    company: "Airport Engineering Associates",
    location: "Seattle, WA",
    certificationLevel: "Professional",
    specializations: ["Airport Systems", "FAA Compliance", "Runway Applications"],
    yearsExperience: 9,
    projectsCompleted: 38,
    mentorAvailable: true,
    rating: 4.6,
    reviews: 28,
    bio: "Aviation specialist focused on airport infrastructure and FAA compliance requirements. Active in professional development programs.",
    recentActivity: "Led webinar on airport runway joint systems",
    profileImage: "/images/david-kim.jpg",
    featured: false,
    topContributor: true
  },
  {
    id: "5",
    name: "Lisa Thompson",
    title: "Industrial Safety Coordinator",
    company: "Chemical Processing Solutions",
    location: "Houston, TX",
    certificationLevel: "Expert",
    specializations: ["Industrial Safety", "Chemical Resistance", "Hazardous Environments"],
    yearsExperience: 18,
    projectsCompleted: 156,
    mentorAvailable: true,
    rating: 4.9,
    reviews: 112,
    bio: "Safety expert specializing in chemical-resistant systems and hazardous environment applications. Regular contributor to industry safety standards.",
    recentActivity: "Published safety guide for chemical-resistant installations",
    profileImage: "/images/lisa-thompson.jpg",
    featured: true,
    topContributor: true
  }
];

const networkStats = [
  { label: "Active Members", value: "12,400+", icon: Users, color: "text-blue-600" },
  { label: "Cities Represented", value: "450+", icon: MapPin, color: "text-green-600" },
  { label: "Expert Mentors", value: "890", icon: Award, color: "text-purple-600" },
  { label: "Knowledge Exchanges", value: "25,000+", icon: MessageCircle, color: "text-orange-600" }
];

const memberBenefits = [
  {
    title: "Expert Mentorship",
    description: "Connect with experienced professionals for guidance and career advice",
    icon: Users,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Knowledge Sharing",
    description: "Access exclusive forums, case studies, and technical discussions",
    icon: MessageCircle,
    color: "bg-green-50 text-green-600"
  },
  {
    title: "Career Opportunities",
    description: "Exclusive job postings and project opportunities for certified members",
    icon: Briefcase,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Continuing Education",
    description: "Priority access to training programs and professional development",
    icon: GraduationCap,
    color: "bg-orange-50 text-orange-600"
  },
  {
    title: "Technical Support",
    description: "Direct access to technical experts and product specialists",
    icon: Phone,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "Industry Recognition",
    description: "Professional visibility and recognition within the industry",
    icon: Trophy,
    color: "bg-yellow-50 text-yellow-600"
  }
];

const recentActivity = [
  {
    type: "discussion",
    title: "Best practices for cold weather installations",
    author: "Mike Johnson",
    location: "Denver, CO",
    replies: 23,
    time: "2 hours ago"
  },
  {
    type: "case-study",
    title: "Chicago O'Hare Terminal 5 glazing project results",
    author: "Dr. Sarah Chen",
    location: "New York, NY", 
    views: 1240,
    time: "5 hours ago"
  },
  {
    type: "question",
    title: "DOT approval requirements for new joint sealant",
    author: "Robert Martinez",
    location: "Phoenix, AZ",
    answers: 8,
    time: "1 day ago"
  },
  {
    type: "announcement",
    title: "New marine protection certification track available",
    author: "SpecChem Training Team",
    location: "Corporate",
    views: 890,
    time: "2 days ago"
  }
];

export default function SpecMastersNetwork() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All Specializations');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [showFilters, setShowFilters] = useState(false);

  const specializations = ['All Specializations', 'Structural Glazing', 'Bridge Joints', 'Marine Systems', 'Aviation', 'Industrial Safety'];
  const levels = ['All Levels', 'Foundation', 'Professional', 'Expert'];

  const filteredMembers = specMasters.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.specializations.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSpecialization = selectedSpecialization === 'All Specializations' || 
                                 member.specializations.some(spec => spec.includes(selectedSpecialization));
    const matchesLevel = selectedLevel === 'All Levels' || member.certificationLevel === selectedLevel;
    
    return matchesSearch && matchesSpecialization && matchesLevel;
  });

  const getCertificationColor = (level: string) => {
    switch (level) {
      case 'Expert': return 'bg-purple-100 text-purple-800';
      case 'Professional': return 'bg-blue-100 text-blue-800';
      case 'Foundation': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'discussion': return MessageCircle;
      case 'case-study': return FileText;
      case 'question': return HelpCircle;
      case 'announcement': return Speaker;
      default: return MessageCircle;
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            SpecMasters Professional Network
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with certified professionals, share knowledge, and advance your career 
            through our exclusive community of structural systems experts.
          </p>
        </div>

        {/* Network Stats */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {networkStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center mx-auto mb-4">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Search and Filter */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search members, specializations, or companies..."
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

                  {showFilters && (
                    <div className="flex flex-wrap gap-4 pt-4 border-t">
                      <select 
                        value={selectedSpecialization}
                        onChange={(e) => setSelectedSpecialization(e.target.value)}
                        className="px-3 py-2 text-sm border rounded focus-ring"
                      >
                        {specializations.map(spec => (
                          <option key={spec} value={spec}>{spec}</option>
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
                    </div>
                  )}
                </div>
              </div>

              {/* Featured Members */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Featured SpecMasters</h3>
                <div className="space-y-4">
                  {filteredMembers.filter(member => member.featured).map((member) => (
                    <Card key={member.id} className="hover:shadow-md transition-smooth">
                      <CardContent className="p-6">
                        <div className="flex gap-6">
                          {/* Profile Image */}
                          <div className="flex-shrink-0">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex-1 space-y-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="text-lg font-semibold text-gray-900">{member.name}</h4>
                                  {member.topContributor && (
                                    <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                                      <Trophy className="w-3 h-3 mr-1" />
                                      Top Contributor
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-gray-600 font-medium">{member.title}</p>
                                <p className="text-sm text-gray-500">{member.company}</p>
                              </div>
                              <Badge className={`${getCertificationColor(member.certificationLevel)} text-xs`}>
                                {member.certificationLevel}
                              </Badge>
                            </div>

                            <p className="text-sm text-gray-600 line-clamp-2">{member.bio}</p>

                            <div className="flex items-center gap-6 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{member.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Briefcase className="w-4 h-4" />
                                <span>{member.yearsExperience} years</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Target className="w-4 h-4" />
                                <span>{member.projectsCompleted} projects</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span>{member.rating}</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-1">
                                {member.specializations.slice(0, 3).map((spec, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {spec}
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline" className="focus-ring">
                                  <MessageCircle className="w-3 h-3 mr-1" />
                                  Message
                                </Button>
                                <Button size="sm" className="focus-ring">
                                  View Profile
                                </Button>
                              </div>
                            </div>

                            <div className="text-xs text-gray-500 pt-2 border-t">
                              Recent: {member.recentActivity}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* All Members Grid */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  All Members ({filteredMembers.length})
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredMembers.map((member) => (
                    <Card key={member.id} className="hover:shadow-md transition-smooth">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium text-gray-900 text-sm line-clamp-1">
                                  {member.name}
                                </h4>
                                <p className="text-xs text-gray-600 line-clamp-1">{member.title}</p>
                                <p className="text-xs text-gray-500">{member.location}</p>
                              </div>
                              <Badge className={`${getCertificationColor(member.certificationLevel)} text-xs`}>
                                {member.certificationLevel}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <div className="flex items-center gap-2">
                                <span>{member.yearsExperience}y exp</span>
                                <span>{member.rating}★</span>
                                {member.mentorAvailable && (
                                  <Badge className="bg-green-100 text-green-800 text-xs">Mentor</Badge>
                                )}
                              </div>
                              <Button size="sm" variant="ghost" className="focus-ring h-6 px-2 text-xs">
                                Connect
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Join Network CTA */}
              <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <CardContent className="p-6 text-center">
                  <Network className="w-12 h-12 mx-auto mb-4 opacity-90" />
                  <h4 className="font-bold text-lg mb-2">Join the Network</h4>
                  <p className="text-sm opacity-90 mb-4">
                    Connect with 12,000+ certified professionals and advance your career.
                  </p>
                  <Button size="sm" className="w-full bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                    <UserPlus className="w-3 h-3 mr-1" />
                    Join Network
                  </Button>
                </CardContent>
              </Card>

              {/* Member Benefits */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Member Benefits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {memberBenefits.map((benefit, index) => (
                    <div key={index} className="flex gap-3">
                      <div className={`w-8 h-8 ${benefit.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <benefit.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-sm text-gray-900">{benefit.title}</div>
                        <div className="text-xs text-gray-600">{benefit.description}</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-blue-600" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivity.map((activity, index) => {
                    const ActivityIcon = getActivityIcon(activity.type);
                    
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex gap-2">
                          <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <ActivityIcon className="w-3 h-3 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 line-clamp-2">
                              {activity.title}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                              <span>{activity.author}</span>
                              <span>•</span>
                              <span>{activity.location}</span>
                              <span>•</span>
                              <span>{activity.time}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                              {'replies' in activity && (
                                <span>{activity.replies} replies</span>
                              )}
                              {'views' in activity && (
                                <span>{activity.views} views</span>
                              )}
                              {'answers' in activity && (
                                <span>{activity.answers} answers</span>
                              )}
                            </div>
                          </div>
                        </div>
                        {index < recentActivity.length - 1 && <hr className="border-gray-200" />}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <Card className="bg-gray-900 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Connect with Industry Experts?
              </h3>
              <p className="text-xl mb-6 opacity-90">
                Join the SpecMasters network and gain access to exclusive resources, 
                mentorship opportunities, and career advancement tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white focus-ring">
                  <UserPlus className="mr-2 w-5 h-5" />
                  Join Network
                </Button>
                <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 focus-ring">
                  <MessageCircle className="mr-2 w-5 h-5" />
                  Browse Discussions
                </Button>
                <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 focus-ring">
                  <ExternalLink className="mr-2 w-5 h-5" />
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Additional imports needed
import { FileText, HelpCircle, Speaker } from 'lucide-react';
