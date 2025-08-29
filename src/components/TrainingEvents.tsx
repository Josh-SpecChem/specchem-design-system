"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar, Clock, MapPin, Users, Award } from 'lucide-react';
import { trainingEvents } from '@/lib/fixtures';

export default function TrainingEvents() {
  const upcomingEvents = trainingEvents.filter(event => event.date).slice(0, 3);
  const onDemandContent = trainingEvents.filter(event => !event.date);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            SpecMasters Training
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Get Job-Ready Training — Fast
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master concrete application techniques with expert-led training. 
            Earn continuing education credits while learning field-tested best practices.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Upcoming Events */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary" />
              Upcoming Sessions
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-smooth">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                        {event.type}
                      </Badge>
                      {event.credits && (
                        <Badge variant="outline" className="text-xs">
                          <Award className="w-3 h-3 mr-1" />
                          {event.credits}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
                    <CardDescription>{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        {event.date && new Date(event.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                      
                      {event.time && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          {event.time} • {event.duration}
                        </div>
                      )}
                      
                      {event.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        For {event.audience}
                      </div>
                    </div>
                    
                    <Button className="w-full focus-ring">
                      Register Now
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* On-Demand Content */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6 text-primary" />
              Available On-Demand
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {onDemandContent.map((content) => (
                <Card key={content.id} className="hover:shadow-lg transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        Available Now
                      </Badge>
                      {content.credits && (
                        <Badge variant="outline" className="text-xs">
                          <Award className="w-3 h-3 mr-1" />
                          {content.credits}
                        </Badge>
                      )}
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-2">{content.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{content.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{content.duration}</span>
                        <span>•</span>
                        <span>For {content.audience}</span>
                      </div>
                      
                      <Button size="sm" variant="outline" className="focus-ring">
                        Access Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Button size="lg" variant="outline" className="border-2 focus-ring">
              View All Training & Events
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <p className="text-sm text-gray-500 mt-4">
              Custom training available for teams of 10+. 
              <Button variant="link" className="p-0 h-auto ml-1 text-sm focus-ring">
                Contact our training team
              </Button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
