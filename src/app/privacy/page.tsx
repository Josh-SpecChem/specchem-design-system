"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield,
  Lock,
  Eye,
  Users,
  Globe,
  Mail,
  Phone,
  FileText,
  Calendar,
  CheckCircle,
  AlertCircle,
  Info,
  ArrowRight
} from 'lucide-react';

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 15, 2024";

  const sections = [
    {
      title: "Information We Collect",
      icon: Eye,
      content: [
        {
          subtitle: "Personal Information",
          details: "We collect personal information you provide directly to us, such as when you create an account, make a purchase, request information, or contact us. This may include your name, email address, phone number, company information, job title, and billing/shipping addresses."
        },
        {
          subtitle: "Technical Information",
          details: "We automatically collect certain technical information when you visit our website, including IP address, browser type, operating system, referring website, pages viewed, and time spent on our site. We use cookies and similar technologies to collect this information."
        },
        {
          subtitle: "Business Information",
          details: "For our B2B customers, we may collect information about your business, projects, purchasing history, preferences, and communication records to better serve your professional needs."
        }
      ]
    },
    {
      title: "How We Use Your Information",
      icon: Users,
      content: [
        {
          subtitle: "Service Provision",
          details: "We use your information to provide our products and services, process transactions, manage your account, respond to inquiries, and provide customer support."
        },
        {
          subtitle: "Communication",
          details: "We may use your contact information to send you technical updates, product information, training opportunities, newsletters, and other communications relevant to your professional interests."
        },
        {
          subtitle: "Improvement and Analytics",
          details: "We analyze usage patterns and feedback to improve our website, products, and services. This helps us enhance user experience and develop new solutions."
        },
        {
          subtitle: "Legal and Safety",
          details: "We may use information to comply with legal obligations, enforce our terms of service, protect our rights and property, and ensure the safety and security of our users."
        }
      ]
    },
    {
      title: "Information Sharing",
      icon: Globe,
      content: [
        {
          subtitle: "Service Providers",
          details: "We share information with trusted third-party service providers who assist us in operating our business, such as payment processors, shipping companies, IT service providers, and marketing platforms."
        },
        {
          subtitle: "Business Partners",
          details: "We may share information with authorized distributors, representatives, and business partners to provide you with local support and services."
        },
        {
          subtitle: "Legal Requirements",
          details: "We may disclose information when required by law, court order, or government regulation, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others."
        },
        {
          subtitle: "Business Transfers",
          details: "In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business transaction, subject to confidentiality obligations."
        }
      ]
    },
    {
      title: "Data Security",
      icon: Lock,
      content: [
        {
          subtitle: "Security Measures",
          details: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and access controls."
        },
        {
          subtitle: "Employee Access",
          details: "Access to personal information is limited to employees, contractors, and agents who need it to perform their job functions and who are bound by confidentiality obligations."
        },
        {
          subtitle: "Data Retention",
          details: "We retain personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce agreements."
        }
      ]
    },
    {
      title: "Your Rights and Choices",
      icon: Shield,
      content: [
        {
          subtitle: "Access and Updates",
          details: "You have the right to access, update, or correct your personal information. You can manage your account information through our customer portal or by contacting us directly."
        },
        {
          subtitle: "Marketing Communications",
          details: "You can opt out of marketing communications at any time by clicking the unsubscribe link in emails, adjusting your account preferences, or contacting us directly."
        },
        {
          subtitle: "Cookie Management",
          details: "You can control cookie preferences through your browser settings. Note that disabling certain cookies may affect website functionality and your user experience."
        },
        {
          subtitle: "Data Portability and Deletion",
          details: "Subject to applicable laws, you may request a copy of your personal information or request deletion of your data. We will respond to such requests in accordance with applicable legal requirements."
        }
      ]
    }
  ];

  const internationalNotices = [
    {
      region: "European Union (GDPR)",
      description: "For EU residents, we comply with the General Data Protection Regulation. You have additional rights including data portability, the right to be forgotten, and the right to object to processing.",
      contact: "gdpr-compliance@specchemllc.com"
    },
    {
      region: "California (CCPA)",
      description: "California residents have specific rights under the California Consumer Privacy Act, including the right to know what personal information is collected and the right to delete personal information.",
      contact: "privacy-ca@specchemllc.com"
    },
    {
      region: "Canada (PIPEDA)",
      description: "For Canadian residents, we comply with the Personal Information Protection and Electronic Documents Act and similar provincial privacy laws.",
      contact: "privacy-ca@specchemllc.com"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-600 to-slate-700 text-white py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, 
              and protect your personal information when you use our services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge className="bg-white bg-opacity-20 text-white text-sm px-4 py-2">
                <Calendar className="w-4 h-4 mr-2" />
                Last Updated: {lastUpdated}
              </Badge>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-slate-700">
                Download PDF Version
                <FileText className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Info className="w-6 h-6 text-blue-600" />
                  Privacy Policy Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">We collect minimal necessary information</h4>
                        <p className="text-sm text-gray-600">Only information needed to provide our services and support</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Your data is secured</h4>
                        <p className="text-sm text-gray-600">Industry-standard encryption and security measures</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">We don&apos;t sell personal information</h4>
                        <p className="text-sm text-gray-600">Your information is never sold to third parties</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">You control your data</h4>
                        <p className="text-sm text-gray-600">Access, update, or delete your information anytime</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Transparent practices</h4>
                        <p className="text-sm text-gray-600">Clear explanation of how we use your information</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Global compliance</h4>
                        <p className="text-sm text-gray-600">GDPR, CCPA, and other privacy law compliance</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {sections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {section.content.map((item, itemIndex) => (
                      <div key={itemIndex}>
                        <h4 className="font-semibold text-gray-900 mb-2">{item.subtitle}</h4>
                        <p className="text-gray-700 leading-relaxed">{item.details}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* International Privacy Notices */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                International Privacy Notices
              </h2>
              <p className="text-xl text-gray-600">
                Additional privacy rights and information for residents of specific regions.
              </p>
            </div>

            <div className="space-y-6">
              {internationalNotices.map((notice, index) => (
                <Card key={index} className="hover:shadow-lg transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Globe className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{notice.region}</h3>
                        <p className="text-gray-700 mb-4">{notice.description}</p>
                        <div className="flex items-center gap-2 text-sm text-blue-600">
                          <Mail className="w-4 h-4" />
                          <a href={`mailto:${notice.contact}`} className="hover:underline">
                            {notice.contact}
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact and Updates */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Mail className="w-6 h-6 text-blue-600" />
                    Contact Our Privacy Team
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">
                    Have questions about this privacy policy or how we handle your data? 
                    Our privacy team is here to help.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <a href="mailto:privacy@specchemllc.com" className="text-blue-600 hover:underline">
                        privacy@specchemllc.com
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-700">+1 (216) 555-0100</span>
                    </div>
                  </div>
                  <Button className="mt-4 w-full">
                    Contact Privacy Team
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <AlertCircle className="w-6 h-6 text-orange-600" />
                    Policy Updates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">
                    We may update this privacy policy periodically to reflect changes 
                    in our practices or applicable laws. We&apos;ll notify you of significant changes.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Last Updated:</span>
                      <span className="font-medium text-gray-900">{lastUpdated}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Version:</span>
                      <span className="font-medium text-gray-900">2.1</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Next Review:</span>
                      <span className="font-medium text-gray-900">July 2024</span>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4 w-full">
                    Subscribe to Updates
                    <Mail className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
