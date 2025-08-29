"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users,
  Award,
  GraduationCap,
  Building,
  Mail,
  LinkedinIcon,
  ExternalLink,
  MapPin,
  Briefcase,
  Star
} from 'lucide-react';

const executiveTeam = [
  {
    name: "Michael Rodriguez",
    title: "Chief Executive Officer",
    tenure: "12 years with SpecChem",
    bio: "Michael has led SpecChem through unprecedented growth, expanding our global footprint while maintaining our commitment to innovation and customer service.",
    education: "MBA from Northwestern Kellogg, BS Chemical Engineering",
    location: "Cleveland, OH",
    expertise: ["Strategic Leadership", "Market Expansion", "M&A"],
    image: "/api/placeholder/300/300",
    linkedin: "#"
  },
  {
    name: "Dr. Sarah Chen",
    title: "Chief Technology Officer",
    tenure: "8 years with SpecChem",
    bio: "Dr. Chen oversees our R&D initiatives and has been instrumental in developing over 15 breakthrough formulations that have revolutionized infrastructure solutions.",
    education: "PhD Materials Science MIT, MS Chemical Engineering Stanford",
    location: "Cleveland, OH",
    expertise: ["Product Innovation", "Materials Science", "R&D Management"],
    image: "/api/placeholder/300/300",
    linkedin: "#"
  },
  {
    name: "James Patterson",
    title: "Chief Operating Officer",
    tenure: "15 years with SpecChem",
    bio: "James ensures operational excellence across our global supply chain and distribution network, maintaining our industry-leading on-time delivery rates.",
    education: "MBA Operations Management, BS Industrial Engineering",
    location: "Chicago, IL",
    expertise: ["Operations Management", "Supply Chain", "Process Optimization"],
    image: "/api/placeholder/300/300",
    linkedin: "#"
  },
  {
    name: "Lisa Thompson",
    title: "Chief Financial Officer",
    tenure: "6 years with SpecChem",
    bio: "Lisa brings extensive experience in corporate finance and has been key to our strategic acquisitions and sustainable growth initiatives.",
    education: "CPA, MBA Finance from Wharton, BS Accounting",
    location: "Cleveland, OH",
    expertise: ["Corporate Finance", "Strategic Planning", "Risk Management"],
    image: "/api/placeholder/300/300",
    linkedin: "#"
  }
];

const departmentLeads = [
  {
    department: "Sales & Marketing",
    leader: "David Kumar",
    title: "VP Sales & Marketing",
    teamSize: "85 professionals",
    achievements: ["25% YoY revenue growth", "Expanded into 8 new markets", "98% customer retention rate"]
  },
  {
    department: "Product Development",
    leader: "Dr. Maria Santos",
    title: "VP Product Development",
    teamSize: "42 engineers & scientists",
    achievements: ["12 new products launched", "6 patents filed", "Industry innovation award"]
  },
  {
    department: "Customer Success",
    leader: "Robert Wilson",
    title: "VP Customer Success",
    teamSize: "120 support specialists",
    achievements: ["99.2% satisfaction score", "4.1 hour avg response time", "24/7 technical support"]
  },
  {
    department: "Manufacturing",
    leader: "Jennifer Lee",
    title: "VP Manufacturing",
    teamSize: "200+ production team",
    achievements: ["Zero safety incidents", "98% on-time delivery", "ISO 9001 certification"]
  }
];

const boardMembers = [
  { name: "Thomas Anderson", title: "Chairman of the Board", background: "Former CEO of Industrial Solutions Corp" },
  { name: "Dr. Patricia Williams", title: "Board Director", background: "Infrastructure Engineering Expert, 30+ years" },
  { name: "Robert Chang", title: "Board Director", background: "Technology Investment & Growth Strategy" },
  { name: "Susan Miller", title: "Board Director", background: "Former VP at Major Chemical Company" }
];

export default function LeadershipTeam() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            Leadership Team
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Visionary Leaders Driving Innovation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our leadership team brings decades of industry experience, technical expertise, 
            and strategic vision to guide SpecChem&apos;s continued growth and innovation.
          </p>
        </div>

        {/* Executive Team */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Executive Team</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our executive leadership combines industry expertise with innovative thinking 
              to drive strategic initiatives and operational excellence.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {executiveTeam.map((executive, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Profile Image */}
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                        <Users className="w-12 h-12 text-gray-400" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">{executive.name}</h4>
                        <p className="text-blue-600 font-semibold">{executive.title}</p>
                        <p className="text-sm text-gray-500">{executive.tenure}</p>
                      </div>

                      <p className="text-gray-700 leading-relaxed">
                        {executive.bio}
                      </p>

                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <GraduationCap className="w-4 h-4" />
                          {executive.education}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {executive.location}
                        </div>
                      </div>

                      {/* Expertise Tags */}
                      <div className="flex flex-wrap gap-2">
                        {executive.expertise.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 pt-2">
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                          <LinkedinIcon className="w-4 h-4" />
                          LinkedIn
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Department Leadership */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Department Leadership</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our department leaders bring specialized expertise and proven track records 
              of success in their respective domains.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {departmentLeads.map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{dept.department}</CardTitle>
                      <CardDescription>
                        {dept.leader} • {dept.title}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      {dept.teamSize}
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-2">Key Achievements:</h5>
                      <ul className="space-y-2">
                        {dept.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-center gap-2 text-sm text-gray-700">
                            <Star className="w-4 h-4 text-green-500 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Board of Directors */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gray-50 border-none">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Board of Directors</CardTitle>
              <CardDescription>
                Experienced leaders providing strategic guidance and governance oversight
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {boardMembers.map((member, index) => (
                  <div key={index} className="bg-white rounded-lg p-6">
                    <h4 className="font-bold text-gray-900">{member.name}</h4>
                    <p className="text-blue-600 font-semibold text-sm mb-2">{member.title}</p>
                    <p className="text-gray-600 text-sm">{member.background}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
