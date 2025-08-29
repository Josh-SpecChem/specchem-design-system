"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar,
  MapPin,
  Clock,
  Users,
  Video,
  BookOpen,
  Award,
  Star,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid,
  List,
  ExternalLink,
  Download,
  Share,
  Bookmark,
  Play,
  Globe,
  Building,
  Zap,
  CheckCircle
} from 'lucide-react';

interface TrainingEvent {
  id: string;
  title: string;
  type: 'workshop' | 'webinar' | 'certification' | 'field-training';
  format: 'in-person' | 'virtual' | 'hybrid';
  date: string;
  time: string;
  duration: string;
  location: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: string;
  description: string;
  highlights: string[];
  ceuCredits: number;
  price: string;
  capacity: number;
  registered: number;
  rating: number;
  reviews: number;
  featured: boolean;
  popular: boolean;
  tags: string[];
}

const upcomingEvents: TrainingEvent[] = [
  {
    id: "1",
    title: "Advanced Structural Sealant Applications",
    type: "workshop",
    format: "in-person",
    date: "September 12, 2025",
    time: "9:00 AM - 4:00 PM EST",
    duration: "7 hours",
    location: "Atlanta, GA",
    instructor: "Dr. Michael Chen, PE",
    level: "Advanced",
    category: "Structural Systems",
    description: "Comprehensive hands-on workshop covering advanced structural sealant selection, installation techniques, and performance optimization for high-rise construction.",
    highlights: [
      "Hands-on installation practice",
      "Advanced material testing",
      "Real-world case studies",
      "Q&A with industry experts"
    ],
    ceuCredits: 6.5,
    price: "$485",
    capacity: 24,
    registered: 19,
    rating: 4.9,
    reviews: 127,
    featured: true,
    popular: true,
    tags: ["Structural", "High-Rise", "Installation", "Testing"]
  },
  {
    id: "2",
    title: "Bridge Joint Systems Fundamentals",
    type: "certification",
    format: "hybrid",
    date: "September 15, 2025",
    time: "8:30 AM - 5:30 PM EST",
    duration: "9 hours",
    location: "Chicago, IL / Virtual",
    instructor: "James Patterson, PE",
    level: "Intermediate",
    category: "Infrastructure",
    description: "Complete certification course on bridge joint systems including design principles, installation procedures, and maintenance requirements.",
    highlights: [
      "Certification upon completion",
      "DOT approval recognition",
      "Live virtual participation option",
      "Materials testing lab tour"
    ],
    ceuCredits: 8.0,
    price: "$650",
    capacity: 30,
    registered: 14,
    rating: 4.8,
    reviews: 89,
    featured: true,
    popular: false,
    tags: ["Bridge", "DOT", "Certification", "Infrastructure"]
  },
  {
    id: "3",
    title: "Marine Coating Systems Webinar Series",
    type: "webinar",
    format: "virtual",
    date: "September 18, 2025",
    time: "2:00 PM - 3:30 PM EST",
    duration: "1.5 hours",
    location: "Virtual",
    instructor: "Sarah Rodriguez",
    level: "Beginner",
    category: "Marine Protection",
    description: "Introduction to marine coating systems, environmental considerations, and basic application techniques for port and waterfront structures.",
    highlights: [
      "Interactive demonstrations",
      "Live Q&A session",
      "Recording included",
      "Resource materials provided"
    ],
    ceuCredits: 1.5,
    price: "Free",
    capacity: 500,
    registered: 287,
    rating: 4.6,
    reviews: 203,
    featured: false,
    popular: true,
    tags: ["Marine", "Webinar", "Beginners", "Free"]
  },
  {
    id: "4",
    title: "Field Training: Airport Runway Systems",
    type: "field-training",
    format: "in-person",
    date: "September 22, 2025",
    time: "7:00 AM - 6:00 PM EST",
    duration: "11 hours",
    location: "Dallas/Fort Worth Airport, TX",
    instructor: "Lisa Thompson, PE",
    level: "Expert",
    category: "Aviation",
    description: "On-site training at active airport facility covering runway joint systems, lighting integration, and FAA compliance requirements.",
    highlights: [
      "Real airport environment",
      "FAA compliance focus",
      "Safety certification included",
      "Equipment operation training"
    ],
    ceuCredits: 10.0,
    price: "$875",
    capacity: 12,
    registered: 8,
    rating: 4.9,
    reviews: 45,
    featured: true,
    popular: false,
    tags: ["Aviation", "FAA", "Field", "Safety"]
  },
  {
    id: "5",
    title: "Protective Coatings for Industrial Facilities",
    type: "workshop",
    format: "in-person",
    date: "September 25, 2025",
    time: "9:00 AM - 4:30 PM EST",
    duration: "7.5 hours",
    location: "Houston, TX",
    instructor: "Mark Williams",
    level: "Intermediate",
    category: "Industrial Protection",
    description: "Specialized workshop on protective coating selection and application for chemical processing, refineries, and industrial manufacturing facilities.",
    highlights: [
      "Chemical resistance testing",
      "Safety protocols training",
      "Application technique demos",
      "Troubleshooting workshop"
    ],
    ceuCredits: 7.0,
    price: "$425",
    capacity: 20,
    registered: 12,
    rating: 4.7,
    reviews: 76,
    featured: false,
    popular: false,
    tags: ["Industrial", "Chemical", "Safety", "Coatings"]
  },
  {
    id: "6",
    title: "Digital Documentation & Reporting Tools",
    type: "webinar",
    format: "virtual",
    date: "September 28, 2025",
    time: "11:00 AM - 12:00 PM EST",
    duration: "1 hour",
    location: "Virtual",
    instructor: "Tech Support Team",
    level: "Beginner",
    category: "Digital Tools",
    description: "Learn to use SpecChem's digital documentation tools for project reporting, quality assurance, and client communication.",
    highlights: [
      "Software demonstration",
      "Best practices guide",
      "Templates provided",
      "Support resources"
    ],
    ceuCredits: 1.0,
    price: "Free",
    capacity: 1000,
    registered: 156,
    rating: 4.4,
    reviews: 92,
    featured: false,
    popular: false,
    tags: ["Digital", "Documentation", "Software", "Free"]
  }
];

const eventTypes = [
  { value: 'all', label: 'All Events', count: 6 },
  { value: 'workshop', label: 'Workshops', count: 2 },
  { value: 'webinar', label: 'Webinars', count: 2 },
  { value: 'certification', label: 'Certification', count: 1 },
  { value: 'field-training', label: 'Field Training', count: 1 }
];

const categories = ["All Categories", "Structural Systems", "Infrastructure", "Marine Protection", "Aviation", "Industrial Protection", "Digital Tools"];
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced", "Expert"];
const formats = ["All Formats", "In-Person", "Virtual", "Hybrid"];

export default function UpcomingEvents() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [selectedFormat, setSelectedFormat] = useState('All Formats');
  const [showFilters, setShowFilters] = useState(false);

  const filteredEvents = upcomingEvents.filter(event => {
    const typeMatch = selectedType === 'all' || event.type === selectedType;
    const categoryMatch = selectedCategory === 'All Categories' || event.category === selectedCategory;
    const levelMatch = selectedLevel === 'All Levels' || event.level === selectedLevel;
    const formatMatch = selectedFormat === 'All Formats' || 
      (selectedFormat === 'In-Person' && event.format === 'in-person') ||
      (selectedFormat === 'Virtual' && event.format === 'virtual') ||
      (selectedFormat === 'Hybrid' && event.format === 'hybrid');
    
    return typeMatch && categoryMatch && levelMatch && formatMatch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'workshop': return BookOpen;
      case 'webinar': return Video;
      case 'certification': return Award;
      case 'field-training': return Building;
      default: return Calendar;
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'virtual': return Globe;
      case 'hybrid': return Zap;
      default: return MapPin;
    }
  };

  const formatCapacity = (registered: number, capacity: number) => {
    const percentage = (registered / capacity) * 100;
    if (percentage >= 90) return { text: `${capacity - registered} spots left`, color: 'text-red-600' };
    if (percentage >= 75) return { text: `${capacity - registered} spots left`, color: 'text-orange-600' };
    return { text: `${capacity - registered} spots available`, color: 'text-green-600' };
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Upcoming Training Events
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join industry-leading training programs designed by experts to advance your 
            technical expertise and professional credentials.
          </p>
        </div>

        {/* Event Type Tabs */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-lg shadow-sm p-2">
            <div className="flex flex-wrap gap-1">
              {eventTypes.map((type) => (
                <Button
                  key={type.value}
                  variant={selectedType === type.value ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSelectedType(type.value)}
                  className="flex items-center gap-2 focus-ring"
                >
                  <span>{type.label}</span>
                  <Badge variant="outline" className="text-xs">
                    {type.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Filters and View Controls */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 focus-ring"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </Button>

                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-1 text-sm border rounded focus-ring"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>

                <select 
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-3 py-1 text-sm border rounded focus-ring"
                >
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>

                <select 
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="px-3 py-1 text-sm border rounded focus-ring"
                >
                  {formats.map(format => (
                    <option key={format} value={format}>{format}</option>
                  ))}
                </select>
              </div>

              {/* View Controls */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {filteredEvents.length} events found
                </span>
                <div className="flex border rounded">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none focus-ring"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none focus-ring"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Events Display */}
        <div className="max-w-7xl mx-auto">
          {viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredEvents.map((event) => {
                const TypeIcon = getTypeIcon(event.type);
                const FormatIcon = getFormatIcon(event.format);
                const capacity = formatCapacity(event.registered, event.capacity);

                return (
                  <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-smooth">
                    {/* Event Header */}
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex gap-2">
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            <TypeIcon className="w-3 h-3 mr-1" />
                            {event.type.replace('-', ' ')}
                          </Badge>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">
                            <FormatIcon className="w-3 h-3 mr-1" />
                            {event.format}
                          </Badge>
                          {event.featured && (
                            <Badge className="bg-orange-100 text-orange-800 text-xs">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                      </div>

                      <CardTitle className="text-lg leading-tight line-clamp-2">
                        {event.title}
                      </CardTitle>
                      
                      <CardDescription className="line-clamp-2">
                        {event.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Event Details */}
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>{event.date}</span>
                          <Clock className="w-4 h-4 ml-2" />
                          <span>{event.time}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span className="truncate">{event.location}</span>
                        </div>

                        <div className="flex items-center gap-4 text-gray-600">
                          <div className="flex items-center gap-1">
                            <Award className="w-4 h-4" />
                            <span>{event.ceuCredits} CEUs</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span className={capacity.color}>{capacity.text}</span>
                          </div>
                        </div>
                      </div>

                      {/* Instructor & Level */}
                      <div className="flex items-center justify-between text-sm">
                        <div>
                          <span className="text-gray-600">Instructor:</span>
                          <span className="ml-1 font-medium text-gray-900">{event.instructor}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {event.level}
                        </Badge>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="font-medium">{event.rating}</span>
                        </div>
                        <span className="text-gray-500">({event.reviews} reviews)</span>
                      </div>

                      {/* Price & Actions */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="text-lg font-bold text-green-600">
                          {event.price}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="focus-ring">
                            Details
                          </Button>
                          <Button size="sm" className="focus-ring">
                            Register
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEvents.map((event) => {
                const TypeIcon = getTypeIcon(event.type);
                const FormatIcon = getFormatIcon(event.format);
                const capacity = formatCapacity(event.registered, event.capacity);

                return (
                  <Card key={event.id} className="hover:shadow-md transition-smooth">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        {/* Event Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                            <TypeIcon className="w-8 h-8 text-blue-600" />
                          </div>
                        </div>

                        {/* Event Content */}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-blue-100 text-blue-800 text-xs">
                                  {event.type.replace('-', ' ')}
                                </Badge>
                                <Badge className="bg-gray-100 text-gray-700 text-xs">
                                  <FormatIcon className="w-3 h-3 mr-1" />
                                  {event.format}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {event.level}
                                </Badge>
                                {event.featured && (
                                  <Badge className="bg-orange-100 text-orange-800 text-xs">
                                    Featured
                                  </Badge>
                                )}
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                {event.title}
                              </h3>
                              <p className="text-gray-600 line-clamp-2">{event.description}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600 mb-1">
                                {event.price}
                              </div>
                              <div className="text-sm text-gray-500">{event.ceuCredits} CEUs</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-6 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{event.date} • {event.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              <span className={capacity.color}>{capacity.text}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400" />
                              <span>{event.rating} ({event.reviews})</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-600">
                              <span>Instructor: </span>
                              <span className="font-medium text-gray-900">{event.instructor}</span>
                            </div>
                            <div className="flex gap-3">
                              <Button size="sm" variant="outline" className="focus-ring">
                                View Details
                              </Button>
                              <Button size="sm" className="focus-ring">
                                Register Now
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {/* No Results */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters to see more results</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSelectedType('all');
                  setSelectedCategory('All Categories');
                  setSelectedLevel('All Levels');
                  setSelectedFormat('All Formats');
                }}
                className="focus-ring"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Don&apos;t See What You&apos;re Looking For?
              </h3>
              <p className="text-xl mb-6 opacity-90">
                We offer custom training programs tailored to your team&apos;s specific needs and schedule.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  Request Custom Training
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  View Training Calendar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
