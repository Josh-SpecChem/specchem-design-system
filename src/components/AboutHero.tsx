"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Building,
  Users,
  MapPin,
  Award,
  Target,
  Shield,
  Zap,
  Heart,
  ArrowRight,
  PlayCircle,
  Download
} from 'lucide-react';

const heroStats = [
  { label: "Years of Excellence", value: "45+", icon: Award, color: "text-blue-600" },
  { label: "Projects Completed", value: "25,000+", icon: Building, color: "text-green-600" },
  { label: "Team Members", value: "1,200+", icon: Users, color: "text-purple-600" },
  { label: "Countries Served", value: "48", icon: MapPin, color: "text-orange-600" }
];

export default function AboutHero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-blue-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/20">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/20 to-transparent"></div>
      </div>

      <div className="relative container mx-auto px-4 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm">
                    <Building className="w-4 h-4 mr-2" />
                    Founded 1979
                  </Badge>
                  <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm">
                    Industry Leader
                  </Badge>
                </div>

                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  Building Tomorrow&apos;s
                  <span className="block text-blue-300">Infrastructure Today</span>
                </h1>

                <p className="text-xl lg:text-2xl text-gray-200 leading-relaxed">
                  For over four decades, SpecChem has been the trusted partner for engineers, 
                  contractors, and specifiers who demand excellence in structural systems and 
                  protective technologies.
                </p>
              </div>

              {/* Mission Statement */}
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Our Mission</h3>
                <p className="text-gray-200">
                  To deliver innovative, high-performance solutions that protect and enhance 
                  critical infrastructure while empowering professionals with the knowledge 
                  and support they need to succeed.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white focus-ring">
                  <PlayCircle className="mr-2 w-5 h-5" />
                  Watch Our Story
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/20 focus-ring">
                  <Download className="mr-2 w-5 h-5" />
                  Company Overview
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/20 focus-ring">
                  Meet Our Team
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Right Column - Stats Grid */}
            <div className="space-y-6">
              {/* Company Stats */}
              <div className="grid grid-cols-2 gap-4">
                {heroStats.map((stat, index) => (
                  <Card key={index} className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition-smooth">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center mx-auto mb-4">
                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-300">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Core Values Preview */}
              <Card className="bg-white/10 backdrop-blur border-white/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Core Values</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100/20 rounded-lg flex items-center justify-center">
                        <Shield className="w-4 h-4 text-blue-300" />
                      </div>
                      <span className="text-sm text-gray-200">Quality & Safety</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100/20 rounded-lg flex items-center justify-center">
                        <Zap className="w-4 h-4 text-green-300" />
                      </div>
                      <span className="text-sm text-gray-200">Innovation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100/20 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4 text-purple-300" />
                      </div>
                      <span className="text-sm text-gray-200">Partnership</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-100/20 rounded-lg flex items-center justify-center">
                        <Heart className="w-4 h-4 text-orange-300" />
                      </div>
                      <span className="text-sm text-gray-200">Integrity</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center text-white/60">
            <span className="text-sm mb-2">Learn More</span>
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
