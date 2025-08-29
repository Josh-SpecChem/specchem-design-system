"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Briefcase,
  GraduationCap,
  TrendingUp,
  Heart,
  MapPin,
  Clock,
  DollarSign,
  Globe,
  Target,
  ArrowRight,
  ExternalLink,
  CheckCircle,
  Lightbulb,
  Shield
} from 'lucide-react';

const CareersHero = () => (
  <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 lg:py-24">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Badge className="mb-6 bg-white bg-opacity-20 text-white text-sm px-4 py-2">
          Join Our Team
        </Badge>
        <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
          Build Your Career with 
          <span className="block text-blue-200">Industry Leaders</span>
        </h1>
        <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
          Join a team of passionate professionals who are shaping the future of infrastructure. 
                    At SpecChem, we don&apos;t just build products – we build careers that make a real impact on infrastructure around the world.
        </p>
        
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">1,200+</div>
            <div className="text-blue-200">Team Members</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">48</div>
            <div className="text-blue-200">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">94%</div>
            <div className="text-blue-200">Employee Retention</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">4.8/5</div>
            <div className="text-blue-200">Satisfaction Score</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
            Browse Open Positions
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
            Learn About Our Culture
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const WhyWorkHere = () => {
  const benefits = [
    {
      title: "Innovation-Driven Environment",
      description: "Work with cutting-edge technologies and contribute to breakthrough solutions that shape the infrastructure industry.",
      icon: Lightbulb,
      color: "orange",
      highlights: ["R&D investment", "Patent opportunities", "Innovation awards"]
    },
    {
      title: "Global Career Opportunities",
      description: "Advance your career across our global operations with opportunities in 48 countries and growing.",
      icon: Globe,
      color: "blue",
      highlights: ["International assignments", "Cross-cultural experience", "Global leadership roles"]
    },
    {
      title: "Comprehensive Benefits",
      description: "Competitive compensation and comprehensive benefits package designed to support you and your family.",
      icon: Shield,
      color: "green",
      highlights: ["Health & dental coverage", "Retirement planning", "Life insurance"]
    },
    {
      title: "Professional Development",
      description: "Continuous learning opportunities through training, certifications, and career advancement programs.",
      icon: GraduationCap,
      color: "purple",
      highlights: ["SpecMasters certification", "Leadership development", "Tuition reimbursement"]
    },
    {
      title: "Work-Life Balance",
      description: "Flexible work arrangements and policies that support your personal and professional well-being.",
      icon: Heart,
      color: "red",
      highlights: ["Flexible schedules", "Remote work options", "Wellness programs"]
    },
    {
      title: "Meaningful Impact",
      description: "Contribute to projects that improve communities and infrastructure that people depend on every day.",
      icon: Target,
      color: "blue",
      highlights: ["Infrastructure projects", "Community impact", "Sustainable solutions"]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      orange: { bg: "bg-orange-100", text: "text-orange-600" },
      blue: { bg: "bg-blue-100", text: "text-blue-600" },
      green: { bg: "bg-green-100", text: "text-green-600" },
      purple: { bg: "bg-purple-100", text: "text-purple-600" },
      red: { bg: "bg-red-100", text: "text-red-600" }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose SpecChem?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We believe our people are our greatest asset. That&apos;s why we&apos;ve created an environment 
            where talented professionals can thrive, grow, and make a lasting impact.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const colorClasses = getColorClasses(benefit.color);
              return (
                <Card key={index} className="hover:shadow-lg transition-smooth">
                  <CardHeader>
                    <div className={`w-16 h-16 ${colorClasses.bg} rounded-lg flex items-center justify-center mb-4`}>
                      <benefit.icon className={`w-8 h-8 ${colorClasses.text}`} />
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {benefit.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {benefit.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const OpenPositions = () => {
  const departments = [
    {
      department: "Engineering & R&D",
      openings: 8,
      locations: ["Cleveland, OH", "Amsterdam, NL", "Singapore"],
      positions: [
        { title: "Senior Chemical Engineer", level: "Senior", type: "Full-time", location: "Cleveland, OH" },
        { title: "Materials Science Researcher", level: "Mid-level", type: "Full-time", location: "Cleveland, OH" },
        { title: "Product Development Specialist", level: "Mid-level", type: "Full-time", location: "Amsterdam, NL" },
        { title: "Quality Assurance Engineer", level: "Entry-level", type: "Full-time", location: "Singapore" }
      ]
    },
    {
      department: "Sales & Marketing",
      openings: 12,
      locations: ["Multiple Locations", "Remote Available"],
      positions: [
        { title: "Regional Sales Manager", level: "Senior", type: "Full-time", location: "Chicago, IL" },
        { title: "Technical Sales Representative", level: "Mid-level", type: "Full-time", location: "Multiple" },
        { title: "Digital Marketing Specialist", level: "Mid-level", type: "Full-time", location: "Remote" },
        { title: "Sales Development Representative", level: "Entry-level", type: "Full-time", location: "Remote" }
      ]
    },
    {
      department: "Operations & Manufacturing",
      openings: 6,
      locations: ["Cleveland, OH", "São Paulo, BR"],
      positions: [
        { title: "Manufacturing Operations Manager", level: "Senior", type: "Full-time", location: "Cleveland, OH" },
        { title: "Supply Chain Analyst", level: "Mid-level", type: "Full-time", location: "Cleveland, OH" },
        { title: "Production Supervisor", level: "Mid-level", type: "Full-time", location: "São Paulo, BR" },
        { title: "Quality Control Technician", level: "Entry-level", type: "Full-time", location: "Cleveland, OH" }
      ]
    },
    {
      department: "Technology & Digital",
      openings: 5,
      locations: ["Cleveland, OH", "Remote"],
      positions: [
        { title: "Software Development Manager", level: "Senior", type: "Full-time", location: "Cleveland, OH" },
        { title: "Data Scientist", level: "Mid-level", type: "Full-time", location: "Remote" },
        { title: "UX/UI Designer", level: "Mid-level", type: "Full-time", location: "Remote" },
        { title: "DevOps Engineer", level: "Mid-level", type: "Full-time", location: "Cleveland, OH" }
      ]
    }
  ];

  const getLevelColor = (level: string) => {
    const colors = {
      "Senior": "bg-red-100 text-red-800",
      "Mid-level": "bg-blue-100 text-blue-800",
      "Entry-level": "bg-green-100 text-green-800"
    };
    return colors[level as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Open Positions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore exciting career opportunities across our global operations. 
            Find the perfect role to advance your career and make a meaningful impact.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{dept.department}</CardTitle>
                        <CardDescription>
                          {dept.openings} open positions
                        </CardDescription>
                      </div>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">
                      {dept.openings} roles
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-2">Available Locations:</h5>
                      <div className="flex flex-wrap gap-2">
                        {dept.locations.map((location, locIndex) => (
                          <Badge key={locIndex} variant="outline" className="text-xs">
                            <MapPin className="w-3 h-3 mr-1" />
                            {location}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-3">Featured Positions:</h5>
                      <div className="space-y-3">
                        {dept.positions.map((position, posIndex) => (
                          <div key={posIndex} className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <h6 className="font-medium text-gray-900">{position.title}</h6>
                              <Badge className={`text-xs ${getLevelColor(position.level)}`}>
                                {position.level}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {position.location}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {position.type}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full" variant="outline">
                      View All {dept.department} Roles
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 focus-ring">
              Browse All Open Positions
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const CompanyPerks = () => {
  const perks = [
    {
      category: "Health & Wellness",
      icon: Heart,
      benefits: [
        "Comprehensive health, dental, and vision insurance",
        "Health savings account with company match",
        "On-site fitness facilities and wellness programs",
        "Mental health and employee assistance programs"
      ]
    },
    {
      category: "Financial Benefits",
      icon: DollarSign,
      benefits: [
        "Competitive salary with performance bonuses",
        "401(k) retirement plan with company match",
        "Stock purchase plan and profit sharing",
        "Flexible spending accounts"
      ]
    },
    {
      category: "Professional Growth",
      icon: TrendingUp,
      benefits: [
        "Tuition reimbursement and continuing education",
        "SpecMasters certification and training programs",
        "Leadership development and mentorship",
        "Conference attendance and industry events"
      ]
    },
    {
      category: "Work-Life Balance",
      icon: Clock,
      benefits: [
        "Flexible work schedules and remote work options",
        "Generous paid time off and holidays",
        "Parental leave and family support programs",
        "Sabbatical opportunities for long-term employees"
      ]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Benefits Package
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We invest in our employees&apos; success with a comprehensive benefits package 
            designed to support your health, financial security, and career growth.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {perks.map((perk, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <perk.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{perk.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {perk.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ApplicationProcess = () => (
  <section className="py-16 lg:py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Application Process
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Our streamlined application process is designed to help us get to know you 
          while making it easy for you to showcase your talents and experience.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          {[
            {
              step: 1,
              title: "Submit Application",
              description: "Apply online with your resume and cover letter. We review all applications within 5 business days.",
              timeline: "1-2 days"
            },
            {
              step: 2,
              title: "Initial Screening",
              description: "Phone or video screening with our recruiting team to discuss your background and the role.",
              timeline: "3-5 days"
            },
            {
              step: 3,
              title: "Team Interview",
              description: "In-depth interview with the hiring manager and team members, including technical assessments if applicable.",
              timeline: "1-2 weeks"
            },
            {
              step: 4,
              title: "Final Interview",
              description: "Final interview with leadership team and cultural fit assessment.",
              timeline: "1 week"
            },
            {
              step: 5,
              title: "Offer & Onboarding",
              description: "Job offer, background check, and comprehensive onboarding program to set you up for success.",
              timeline: "1-2 weeks"
            }
          ].map((step, index) => (
            <div key={index} className="flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">{step.step}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-700 mb-2">{step.description}</p>
                <Badge variant="secondary" className="text-xs">
                  Timeline: {step.timeline}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Questions About Our Process?
              </h3>
              <p className="text-gray-700 mb-6">
                Our recruiting team is here to help. Reach out with any questions 
                about specific roles or our application process.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 focus-ring">
                Contact Recruiting Team
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      <CareersHero />
      <WhyWorkHere />
      <OpenPositions />
      <CompanyPerks />
      <ApplicationProcess />
    </div>
  );
}
