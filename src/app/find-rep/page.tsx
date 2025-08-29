"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MapPin,
  Phone,
  Mail,
  Globe,
  Search,
  Users,
  Building,
  Award,
  Clock,
  Star,
  ArrowRight,
  ExternalLink,
  CheckCircle,
  Target,
  Briefcase,
  User
} from 'lucide-react';

const FindRepHero = () => (
  <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 lg:py-20">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Badge className="mb-6 bg-white bg-opacity-20 text-white text-sm px-4 py-2">
          Local Expertise, Global Support
        </Badge>
        <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          Find Your Local 
          <span className="block text-blue-200">SpecChem Representative</span>
        </h1>
        <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
          Connect with experienced professionals who understand your local market and can provide 
          personalized solutions for your infrastructure projects.
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">200+</div>
            <div className="text-blue-200">Local Representatives</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">48</div>
            <div className="text-blue-200">Countries Served</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">24/7</div>
            <div className="text-blue-200">Technical Support</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
            Search by Location
            <Search className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
            Contact Sales Team
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const RepSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const regions = [
    { value: 'all', label: 'All Regions' },
    { value: 'north-america', label: 'North America' },
    { value: 'europe', label: 'Europe' },
    { value: 'asia-pacific', label: 'Asia Pacific' },
    { value: 'latin-america', label: 'Latin America' }
  ];

  const representatives = [
    {
      name: "Sarah Johnson",
      title: "Regional Sales Manager",
      region: "North America",
      territory: "Midwest US (IL, IN, OH, MI, WI)",
      phone: "+1 (312) 555-0147",
      email: "sarah.johnson@specchemllc.com",
      specialties: ["DOT Projects", "Bridge Infrastructure", "Highway Construction"],
      experience: "12 years",
      certifications: ["SpecMaster Certified", "DOT Qualified"],
      languages: ["English"],
      image: "/api/placeholder/200/200"
    },
    {
      name: "Michael Chen",
      title: "Technical Sales Representative",
      region: "North America",
      territory: "Western US (CA, NV, AZ, UT)",
      phone: "+1 (415) 555-0289",
      email: "michael.chen@specchemllc.com",
      specialties: ["Seismic Infrastructure", "Transit Systems", "Structural Repair"],
      experience: "8 years",
      certifications: ["SpecMaster Certified", "Structural Engineering"],
      languages: ["English", "Mandarin"],
      image: "/api/placeholder/200/200"
    },
    {
      name: "Emma Rodriguez",
      title: "Senior Account Manager",
      region: "North America",
      territory: "Texas & Oklahoma",
      phone: "+1 (214) 555-0356",
      email: "emma.rodriguez@specchemllc.com",
      specialties: ["Energy Infrastructure", "Industrial Projects", "Marine Construction"],
      experience: "15 years",
      certifications: ["SpecMaster Certified", "Energy Industry Expert"],
      languages: ["English", "Spanish"],
      image: "/api/placeholder/200/200"
    },
    {
      name: "James Wilson",
      title: "Regional Sales Manager",
      region: "North America",
      territory: "Southeast US (FL, GA, SC, NC)",
      phone: "+1 (305) 555-0423",
      email: "james.wilson@specchemllc.com",
      specialties: ["Coastal Infrastructure", "Hurricane Resilience", "Port Construction"],
      experience: "10 years",
      certifications: ["SpecMaster Certified", "Coastal Engineering"],
      languages: ["English"],
      image: "/api/placeholder/200/200"
    },
    {
      name: "Dr. Petra Mueller",
      title: "European Regional Director",
      region: "Europe",
      territory: "DACH Region (Germany, Austria, Switzerland)",
      phone: "+49 30 1234 5678",
      email: "petra.mueller@specchemllc.com",
      specialties: ["Historic Preservation", "Tunnel Infrastructure", "Sustainable Construction"],
      experience: "18 years",
      certifications: ["SpecMaster Certified", "European Standards Expert"],
      languages: ["German", "English", "French"],
      image: "/api/placeholder/200/200"
    },
    {
      name: "Alessandro Rossi",
      title: "Technical Sales Manager",
      region: "Europe",
      territory: "Southern Europe (IT, ES, PT, GR)",
      phone: "+39 02 1234 5678",
      email: "alessandro.rossi@specchemllc.com",
      specialties: ["Mediterranean Infrastructure", "Historic Buildings", "Seismic Retrofitting"],
      experience: "14 years",
      certifications: ["SpecMaster Certified", "Historic Preservation"],
      languages: ["Italian", "Spanish", "English"],
      image: "/api/placeholder/200/200"
    },
    {
      name: "Hiroshi Tanaka",
      title: "Asia Pacific Sales Director",
      region: "Asia Pacific",
      territory: "Japan & South Korea",
      phone: "+81 3 1234 5678",
      email: "hiroshi.tanaka@specchemllc.com",
      specialties: ["Smart Cities", "Rapid Transit", "Earthquake Engineering"],
      experience: "16 years",
      certifications: ["SpecMaster Certified", "Smart Infrastructure"],
      languages: ["Japanese", "Korean", "English"],
      image: "/api/placeholder/200/200"
    },
    {
      name: "Priya Sharma",
      title: "Regional Account Manager",
      region: "Asia Pacific",
      territory: "Southeast Asia (SG, MY, TH, PH)",
      phone: "+65 6789 0123",
      email: "priya.sharma@specchemllc.com",
      specialties: ["Tropical Infrastructure", "Port Development", "Urban Planning"],
      experience: "11 years",
      certifications: ["SpecMaster Certified", "Tropical Engineering"],
      languages: ["English", "Hindi", "Mandarin"],
      image: "/api/placeholder/200/200"
    }
  ];

  const filteredReps = representatives.filter(rep => {
    const matchesSearch = rep.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rep.territory.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rep.specialties.some(specialty => specialty.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRegion = selectedRegion === 'all' || rep.region.toLowerCase().replace(' ', '-') === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Search Representatives
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find the right representative for your region and project type. 
            Our experienced team is ready to provide personalized support.
          </p>
        </div>

        {/* Search Controls */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search by Name, Location, or Specialty
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Enter search term..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="md:w-64">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter by Region
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {regions.map(region => (
                    <option key={region.value} value={region.value}>
                      {region.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredReps.length} representative{filteredReps.length !== 1 ? 's' : ''}
            </div>
          </Card>
        </div>

        {/* Representatives Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReps.map((rep, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{rep.name}</CardTitle>
                      <CardDescription className="text-blue-600 font-semibold">
                        {rep.title}
                      </CardDescription>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {rep.experience} experience
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Territory */}
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{rep.territory}</span>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <a href={`tel:${rep.phone}`} className="text-sm text-blue-600 hover:underline">
                          {rep.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <a href={`mailto:${rep.email}`} className="text-sm text-blue-600 hover:underline">
                          {rep.email}
                        </a>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div>
                      <h5 className="font-semibold text-gray-900 text-sm mb-2">Specialties:</h5>
                      <div className="flex flex-wrap gap-1">
                        {rep.specialties.map((specialty, specIndex) => (
                          <Badge key={specIndex} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Certifications */}
                    <div>
                      <h5 className="font-semibold text-gray-900 text-sm mb-2">Certifications:</h5>
                      <div className="space-y-1">
                        {rep.certifications.map((cert, certIndex) => (
                          <div key={certIndex} className="flex items-center gap-1 text-xs text-gray-600">
                            <Award className="w-3 h-3 text-green-500" />
                            {cert}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Languages */}
                    <div>
                      <h5 className="font-semibold text-gray-900 text-sm mb-2">Languages:</h5>
                      <div className="flex flex-wrap gap-1">
                        {rep.languages.map((lang, langIndex) => (
                          <Badge key={langIndex} variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Contact Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1">
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredReps.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No representatives found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or contact our main sales team for assistance.
              </p>
              <Button>
                Contact Sales Team
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const RegionalOffices = () => {
  const offices = [
    {
      region: "North America Headquarters",
      address: "1234 Industrial Way, Cleveland, OH 44115",
      phone: "+1 (800) 842-8851",
      email: "info@specchemllc.com",
      hours: "Monday-Friday: 7:00 AM - 6:00 PM EST",
      services: ["Technical Support", "Training Center", "R&D Facilities", "Manufacturing"]
    },
    {
      region: "European Operations",
      address: "Amstel Business Park, 1000 AB Amsterdam, Netherlands",
      phone: "+31 20 123 4567",
      email: "europe@specchemllc.com",
      hours: "Monday-Friday: 8:00 AM - 5:00 PM CET",
      services: ["Regional Sales", "Technical Support", "Distribution", "Training"]
    },
    {
      region: "Asia Pacific Hub",
      address: "Marina Bay Financial Centre, Singapore 018983",
      phone: "+65 6789 0123",
      email: "asiapac@specchemllc.com",
      hours: "Monday-Friday: 8:30 AM - 5:30 PM SGT",
      services: ["Regional Sales", "Technical Support", "Smart City Solutions", "Training"]
    },
    {
      region: "Latin America Office",
      address: "Avenida Paulista 1234, São Paulo, SP 01310-100, Brazil",
      phone: "+55 11 9876 5432",
      email: "latam@specchemllc.com",
      hours: "Monday-Friday: 8:00 AM - 5:00 PM BRT",
      services: ["Regional Sales", "Technical Support", "Local Manufacturing", "Distribution"]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Regional Offices
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our regional offices provide localized support and ensure you have access 
            to SpecChem expertise wherever your projects are located.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {offices.map((office, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Building className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{office.region}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Address */}
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{office.address}</span>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <a href={`tel:${office.phone}`} className="text-sm text-blue-600 hover:underline">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <a href={`mailto:${office.email}`} className="text-sm text-blue-600 hover:underline">
                          {office.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">{office.hours}</span>
                      </div>
                    </div>

                    {/* Services */}
                    <div>
                      <h5 className="font-semibold text-gray-900 text-sm mb-2">Available Services:</h5>
                      <div className="flex flex-wrap gap-2">
                        {office.services.map((service, serviceIndex) => (
                          <Badge key={serviceIndex} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <MapPin className="w-4 h-4 mr-2" />
                        Directions
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Office
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SupportOptions = () => (
  <section className="py-16 lg:py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Additional Support Options
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Can&apos;t find the right representative? We have multiple ways to connect you 
          with the expertise you need for your project.
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center hover:shadow-lg transition-smooth">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                24/7 Technical Hotline
              </h3>
              <p className="text-gray-600 mb-6">
                Get immediate technical support from our expert team, available around the clock.
              </p>
              <Button className="w-full">
                Call Now: +1 (800) 842-8851
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-smooth">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Project Consultation
              </h3>
              <p className="text-gray-600 mb-6">
                Submit your project details and we&apos;ll connect you with the right specialist.
              </p>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Request Consultation
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-smooth">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Training & Certification
              </h3>
              <p className="text-gray-600 mb-6">
                Connect with our SpecMasters team for training and certification programs.
              </p>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                Explore Training
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="p-8 lg:p-12 text-center">
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                Still Need Help Finding the Right Contact?
              </h3>
              <p className="text-xl mb-8 opacity-90 leading-relaxed max-w-2xl mx-auto">
                Our customer service team is standing by to help you connect with the right 
                representative or specialist for your specific needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  Contact Customer Service
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  Live Chat Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

export default function FindRepPage() {
  return (
    <div className="min-h-screen">
      <FindRepHero />
      <RepSearch />
      <RegionalOffices />
      <SupportOptions />
    </div>
  );
}
