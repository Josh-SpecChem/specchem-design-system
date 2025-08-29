"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Phone,
  Mail,
  MapPin,
  Clock,
  Building,
  Users,
  MessageCircle,
  Globe,
  Briefcase,
  GraduationCap,
  Wrench,
  FileText,
  ArrowRight,
  Send,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';

const ContactHero = () => (
  <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 lg:py-20">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Badge className="mb-6 bg-white bg-opacity-20 text-white text-sm px-4 py-2">
          We&apos;re Here to Help
        </Badge>
        <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          Get in Touch with
          <span className="block text-blue-200">SpecChem Experts</span>
        </h1>
        <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
          Whether you need technical support, project consultation, or product information, 
          our team is ready to provide the expertise you need.
        </p>
        
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">24/7</div>
            <div className="text-blue-200">Technical Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">&lt;2hr</div>
            <div className="text-blue-200">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">200+</div>
            <div className="text-blue-200">Local Experts</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">48</div>
            <div className="text-blue-200">Countries</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
            Call Now: +1 (800) 842-8851
            <Phone className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
            Start Live Chat
            <MessageCircle className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    inquiryType: '',
    message: '',
    urgency: 'normal'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isSubmitted) {
    return (
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-8 border-green-200 bg-green-50">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Thank You for Contacting Us!
              </h2>
              <p className="text-gray-700 mb-6">
                We&apos;ve received your message and a member of our team will get back to you within 2 hours. 
                If your inquiry is urgent, please call our 24/7 hotline at +1 (800) 842-8851.
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Reference ID:</strong> SC-{Date.now().toString().slice(-6)}</p>
                <p><strong>Expected Response:</strong> Within 2 hours</p>
              </div>
              <Button 
                className="mt-6" 
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    company: '',
                    projectType: '',
                    inquiryType: '',
                    message: '',
                    urgency: 'normal'
                  });
                }}
              >
                Submit Another Inquiry
              </Button>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Send Us a Message
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fill out the form below and our team will get back to you with personalized 
            assistance for your project needs.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Project Details */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Inquiry Type *
                    </label>
                    <select
                      name="inquiryType"
                      required
                      value={formData.inquiryType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select inquiry type...</option>
                      <option value="technical-support">Technical Support</option>
                      <option value="product-info">Product Information</option>
                      <option value="project-consultation">Project Consultation</option>
                      <option value="pricing-quote">Pricing & Quote</option>
                      <option value="training">Training & Certification</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Type
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select project type...</option>
                      <option value="bridge-infrastructure">Bridge Infrastructure</option>
                      <option value="highway-construction">Highway Construction</option>
                      <option value="building-restoration">Building Restoration</option>
                      <option value="transit-systems">Transit Systems</option>
                      <option value="marine-construction">Marine Construction</option>
                      <option value="industrial-facilities">Industrial Facilities</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="urgency"
                        value="low"
                        checked={formData.urgency === 'low'}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <span className="text-sm">Low (General inquiry)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="urgency"
                        value="normal"
                        checked={formData.urgency === 'normal'}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <span className="text-sm">Normal (2 hour response)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="urgency"
                        value="high"
                        checked={formData.urgency === 'high'}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <span className="text-sm">High (Immediate attention)</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Please provide details about your inquiry, project requirements, or specific questions you have..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {formData.urgency === 'high' && (
                  <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-orange-800">High Priority Inquiry</h4>
                        <p className="text-sm text-orange-700 mt-1">
                          For immediate assistance, please call our 24/7 hotline at <strong>+1 (800) 842-8851</strong> 
                          or use our live chat feature for faster response.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      Sending Message...
                      <div className="ml-2 w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

const ContactMethods = () => {
  const contactMethods = [
    {
      title: "Sales Inquiries",
      description: "Product information, quotes, and new business opportunities",
      icon: Briefcase,
      color: "blue",
      contacts: [
        { label: "North America", value: "+1 (800) 842-8851", type: "phone" },
        { label: "Email", value: "sales@specchemllc.com", type: "email" },
        { label: "Hours", value: "Monday-Friday: 7 AM - 6 PM EST", type: "info" }
      ]
    },
    {
      title: "Technical Support",
      description: "24/7 expert technical assistance and project consultation",
      icon: Wrench,
      color: "green",
      contacts: [
        { label: "24/7 Hotline", value: "+1 (800) 842-8851", type: "phone" },
        { label: "Emergency", value: "+1 (800) 842-8851 ext. 911", type: "phone" },
        { label: "Email", value: "support@specchemllc.com", type: "email" }
      ]
    },
    {
      title: "Training & Education",
      description: "SpecMasters certification programs and educational resources",
      icon: GraduationCap,
      color: "purple",
      contacts: [
        { label: "Training Team", value: "+1 (216) 555-0199", type: "phone" },
        { label: "Email", value: "training@specchemllc.com", type: "email" },
        { label: "Portal", value: "learning.specchemllc.com", type: "link" }
      ]
    },
    {
      title: "Corporate Information",
      description: "Media inquiries, investor relations, and corporate communications",
      icon: Building,
      color: "orange",
      contacts: [
        { label: "Main Office", value: "+1 (216) 555-0100", type: "phone" },
        { label: "Media", value: "media@specchemllc.com", type: "email" },
        { label: "Investors", value: "investors@specchemllc.com", type: "email" }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: "bg-blue-100", text: "text-blue-600" },
      green: { bg: "bg-green-100", text: "text-green-600" },
      purple: { bg: "bg-purple-100", text: "text-purple-600" },
      orange: { bg: "bg-orange-100", text: "text-orange-600" }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Direct Contact Methods
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the most appropriate contact method for your specific needs. 
            Our specialized teams are ready to provide expert assistance.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {contactMethods.map((method, index) => {
              const colorClasses = getColorClasses(method.color);
              return (
                <Card key={index} className="hover:shadow-lg transition-smooth">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${colorClasses.bg} rounded-lg flex items-center justify-center`}>
                        <method.icon className={`w-6 h-6 ${colorClasses.text}`} />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{method.title}</CardTitle>
                        <CardDescription>
                          {method.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {method.contacts.map((contact, contactIndex) => (
                        <div key={contactIndex} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{contact.label}:</span>
                          {contact.type === 'phone' && (
                            <a href={`tel:${contact.value}`} className="text-sm text-blue-600 hover:underline font-medium">
                              {contact.value}
                            </a>
                          )}
                          {contact.type === 'email' && (
                            <a href={`mailto:${contact.value}`} className="text-sm text-blue-600 hover:underline font-medium">
                              {contact.value}
                            </a>
                          )}
                          {contact.type === 'link' && (
                            <a href={`https://${contact.value}`} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline font-medium">
                              {contact.value}
                            </a>
                          )}
                          {contact.type === 'info' && (
                            <span className="text-sm text-gray-700 font-medium">{contact.value}</span>
                          )}
                        </div>
                      ))}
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

const OfficeLocations = () => {
  const locations = [
    {
      name: "Global Headquarters",
      address: "1234 Industrial Way\nCleveland, OH 44115\nUnited States",
      phone: "+1 (216) 555-0100",
      email: "headquarters@specchemllc.com",
      services: ["Executive Offices", "R&D Facilities", "Manufacturing", "Training Center"]
    },
    {
      name: "European Operations",
      address: "Amstel Business Park\n1000 AB Amsterdam\nNetherlands",
      phone: "+31 20 123 4567",
      email: "europe@specchemllc.com",
      services: ["Regional Sales", "Technical Support", "Distribution", "Training"]
    },
    {
      name: "Asia Pacific Hub",
      address: "Marina Bay Financial Centre\nSingapore 018983",
      phone: "+65 6789 0123",
      email: "asiapac@specchemllc.com",
      services: ["Regional Sales", "Smart City Solutions", "Technical Support"]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Office Locations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Visit us at one of our global offices or connect with your regional team 
            for local support and expertise.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">{location.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-gray-700 text-sm whitespace-pre-line">
                      {location.address}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <a href={`tel:${location.phone}`} className="text-sm text-blue-600 hover:underline">
                          {location.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <a href={`mailto:${location.email}`} className="text-sm text-blue-600 hover:underline">
                          {location.email}
                        </a>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-medium text-gray-900 text-sm mb-2">Services:</h5>
                      <div className="flex flex-wrap gap-2">
                        {location.services.map((service, serviceIndex) => (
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
                        Call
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

const EmergencySupport = () => (
  <section className="py-16 lg:py-24 bg-red-50">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8 text-red-600" />
        </div>
        
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
          Emergency Technical Support
        </h2>
        
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          Experiencing a critical infrastructure issue that requires immediate attention? 
          Our emergency response team is available 24/7/365 to provide urgent technical support.
        </p>
        
        <div className="bg-white rounded-lg p-8 shadow-lg mb-8">
          <h3 className="text-2xl font-bold text-red-600 mb-4">
            Emergency Hotline
          </h3>
          <div className="text-3xl font-bold text-gray-900 mb-2">
            +1 (800) 842-8851
          </div>
          <div className="text-lg text-gray-600 mb-4">
            Press 1 for Emergency Support
          </div>
          <p className="text-sm text-gray-600">
            Available 24/7 • Average response time: 15 minutes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-left">
          <div className="bg-white rounded-lg p-6 shadow">
            <h4 className="font-bold text-gray-900 mb-3">When to Call Emergency Support:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                Structural failure or safety concerns
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                Product performance issues affecting public safety
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                Time-sensitive project issues
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                Environmental or compliance emergencies
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow">
            <h4 className="font-bold text-gray-900 mb-3">Emergency Response Process:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-red-600">1</span>
                </div>
                Immediate phone assessment (15 min)
              </li>
              <li className="flex items-start gap-2">
                <div className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-red-600">2</span>
                </div>
                Expert team mobilization (1 hour)
              </li>
              <li className="flex items-start gap-2">
                <div className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-red-600">3</span>
                </div>
                On-site support if needed (4-8 hours)
              </li>
              <li className="flex items-start gap-2">
                <div className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-red-600">4</span>
                </div>
                Continuous monitoring until resolved
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
            Call Emergency Hotline Now
            <Phone className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <ContactHero />
      <ContactForm />
      <ContactMethods />
      <OfficeLocations />
      <EmergencySupport />
    </div>
  );
}
