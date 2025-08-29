"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Search,
  ChevronDown,
  ChevronUp,
  Phone,
  MessageCircle,
  Mail,
  FileText,
  Download,
  Video,
  Book,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  Wrench,
  Shield,
  Truck,
  CreditCard
} from 'lucide-react';

const SupportHero = () => (
  <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 lg:py-20">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Badge className="mb-6 bg-white bg-opacity-20 text-white text-sm px-4 py-2">
          Help Center
        </Badge>
        <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          Support & 
          <span className="block text-blue-200">Frequently Asked Questions</span>
        </h1>
        <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
          Find answers to common questions, access technical resources, and get the support 
          you need to succeed with SpecChem solutions.
        </p>
        
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">24/7</div>
            <div className="text-blue-200">Support Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">500+</div>
            <div className="text-blue-200">Help Articles</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">&lt;2hr</div>
            <div className="text-blue-200">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">98%</div>
            <div className="text-blue-200">Issue Resolution Rate</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help articles, guides, or common questions..."
              className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <Button className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700">
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Categories', icon: HelpCircle },
    { id: 'products', label: 'Product Information', icon: Wrench },
    { id: 'technical', label: 'Technical Support', icon: Lightbulb },
    { id: 'ordering', label: 'Ordering & Pricing', icon: CreditCard },
    { id: 'shipping', label: 'Shipping & Delivery', icon: Truck },
    { id: 'safety', label: 'Safety & Compliance', icon: Shield },
    { id: 'training', label: 'Training & Certification', icon: Users }
  ];

  const faqs = [
    {
      id: 1,
      category: 'products',
      question: "What types of infrastructure projects are SpecChem products suitable for?",
      answer: "SpecChem products are designed for a wide range of infrastructure applications including bridge construction and repair, highway and roadway projects, building restoration, transit systems, marine and coastal infrastructure, industrial facilities, and specialty applications. Our solutions are used in both new construction and rehabilitation projects across transportation, commercial, residential, and industrial sectors."
    },
    {
      id: 2,
      category: 'products',
      question: "How do I select the right SpecChem product for my specific project?",
      answer: "Product selection depends on several factors including substrate type, environmental conditions, performance requirements, and application method. We recommend consulting with our technical team who can review your project specifications and provide personalized recommendations. You can also use our online product selector tool or contact your local SpecChem representative for detailed guidance."
    },
    {
      id: 3,
      category: 'technical',
      question: "What technical support is available during project execution?",
      answer: "We provide comprehensive technical support including pre-project consultation, application guidance, on-site technical assistance when needed, troubleshooting support, and post-installation follow-up. Our technical team is available 24/7 for urgent issues, and we offer both phone and video support to help ensure project success."
    },
    {
      id: 4,
      category: 'technical',
      question: "Do you provide installation training for your products?",
      answer: "Yes, we offer comprehensive training through our SpecMasters program. This includes hands-on installation training, best practices workshops, safety protocols, troubleshooting techniques, and certification programs. Training is available both at our facilities and on-site at your location. We also provide online resources and video tutorials for reference."
    },
    {
      id: 5,
      category: 'ordering',
      question: "How can I get pricing information and place orders?",
      answer: "You can obtain pricing through several channels: contact your local SpecChem representative, call our sales team at +1 (800) 842-8851, submit a quote request through our website, or email sales@specchemllc.com. For large projects, we provide detailed proposals with quantity discounts. Orders can be placed through your representative, by phone, or through our online portal for registered customers."
    },
    {
      id: 6,
      category: 'ordering',
      question: "Do you offer quantity discounts for large projects?",
      answer: "Yes, we provide competitive pricing for large volume orders and long-term contracts. Discount tiers are based on quantity, project scope, and customer relationship. Our sales team works closely with contractors and owners to develop cost-effective solutions that meet both performance and budget requirements. Contact us with your project details for a customized quote."
    },
    {
      id: 7,
      category: 'shipping',
      question: "What are your typical delivery times and shipping options?",
      answer: "Standard delivery times are 3-5 business days for stock items to most locations in North America. Express shipping (1-2 days) is available for urgent needs. International shipping times vary by destination, typically 1-3 weeks. We offer various shipping options including standard freight, expedited delivery, job-site delivery, and will-call pickup from our distribution centers."
    },
    {
      id: 8,
      category: 'shipping',
      question: "Can products be delivered directly to job sites?",
      answer: "Absolutely. We provide direct job-site delivery for most orders. Our logistics team coordinates with your project schedule to ensure materials arrive when needed. We can accommodate special delivery requirements including specific time windows, crane truck delivery for elevated locations, and coordination with general contractors. Additional charges may apply for special delivery services."
    },
    {
      id: 9,
      category: 'safety',
      question: "What safety data sheets and compliance information do you provide?",
      answer: "We provide comprehensive Safety Data Sheets (SDS) for all products, which include hazard information, handling procedures, storage requirements, and emergency response procedures. All products comply with relevant OSHA, EPA, and DOT regulations. We also provide compliance certificates, environmental impact data, and can assist with project-specific safety planning and documentation."
    },
    {
      id: 10,
      category: 'safety',
      question: "Are your products environmentally friendly and sustainable?",
      answer: "Many of our products are formulated with environmental sustainability in mind, including low-VOC formulations, bio-based ingredients, and recyclable packaging. We're committed to reducing our environmental impact and offer green product alternatives for environmentally sensitive projects. Our sustainability report provides detailed information about our environmental initiatives and product certifications."
    },
    {
      id: 11,
      category: 'training',
      question: "How do I become SpecMaster certified?",
      answer: "SpecMaster certification involves completing our comprehensive training program, which includes online coursework, hands-on practical sessions, and a certification exam. The program covers product knowledge, application techniques, safety procedures, and troubleshooting. Certification is valid for two years and includes continuing education requirements. Contact our training team to enroll in the next available session."
    },
    {
      id: 12,
      category: 'training',
      question: "What ongoing education resources do you offer?",
      answer: "We provide extensive continuing education resources including webinars, technical bulletins, case study reviews, product updates, industry trend discussions, and advanced application workshops. SpecMaster certified professionals receive access to our exclusive learning portal with advanced resources, peer networking opportunities, and early access to new products and techniques."
    }
  ];

  const filteredFAQs = selectedCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find quick answers to the most common questions about our products, 
            services, and support offerings.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center gap-2"
                >
                  <category.icon className="w-4 h-4" />
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <Card key={faq.id} className="hover:shadow-md transition-smooth">
                <CardHeader 
                  className="cursor-pointer"
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-left pr-4">
                      {faq.question}
                    </CardTitle>
                    {openFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </div>
                </CardHeader>
                {openFAQ === index && (
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No FAQs found</h3>
              <p className="text-gray-500">Try selecting a different category or contact our support team.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const SupportChannels = () => {
  const channels = [
    {
      title: "24/7 Technical Hotline",
      description: "Speak directly with technical experts for immediate assistance",
      icon: Phone,
      color: "red",
      action: "Call +1 (800) 842-8851",
      availability: "Available 24/7",
      responseTime: "Immediate"
    },
    {
      title: "Live Chat Support",
      description: "Quick answers to common questions and real-time assistance",
      icon: MessageCircle,
      color: "blue",
      action: "Start Live Chat",
      availability: "Monday-Friday: 7 AM - 7 PM EST",
      responseTime: "< 2 minutes"
    },
    {
      title: "Email Support",
      description: "Detailed technical questions and comprehensive project assistance",
      icon: Mail,
      color: "green",
      action: "Email support@specchemllc.com",
      availability: "24/7 submission",
      responseTime: "< 2 hours"
    },
    {
      title: "Remote Video Support",
      description: "Visual troubleshooting and installation guidance via video call",
      icon: Video,
      color: "purple",
      action: "Schedule Video Call",
      availability: "Monday-Friday: 8 AM - 6 PM EST",
      responseTime: "Same day"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      red: { bg: "bg-red-100", text: "text-red-600", button: "bg-red-600 hover:bg-red-700" },
      blue: { bg: "bg-blue-100", text: "text-blue-600", button: "bg-blue-600 hover:bg-blue-700" },
      green: { bg: "bg-green-100", text: "text-green-600", button: "bg-green-600 hover:bg-green-700" },
      purple: { bg: "bg-purple-100", text: "text-purple-600", button: "bg-purple-600 hover:bg-purple-700" }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Get Support Your Way
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the support channel that works best for your needs. Our expert team 
            is ready to help you succeed with personalized assistance.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {channels.map((channel, index) => {
              const colorClasses = getColorClasses(channel.color);
              return (
                <Card key={index} className="hover:shadow-lg transition-smooth">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 ${colorClasses.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <channel.icon className={`w-8 h-8 ${colorClasses.text}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{channel.title}</CardTitle>
                        <CardDescription className="text-gray-600">
                          {channel.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-900">Availability:</span>
                          <p className="text-gray-600">{channel.availability}</p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Response Time:</span>
                          <p className="text-gray-600">{channel.responseTime}</p>
                        </div>
                      </div>
                      
                      <Button className={`w-full ${colorClasses.button} focus-ring`}>
                        {channel.action}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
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

const ResourceLibrary = () => {
  const resources = [
    {
      title: "Technical Data Sheets",
      description: "Detailed product specifications, performance data, and application guidelines",
      icon: FileText,
      count: "150+ documents",
      link: "#",
      category: "Documentation"
    },
    {
      title: "Safety Data Sheets (SDS)",
      description: "Comprehensive safety information and handling procedures for all products",
      icon: Shield,
      count: "Complete library",
      link: "#",
      category: "Safety"
    },
    {
      title: "Installation Videos",
      description: "Step-by-step video guides for proper product installation and application",
      icon: Video,
      count: "50+ videos",
      link: "#",
      category: "Training"
    },
    {
      title: "Application Guides",
      description: "Best practices and detailed procedures for specific applications and substrates",
      icon: Book,
      count: "25+ guides",
      link: "#",
      category: "Documentation"
    },
    {
      title: "Troubleshooting Manual",
      description: "Common issues, solutions, and prevention strategies for field applications",
      icon: Wrench,
      count: "Comprehensive guide",
      link: "#",
      category: "Support"
    },
    {
      title: "Training Materials",
      description: "SpecMasters certification materials and continuing education resources",
      icon: Users,
      count: "Full curriculum",
      link: "#",
      category: "Training"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Resource Library
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access comprehensive technical resources, documentation, and training materials 
            to support your projects and professional development.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <resource.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <Badge variant="secondary" className="text-xs mb-1">
                        {resource.category}
                      </Badge>
                      <CardTitle className="text-lg">{resource.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-600 text-sm">{resource.description}</p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-600 font-medium">{resource.count}</span>
                      <Button size="sm" variant="outline">
                        Access Library
                        <ExternalLink className="ml-2 w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Card className="bg-blue-50 border-blue-200 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Need a Specific Resource?
                </h3>
                <p className="text-gray-600 mb-6">
                  Can&apos;t find what you&apos;re looking for? Our team can provide custom documentation, 
                  project-specific guides, or additional resources tailored to your needs.
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700 focus-ring">
                  Request Custom Resource
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

const SupportStats = () => {
  const stats = [
    {
      metric: "Customer Satisfaction",
      value: "98.5%",
      description: "Based on post-support surveys",
      trend: "+2.3%"
    },
    {
      metric: "Average Response Time",
      value: "1.8 hrs",
      description: "For email and chat inquiries",
      trend: "-15 min"
    },
    {
      metric: "First-Call Resolution",
      value: "87%",
      description: "Issues resolved on first contact",
      trend: "+5%"
    },
    {
      metric: "Support Articles",
      value: "500+",
      description: "Comprehensive help documentation",
      trend: "+50"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Support Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to exceptional support is reflected in our performance metrics 
            and customer satisfaction scores.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-smooth">
                <CardContent className="p-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {stat.value}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {stat.metric}
                  </h4>
                  <p className="text-gray-600 text-sm mb-3">
                    {stat.description}
                  </p>
                  <Badge className="bg-green-100 text-green-800 text-xs">
                    {stat.trend} vs. last year
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function SupportPage() {
  return (
    <div className="min-h-screen">
      <SupportHero />
      <FAQSection />
      <SupportChannels />
      <ResourceLibrary />
      <SupportStats />
    </div>
  );
}
