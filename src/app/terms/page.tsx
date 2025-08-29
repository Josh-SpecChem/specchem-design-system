"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileText,
  Scale,
  Shield,
  AlertTriangle,
  Users,
  Globe,
  CreditCard,
  Truck,
  Calendar,
  Mail,
  Phone,
  CheckCircle,
  Info,
  ArrowRight
} from 'lucide-react';

export default function TermsOfServicePage() {
  const lastUpdated = "January 15, 2024";

  const sections = [
    {
      title: "Acceptance of Terms",
      icon: CheckCircle,
      content: "By accessing or using SpecChem's website, products, or services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services. These terms constitute a legally binding agreement between you and SpecChem LLC."
    },
    {
      title: "Use License and Restrictions",
      icon: Shield,
      content: "We grant you a limited, non-exclusive, non-transferable license to use our website and services for their intended commercial and professional purposes. You may not: (a) modify, copy, or create derivative works of our content; (b) use our services for unlawful purposes; (c) attempt to gain unauthorized access to our systems; (d) interfere with other users' access to our services; (e) use automated systems to access our services without permission."
    },
    {
      title: "Product Information and Ordering",
      icon: CreditCard,
      content: "All product information, specifications, and pricing on our website are subject to change without notice. We strive for accuracy but do not warrant that product descriptions are error-free. Orders are subject to acceptance by SpecChem. We reserve the right to refuse or cancel orders at our discretion. Prices are exclusive of applicable taxes unless otherwise stated."
    },
    {
      title: "Payment Terms",
      icon: CreditCard,
      content: "Payment terms are established based on your credit approval and account standing. Standard payment terms are net 30 days from invoice date unless otherwise agreed. Late payments may incur finance charges. We reserve the right to require prepayment or alternative payment arrangements. All prices are in US Dollars unless otherwise specified."
    },
    {
      title: "Shipping and Delivery",
      icon: Truck,
      content: "Shipping and delivery terms are specified at the time of order. Risk of loss and title pass to the buyer upon delivery to the carrier. Delivery dates are estimates and not guaranteed. SpecChem is not liable for delays caused by carriers, weather, or circumstances beyond our control. Claims for shipping damage must be made within 5 days of delivery."
    },
    {
      title: "Product Warranties",
      icon: Shield,
      content: "Products are warranted to conform to published specifications when used according to our instructions and within the shelf life period. This warranty is limited to product replacement or refund and does not cover consequential damages. The warranty is void if products are modified, misused, or stored improperly. This is our sole warranty and is in lieu of all other warranties, express or implied."
    },
    {
      title: "Technical Support and Services",
      icon: Users,
      content: "We provide technical support and consultation services to assist with proper product selection and application. Such services are provided as a convenience and do not constitute a warranty or guarantee of project success. You remain solely responsible for product selection, application, and project outcomes. Our liability for technical services is limited to re-performance of the services."
    },
    {
      title: "Intellectual Property",
      icon: FileText,
      content: "All content on our website, including text, graphics, logos, images, and software, is the property of SpecChem or its licensors and is protected by copyright, trademark, and other intellectual property laws. You may not use our trademarks or copyrighted materials without written permission. Product formulations, technical data, and proprietary information remain our exclusive property."
    },
    {
      title: "Limitation of Liability",
      icon: AlertTriangle,
      content: "IN NO EVENT SHALL SPECCHEM BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID FOR THE SPECIFIC PRODUCT OR SERVICE GIVING RISE TO THE CLAIM."
    },
    {
      title: "Indemnification",
      icon: Scale,
      content: "You agree to indemnify, defend, and hold harmless SpecChem, its officers, directors, employees, and agents from any claims, damages, losses, costs, or expenses (including reasonable attorneys' fees) arising from your use of our products or services, violation of these terms, or infringement of any intellectual property or other rights of third parties."
    },
    {
      title: "Force Majeure",
      icon: AlertTriangle,
      content: "SpecChem shall not be liable for any failure or delay in performance under these terms due to causes beyond our reasonable control, including but not limited to acts of God, natural disasters, war, terrorism, labor disputes, government actions, material shortages, or transportation disruptions. We will make commercially reasonable efforts to mitigate the effects of such events."
    },
    {
      title: "Governing Law and Jurisdiction",
      icon: Scale,
      content: "These terms shall be governed by and construed in accordance with the laws of the State of Ohio, United States, without regard to its conflict of law provisions. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the state and federal courts located in Cuyahoga County, Ohio. You consent to personal jurisdiction in such courts."
    }
  ];

  const importantNotices = [
    {
      title: "Professional Use Only",
      icon: AlertTriangle,
      description: "SpecChem products are intended for professional use by qualified contractors and technicians. Proper training, safety equipment, and adherence to application instructions are required.",
      severity: "warning"
    },
    {
      title: "Safety Requirements",
      icon: Shield,
      description: "All users must comply with applicable safety regulations and use appropriate personal protective equipment. Consult Safety Data Sheets before use.",
      severity: "error"
    },
    {
      title: "Technical Consultation",
      icon: Users,
      description: "For optimal results, consult with SpecChem technical representatives before starting any project. Technical support is available 24/7.",
      severity: "info"
    }
  ];

  const getNoticeColor = (severity: string) => {
    const colors = {
      warning: { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-800", icon: "text-yellow-600" },
      error: { bg: "bg-red-50", border: "border-red-200", text: "text-red-800", icon: "text-red-600" },
      info: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800", icon: "text-blue-600" }
    };
    return colors[severity as keyof typeof colors] || colors.info;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-600 to-slate-700 text-white py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Terms of Service
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
              These terms govern your use of SpecChem products and services. 
              Please read carefully before using our products or services.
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

      {/* Important Notices */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Important Notices</h2>
              <p className="text-gray-600">Please review these important notices before proceeding</p>
            </div>

            <div className="space-y-4">
              {importantNotices.map((notice, index) => {
                const colors = getNoticeColor(notice.severity);
                return (
                  <Card key={index} className={`${colors.bg} ${colors.border} border`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <notice.icon className={`w-6 h-6 ${colors.icon}`} />
                        </div>
                        <div>
                          <h3 className={`font-bold mb-2 ${colors.text}`}>{notice.title}</h3>
                          <p className={`${colors.text} opacity-90`}>{notice.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {sections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{section.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Additional Legal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-blue-600" />
                    Related Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <a href="/privacy" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <span className="font-medium text-gray-900">Privacy Policy</span>
                      <ArrowRight className="w-4 h-4 text-gray-500" />
                    </a>
                    <a href="/safety" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <span className="font-medium text-gray-900">Safety Data Sheets</span>
                      <ArrowRight className="w-4 h-4 text-gray-500" />
                    </a>
                    <a href="/warranty" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <span className="font-medium text-gray-900">Product Warranties</span>
                      <ArrowRight className="w-4 h-4 text-gray-500" />
                    </a>
                    <a href="/compliance" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <span className="font-medium text-gray-900">Compliance Information</span>
                      <ArrowRight className="w-4 h-4 text-gray-500" />
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Scale className="w-6 h-6 text-blue-600" />
                    Legal Compliance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">International Trade</h4>
                      <p className="text-sm text-gray-600">All international transactions are subject to applicable export controls and trade regulations.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Environmental Compliance</h4>
                      <p className="text-sm text-gray-600">Products must be used in accordance with local environmental regulations and disposal requirements.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Building Codes</h4>
                      <p className="text-sm text-gray-600">Ensure all applications comply with applicable building codes and industry standards.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Questions About These Terms?
              </h2>
              <p className="text-xl text-gray-600">
                Our legal team is available to help clarify any questions about these terms of service.
              </p>
            </div>

            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-blue-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Legal Department
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <a href="mailto:legal@specchemllc.com" className="text-blue-600 hover:underline">
                      legal@specchemllc.com
                    </a>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>+1 (216) 555-0100</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <p><strong>Mailing Address:</strong></p>
                  <p>SpecChem LLC - Legal Department</p>
                  <p>1234 Industrial Way</p>
                  <p>Cleveland, OH 44115</p>
                  <p>United States</p>
                </div>

                <Button className="w-full">
                  Contact Legal Team
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Agreement Acknowledgment */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Agreement Acknowledgment
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              By continuing to use SpecChem products and services, you acknowledge that you have read, 
              understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, 
              please discontinue use of our products and services immediately.
            </p>

            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <strong className="text-gray-900">Effective Date:</strong>
                <br />
                {lastUpdated}
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-gray-900">Version:</strong>
                <br />
                3.2
              </div>
              <div className="bg-white rounded-lg p-4">
                <strong className="text-gray-900">Next Review:</strong>
                <br />
                July 2024
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
