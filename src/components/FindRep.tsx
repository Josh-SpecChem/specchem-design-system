"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Phone, Mail, MapPin, User, Clock } from 'lucide-react';
import { territoryReps } from '@/lib/fixtures';

export default function FindRep() {
  const [zipCode, setZipCode] = useState('');
  const [selectedRep, setSelectedRep] = useState<typeof territoryReps[0] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!zipCode.trim()) return;
    
    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Simple mock logic - in reality this would be a proper territory lookup
      let rep;
      const zip = parseInt(zipCode);
      
      if (zip >= 10000 && zip <= 19999) {
        rep = territoryReps.find(r => r.id === 'northeast');
      } else if (zip >= 30000 && zip <= 39999) {
        rep = territoryReps.find(r => r.id === 'southeast');
      } else if (zip >= 60000 && zip <= 69999) {
        rep = territoryReps.find(r => r.id === 'midwest');
      } else if (zip >= 70000 && zip <= 79999) {
        rep = territoryReps.find(r => r.id === 'texas');
      } else if (zip >= 90000 && zip <= 99999) {
        rep = territoryReps.find(r => r.id === 'west');
      } else {
        // Default to first rep for demo
        rep = territoryReps[0];
      }
      
      setSelectedRep(rep || territoryReps[0]);
      setIsSearching(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Find Your Sales Rep
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get personalized product recommendations and technical support from your local SpecChem representative.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Search */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="max-w-md mx-auto">
              <label htmlFor="zip-search" className="block text-sm font-medium text-gray-700 mb-3">
                Enter your ZIP code or state
              </label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="zip-search"
                    type="text"
                    placeholder="12345 or NY"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="pl-10 focus-ring"
                    maxLength={10}
                  />
                </div>
                <Button 
                  onClick={handleSearch}
                  disabled={!zipCode.trim() || isSearching}
                  className="focus-ring"
                >
                  {isSearching ? 'Searching...' : 'Find Rep'}
                </Button>
              </div>
            </div>
          </div>

          {/* Results */}
          {selectedRep && (
            <Card className="shadow-lg border-0">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl">{selectedRep.name}</CardTitle>
                <CardDescription className="text-base">
                  <MapPin className="inline w-4 h-4 mr-1" />
                  {selectedRep.territory}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Contact Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Phone</div>
                      <a 
                        href={`tel:${selectedRep.phone}`}
                        className="text-primary hover:text-primary/80 transition-smooth focus-ring"
                      >
                        {selectedRep.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Email</div>
                      <a 
                        href={`mailto:${selectedRep.email}`}
                        className="text-primary hover:text-primary/80 transition-smooth focus-ring text-sm"
                      >
                        {selectedRep.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRep.specialties.map((specialty) => (
                      <Badge key={specialty} variant="outline" className="bg-primary/5 border-primary/20">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Response Time */}
                <div className="flex items-center gap-2 text-sm text-gray-600 bg-green-50 p-3 rounded-lg">
                  <Clock className="w-4 h-4 text-green-600" />
                  <span><strong className="text-green-800">Fast response guaranteed:</strong> Typically responds within 2 business hours</span>
                </div>

                {/* Action Buttons */}
                <div className="grid md:grid-cols-2 gap-4 pt-4">
                  <Button 
                    size="lg" 
                    className="focus-ring"
                    onClick={() => window.open(`tel:${selectedRep.phone}`, '_self')}
                  >
                    <Phone className="mr-2 w-4 h-4" />
                    Call Now
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="focus-ring"
                    onClick={() => window.open(`mailto:${selectedRep.email}`, '_self')}
                  >
                    <Mail className="mr-2 w-4 h-4" />
                    Send Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Help Text */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              Can&apos;t find your area or need immediate assistance? 
              <Button variant="link" className="p-0 h-auto ml-1 text-sm focus-ring">
                Contact our main office at 1-800-SPECCHEM
              </Button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
