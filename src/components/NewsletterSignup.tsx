"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Mail,
  Bell,
  BookOpen,
  TrendingUp,
  Calendar,
  Users,
  Download,
  CheckCircle,
  Star,
  Gift,
  Target,
  Clock
} from 'lucide-react';

const newsletterBenefits = [
  {
    icon: Bell,
    title: "First Access",
    description: "Get early access to new whitepapers, guides, and research reports before public release"
  },
  {
    icon: Star,
    title: "Expert Insights",
    description: "Receive curated content and commentary from our team of material science experts"
  },
  {
    icon: Target,
    title: "Personalized Content",
    description: "Tailored recommendations based on your role, interests, and project requirements"
  },
  {
    icon: Gift,
    title: "Exclusive Resources",
    description: "Access subscriber-only content including detailed case studies and technical guides"
  }
];

const recentNewsletters = [
  {
    id: "1",
    title: "Infrastructure Investment Trends Q3 2025",
    date: "August 25, 2025",
    description: "Analysis of the latest infrastructure spending patterns and material specification trends across major projects.",
    subscribers: "12.5k",
    openRate: "68%",
    featured: true
  },
  {
    id: "2", 
    title: "DOT Specification Updates & Changes",
    date: "August 18, 2025",
    description: "Comprehensive roundup of recent DOT specification changes across multiple states with compliance guidance.",
    subscribers: "11.8k",
    openRate: "72%",
    featured: false
  },
  {
    id: "3",
    title: "Advanced Crack Repair Techniques Deep Dive",
    date: "August 11, 2025", 
    description: "Technical breakdown of innovative crack repair methodologies with real-world application examples.",
    subscribers: "10.9k",
    openRate: "65%",
    featured: false
  }
];

const contentCategories = [
  { name: "Technical Updates", description: "Latest product innovations and technical developments", selected: true },
  { name: "Industry News", description: "Market trends, regulations, and industry insights", selected: true },
  { name: "Case Studies", description: "Real-world project successes and lessons learned", selected: false },
  { name: "Training Content", description: "Educational materials and certification opportunities", selected: false },
  { name: "Research Reports", description: "In-depth research and white papers", selected: false },
  { name: "Product Announcements", description: "New product launches and updates", selected: true }
];

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [role, setRole] = useState('');
  const [interests, setInterests] = useState<string[]>(['Technical Updates', 'Industry News', 'Product Announcements']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Welcome to SpecPros!
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for subscribing. You&apos;ll receive your first curated resource digest within 48 hours, 
              plus immediate access to our subscriber-only content library.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="focus-ring">
                <BookOpen className="mr-2 w-4 h-4" />
                Access Subscriber Library
              </Button>
              <Button size="lg" variant="outline" className="focus-ring">
                Browse Latest Resources
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Newsletter Info */}
            <div className="space-y-8">
              <div>
                <Badge className="bg-blue-600 text-white mb-4">
                  <Mail className="w-3 h-3 mr-1" />
                  SpecPros Newsletter
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Stay Ahead with Expert Insights
                </h2>
                <p className="text-xl text-gray-600">
                  Join 12,500+ construction professionals who receive our weekly digest of 
                  technical resources, industry updates, and expert analysis.
                </p>
              </div>

              {/* Benefits */}
              <div className="grid md:grid-cols-2 gap-6">
                {newsletterBenefits.map((benefit, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Newsletters */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Editions</h3>
                <div className="space-y-3">
                  {recentNewsletters.map((newsletter) => (
                    <div key={newsletter.id} className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 line-clamp-1">{newsletter.title}</h4>
                        {newsletter.featured && (
                          <Badge className="bg-orange-100 text-orange-800 text-xs">Featured</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">{newsletter.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{newsletter.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          <span>{newsletter.subscribers} subscribers</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>{newsletter.openRate} open rate</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Signup Form */}
            <div>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl">Subscribe to SpecPros</CardTitle>
                  <CardDescription>
                    Get personalized content delivered to your inbox weekly
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your.email@company.com"
                        required
                        className="focus-ring"
                      />
                    </div>

                    {/* First Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name
                      </label>
                      <Input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="John"
                        className="focus-ring"
                      />
                    </div>

                    {/* Role */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Professional Role
                      </label>
                      <select 
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus-ring"
                      >
                        <option value="">Select your role</option>
                        <option value="engineer">Engineer</option>
                        <option value="contractor">Contractor</option>
                        <option value="specifier">Specifier</option>
                        <option value="procurement">Procurement</option>
                        <option value="project-manager">Project Manager</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Content Interests */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Content Interests
                      </label>
                      <div className="space-y-2">
                        {contentCategories.map((category) => (
                          <label key={category.name} className="flex items-start gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={interests.includes(category.name)}
                              onChange={() => toggleInterest(category.name)}
                              className="mt-1 rounded focus-ring"
                            />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{category.name}</div>
                              <div className="text-xs text-gray-600">{category.description}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Frequency */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Frequency
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="frequency" value="weekly" defaultChecked className="focus-ring" />
                          <span className="text-sm">Weekly digest</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="frequency" value="monthly" className="focus-ring" />
                          <span className="text-sm">Monthly summary</span>
                        </label>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button 
                      type="submit" 
                      className="w-full focus-ring" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="mr-2 w-4 h-4 animate-spin" />
                          Subscribing...
                        </>
                      ) : (
                        <>
                          <Mail className="mr-2 w-4 h-4" />
                          Subscribe to SpecPros
                        </>
                      )}
                    </Button>

                    {/* Privacy Note */}
                    <p className="text-xs text-gray-600">
                      By subscribing, you agree to our privacy policy. Unsubscribe at any time. 
                      We respect your inbox and will never share your information.
                    </p>
                  </form>
                </CardContent>
              </Card>

              {/* Social Proof */}
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>12,500+ subscribers</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>4.8/5 rating</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    <span>85% weekly engagement</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
