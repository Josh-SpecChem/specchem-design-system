"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Users, 
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  Clock,
  CheckCircle,
  ArrowRight,
  User,
  MapPin,
  Briefcase
} from 'lucide-react';

const supportServices = [
  {
    id: "technical-consultation",
    title: "Technical Consultation",
    description: "One-on-one consultation with technical specialists",
    duration: "30-60 minutes",
    responseTime: "Same day",
    icon: <Users className="w-6 h-6" />,
    features: ["Product Selection", "Application Guidance", "Performance Requirements", "Compliance Review"],
    popular: true
  },
  {
    id: "project-review",
    title: "Project Review & Analysis",
    description: "Comprehensive review of project specifications and requirements",
    duration: "1-2 hours",
    responseTime: "24-48 hours",
    icon: <Briefcase className="w-6 h-6" />,
    features: ["Spec Review", "Risk Assessment", "Alternative Solutions", "Cost Analysis"],
    popular: true
  },
  {
    id: "site-visit",
    title: "On-Site Technical Support",
    description: "Field support and troubleshooting at your project location",
    duration: "Half or full day",
    responseTime: "2-5 business days",
    icon: <MapPin className="w-6 h-6" />,
    features: ["Application Training", "Quality Control", "Problem Solving", "Documentation"],
    popular: false
  },
  {
    id: "training-session",
    title: "Custom Training Sessions",
    description: "Tailored training programs for your team or organization",
    duration: "2-8 hours",
    responseTime: "1-2 weeks",
    icon: <Calendar className="w-6 h-6" />,
    features: ["Product Training", "Application Methods", "Safety Procedures", "Certification"],
    popular: false
  }
];

const supportTeam = [
  {
    name: "Dr. Sarah Chen",
    title: "Senior Technical Director",
    specialties: ["Bridge Engineering", "DOT Specifications", "Performance Testing"],
    experience: "15+ years",
    contact: "s.chen@specchem.com"
  },
  {
    name: "Mike Rodriguez, PE",
    title: "Application Engineering Manager", 
    specialties: ["Industrial Applications", "Chemical Resistance", "Repair Systems"],
    experience: "12+ years",
    contact: "m.rodriguez@specchem.com"
  },
  {
    name: "Jennifer Walsh",
    title: "Specification Specialist",
    specialties: ["CSI Specifications", "Building Codes", "LEED Compliance"],
    experience: "8+ years", 
    contact: "j.walsh@specchem.com"
  }
];

export default function ProjectSupport() {
  const [selectedService, setSelectedService] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Expert Project Support
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get personalized support from our technical experts. From product selection 
            to application guidance, we&apos;re here to ensure your project success.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Support Services */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Available Support Services</h3>
              
              <div className="space-y-6">
                {supportServices.map((service) => (
                  <Card 
                    key={service.id} 
                    className={`cursor-pointer transition-smooth ${
                      selectedService === service.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className={`flex-shrink-0 p-2 rounded-lg ${
                          selectedService === service.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {service.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-lg">{service.title}</CardTitle>
                            {service.popular && (
                              <Badge className="bg-orange-100 text-orange-800 text-xs">Popular</Badge>
                            )}
                          </div>
                          <CardDescription>{service.description}</CardDescription>
                          
                          <div className="flex items-center gap-6 mt-3 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {service.duration}
                            </div>
                            <div className="flex items-center gap-1">
                              <CheckCircle className="w-4 h-4" />
                              {service.responseTime}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="flex flex-wrap gap-1">
                        {service.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                    Request Technical Support
                  </CardTitle>
                  <CardDescription>
                    Fill out the form below and our technical team will contact you within one business day
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="focus-ring"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="focus-ring"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="focus-ring"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="project-type">Project Type</Label>
                    <Input
                      id="project-type"
                      placeholder="e.g., Bridge deck, Parking structure, Industrial floor"
                      value={formData.projectType}
                      onChange={(e) => handleInputChange('projectType', e.target.value)}
                      className="focus-ring"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Project Details & Questions *</Label>
                    <Textarea
                      id="message"
                      placeholder="Please describe your project requirements, challenges, or specific questions..."
                      value={formData.message}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleInputChange('message', e.target.value)}
                      className="min-h-[120px] focus-ring"
                      required
                    />
                  </div>

                  {selectedService && (
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-sm font-medium text-blue-900">Selected Service:</div>
                      <div className="text-sm text-blue-700">
                        {supportServices.find(s => s.id === selectedService)?.title}
                      </div>
                    </div>
                  )}

                  <Button size="lg" className="w-full focus-ring">
                    Submit Support Request
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>

                  <div className="text-xs text-gray-500 text-center">
                    * Required fields. We typically respond within one business day.
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact Options */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <Card className="text-center">
                  <CardContent className="p-4">
                    <Phone className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm font-medium">Call Direct</div>
                    <div className="text-xs text-gray-600">1-800-SPEC-TECH</div>
                    <Button size="sm" variant="outline" className="mt-2 w-full focus-ring">
                      Call Now
                    </Button>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardContent className="p-4">
                    <Mail className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm font-medium">Email Support</div>
                    <div className="text-xs text-gray-600">technical@specchem.com</div>
                    <Button size="sm" variant="outline" className="mt-2 w-full focus-ring">
                      Send Email
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Team */}
        <div className="max-w-6xl mx-auto mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Meet Our Technical Team
            </h3>
            <p className="text-gray-600">
              Experienced professionals dedicated to your project success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {supportTeam.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-blue-600" />
                  </div>
                  
                  <h4 className="font-bold text-gray-900 mb-1">{member.name}</h4>
                  <p className="text-blue-600 font-medium text-sm mb-3">{member.title}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="text-xs text-gray-600">
                      <strong>Experience:</strong> {member.experience}
                    </div>
                    <div className="text-xs text-gray-600">
                      <strong>Specialties:</strong>
                    </div>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {member.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button size="sm" variant="outline" className="w-full focus-ring">
                    <Mail className="w-3 h-3 mr-1" />
                    Contact {member.name.split(' ')[0]}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
