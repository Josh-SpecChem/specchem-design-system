"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Award,
  GraduationCap,
  Target,
  CheckCircle,
  Clock,
  Users,
  Star,
  TrendingUp,
  BookOpen,
  FileText,
  Video,
  Calendar,
  ArrowRight,
  Download,
  ExternalLink,
  Trophy,
  Shield,
  Zap,
  Building,
  Wrench,
  ChevronRight,
  Play
} from 'lucide-react';

interface CertificationLevel {
  id: string;
  title: string;
  description: string;
  level: number;
  duration: string;
  prerequisites: string[];
  learningPath: string[];
  benefits: string[];
  ceuCredits: number;
  examRequired: boolean;
  validityPeriod: string;
  renewalRequired: boolean;
  cost: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
  badgeColor: string;
  participants: number;
  successRate: string;
  avgTimeToComplete: string;
}

const certificationLevels: CertificationLevel[] = [
  {
    id: "foundation",
    title: "SpecMaster Foundation",
    description: "Essential knowledge for construction professionals working with structural sealants and protective systems.",
    level: 1,
    duration: "2-3 weeks",
    prerequisites: ["Basic construction knowledge"],
    learningPath: [
      "Material fundamentals",
      "Basic installation techniques", 
      "Safety protocols",
      "Quality assurance basics"
    ],
    benefits: [
      "Industry recognition",
      "Improved job performance",
      "Career advancement opportunities",
      "Access to technical support"
    ],
    ceuCredits: 12,
    examRequired: true,
    validityPeriod: "3 years",
    renewalRequired: true,
    cost: "$295",
    icon: BookOpen,
    color: "from-green-500 to-green-600",
    badgeColor: "bg-green-100 text-green-800",
    participants: 3240,
    successRate: "94%",
    avgTimeToComplete: "18 days"
  },
  {
    id: "professional",
    title: "SpecMaster Professional",
    description: "Advanced certification for experienced professionals specializing in complex structural systems and applications.",
    level: 2,
    duration: "4-6 weeks",
    prerequisites: ["SpecMaster Foundation", "2+ years experience"],
    learningPath: [
      "Advanced material science",
      "Complex installation procedures",
      "Project management skills",
      "Troubleshooting techniques",
      "Performance testing"
    ],
    benefits: [
      "DOT/Agency recognition",
      "Project leadership qualification",
      "Higher compensation potential",
      "Exclusive technical resources",
      "Priority support access"
    ],
    ceuCredits: 24,
    examRequired: true,
    validityPeriod: "3 years", 
    renewalRequired: true,
    cost: "$695",
    icon: Award,
    color: "from-blue-500 to-blue-600",
    badgeColor: "bg-blue-100 text-blue-800",
    participants: 1840,
    successRate: "89%",
    avgTimeToComplete: "32 days"
  },
  {
    id: "expert",
    title: "SpecMaster Expert",
    description: "Elite certification for industry leaders, technical specialists, and those involved in large-scale infrastructure projects.",
    level: 3,
    duration: "8-12 weeks",
    prerequisites: ["SpecMaster Professional", "5+ years experience", "Project portfolio review"],
    learningPath: [
      "System design principles",
      "Specification development",
      "Quality control management",
      "Field testing procedures",
      "Technical consulting skills",
      "Training delivery methods"
    ],
    benefits: [
      "Authority to train others",
      "Specification writing privileges",
      "Technical consultant status",
      "Annual expert summit access",
      "Revenue sharing opportunities",
      "R&D collaboration invites"
    ],
    ceuCredits: 40,
    examRequired: true,
    validityPeriod: "5 years",
    renewalRequired: true,
    cost: "$1,295",
    icon: Trophy,
    color: "from-purple-500 to-purple-600",
    badgeColor: "bg-purple-100 text-purple-800",
    participants: 420,
    successRate: "82%",
    avgTimeToComplete: "68 days"
  }
];

const specializations = [
  {
    title: "Bridge & Infrastructure",
    description: "Specialized training for highway bridges, overpasses, and transportation infrastructure.",
    icon: Building,
    modules: 8,
    duration: "6 weeks",
    ceus: 18,
    color: "bg-orange-50 text-orange-600"
  },
  {
    title: "Marine & Coastal",
    description: "Marine environments, saltwater exposure, and coastal infrastructure protection systems.",
    icon: Shield, 
    modules: 6,
    duration: "4 weeks", 
    ceus: 15,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Aviation Systems",
    description: "Airport runways, terminals, and aviation-specific regulatory compliance requirements.", 
    icon: Zap,
    modules: 7,
    duration: "5 weeks",
    ceus: 16,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Industrial Applications",
    description: "Chemical processing, manufacturing facilities, and heavy industrial environments.",
    icon: Wrench,
    modules: 9,
    duration: "7 weeks",
    ceus: 21,
    color: "bg-green-50 text-green-600"
  }
];

const certificationStats = [
  { label: "Certified Professionals", value: "12,400+", icon: Users },
  { label: "Average Salary Increase", value: "23%", icon: TrendingUp },
  { label: "Employer Recognition", value: "96%", icon: Award },
  { label: "Career Advancement", value: "78%", icon: Target }
];

export default function CertificationPrograms() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            SpecMaster Certification Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advance your career with industry-recognized certifications that validate your expertise 
            in structural systems and protective technologies.
          </p>
        </div>

        {/* Certification Stats */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {certificationStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certification Levels */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid lg:grid-cols-3 gap-8">
            {certificationLevels.map((cert, index) => (
              <Card 
                key={cert.id} 
                className={`relative overflow-hidden hover:shadow-lg transition-smooth cursor-pointer ${
                  selectedLevel === cert.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedLevel(selectedLevel === cert.id ? null : cert.id)}
              >
                {/* Level Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className={cert.badgeColor}>Level {cert.level}</Badge>
                </div>

                {/* Gradient Header */}
                <div className={`h-32 bg-gradient-to-r ${cert.color} relative`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center mb-3">
                      <cert.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{cert.title}</h3>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <p className="text-gray-600">{cert.description}</p>

                  {/* Key Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{cert.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CEU Credits:</span>
                      <span className="font-medium">{cert.ceuCredits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cost:</span>
                      <span className="font-medium text-green-600">{cert.cost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Success Rate:</span>
                      <span className="font-medium text-blue-600">{cert.successRate}</span>
                    </div>
                  </div>

                  {/* Prerequisites */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Prerequisites:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {cert.prerequisites.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expanded Details */}
                  {selectedLevel === cert.id && (
                    <div className="space-y-4 pt-4 border-t">
                      {/* Learning Path */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Learning Path:</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {cert.learningPath.map((path, pathIndex) => (
                            <li key={pathIndex} className="flex items-center gap-2">
                              <ChevronRight className="w-3 h-3 text-blue-500 flex-shrink-0" />
                              {path}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Key Benefits */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Key Benefits:</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {cert.benefits.slice(0, 3).map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-center gap-2">
                              <Star className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Certification Details */}
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-gray-600">Validity:</span>
                          <div className="font-medium">{cert.validityPeriod}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Participants:</span>
                          <div className="font-medium">{cert.participants.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-4">
                    <Button size="sm" className="flex-1 focus-ring">
                      Enroll Now
                    </Button>
                    <Button size="sm" variant="outline" className="focus-ring">
                      <FileText className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Specializations */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Specialized Certification Tracks
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from industry-specific specializations to complement your core certification 
              and become an expert in your field.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializations.map((spec, index) => (
              <Card key={index} className="hover:shadow-md transition-smooth">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${spec.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                    <spec.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{spec.title}</h4>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{spec.description}</p>
                  
                  <div className="space-y-2 text-xs text-gray-600 mb-4">
                    <div className="flex justify-between">
                      <span>Modules:</span>
                      <span className="font-medium">{spec.modules}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-medium">{spec.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CEU Credits:</span>
                      <span className="font-medium">{spec.ceus}</span>
                    </div>
                  </div>

                  <Button size="sm" variant="outline" className="w-full focus-ring">
                    Learn More
                    <ArrowRight className="ml-2 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certification Process */}
        <div className="max-w-7xl mx-auto mb-16">
          <Card className="bg-gray-50">
            <CardHeader>
              <CardTitle className="text-center">Certification Process</CardTitle>
              <CardDescription className="text-center">
                Your path to becoming a certified SpecMaster in 5 simple steps
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-5 gap-6">
                {[
                  { step: 1, title: "Choose Level", description: "Select appropriate certification level based on experience", icon: Target },
                  { step: 2, title: "Enroll & Pay", description: "Complete registration and payment process online", icon: CreditCard },
                  { step: 3, title: "Study Materials", description: "Access course materials, videos, and practice tests", icon: BookOpen },
                  { step: 4, title: "Take Exam", description: "Complete proctored online or in-person examination", icon: FileText },
                  { step: 5, title: "Get Certified", description: "Receive digital badge and official certificate", icon: Award }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <item.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="text-lg font-semibold text-gray-900 mb-2">
                      Step {item.step}: {item.title}
                    </div>
                    <p className="text-sm text-gray-600">{item.description}</p>
                    {index < 4 && (
                      <ArrowRight className="w-6 h-6 text-gray-400 mx-auto mt-4 hidden md:block" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Advance Your Career?
              </h3>
              <p className="text-xl mb-6 opacity-90">
                Join thousands of professionals who have elevated their expertise through SpecMaster certification.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  <GraduationCap className="mr-2 w-5 h-5" />
                  Start Your Journey
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  <Download className="mr-2 w-5 h-5" />
                  Download Guide
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  <Play className="mr-2 w-5 h-5" />
                  Watch Overview
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Fix missing import
import { CreditCard } from 'lucide-react';
