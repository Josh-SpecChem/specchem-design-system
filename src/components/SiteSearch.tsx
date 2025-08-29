"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Search,
  X,
  ArrowRight,
  FileText,
  Users,
  Package,
  Building,
  Calendar,
  BookOpen,
  MapPin,
  Clock
} from 'lucide-react';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: 'page' | 'product' | 'document' | 'person' | 'event' | 'resource';
  url: string;
  relevance: number;
  metadata?: {
    date?: string;
    author?: string;
    location?: string;
    type?: string;
    tags?: string[];
  };
}

interface SiteSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SiteSearch({ isOpen, onClose }: SiteSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Mock search data - in a real app, this would come from your API/CMS
  const searchData = useMemo((): SearchResult[] => [
    // Pages
    {
      id: 'home',
      title: 'SpecChem - Advanced Construction Materials',
      description: 'Leading provider of concrete repair, protective coatings, and specialty construction materials for infrastructure projects.',
      category: 'page',
      url: '/',
      relevance: 100,
      metadata: { type: 'Homepage' }
    },
    {
      id: 'about',
      title: 'About SpecChem - 45+ Years of Excellence',
      description: 'Learn about our company history, leadership team, global presence, and commitment to sustainability in construction materials.',
      category: 'page',
      url: '/about',
      relevance: 95,
      metadata: { type: 'Company Information' }
    },
    {
      id: 'products',
      title: 'Construction Materials & Solutions',
      description: 'Comprehensive product line including concrete repair, protective coatings, sealants, and specialty construction materials.',
      category: 'page',
      url: '/products',
      relevance: 90,
      metadata: { type: 'Product Catalog' }
    },
    {
      id: 'application-center',
      title: 'Application Center - Technical Support',
      description: 'Professional technical support, application guidance, and expert consultation for construction projects.',
      category: 'page',
      url: '/application-center',
      relevance: 85,
      metadata: { type: 'Technical Support' }
    },
    {
      id: 'specifier-portal',
      title: 'Specifier Portal - Professional Resources',
      description: 'Dedicated resources for architects, engineers, and specifiers including technical data and project specifications.',
      category: 'page',
      url: '/specifier-portal',
      relevance: 80,
      metadata: { type: 'Professional Portal' }
    },
    {
      id: 'careers',
      title: 'Careers at SpecChem',
      description: 'Join our team of construction material experts. Explore career opportunities, benefits, and company culture.',
      category: 'page',
      url: '/careers',
      relevance: 75,
      metadata: { type: 'Employment' }
    },
    {
      id: 'contact',
      title: 'Contact SpecChem',
      description: 'Get in touch with our technical experts, sales team, and customer support through multiple channels.',
      category: 'page',
      url: '/contact',
      relevance: 70,
      metadata: { type: 'Contact Information' }
    },

    // Products
    {
      id: 'concrete-repair',
      title: 'Concrete Repair Systems',
      description: 'Advanced repair mortars, structural adhesives, and restoration systems for concrete infrastructure.',
      category: 'product',
      url: '/products/concrete-repair',
      relevance: 95,
      metadata: { type: 'Product Category', tags: ['concrete', 'repair', 'structural'] }
    },
    {
      id: 'protective-coatings',
      title: 'Protective Coatings',
      description: 'High-performance coatings for corrosion protection, chemical resistance, and surface protection.',
      category: 'product',
      url: '/products/protective-coatings',
      relevance: 90,
      metadata: { type: 'Product Category', tags: ['coatings', 'protection', 'corrosion'] }
    },
    {
      id: 'sealants-adhesives',
      title: 'Sealants & Adhesives',
      description: 'Professional-grade sealants, adhesives, and bonding agents for construction applications.',
      category: 'product',
      url: '/products/sealants-adhesives',
      relevance: 85,
      metadata: { type: 'Product Category', tags: ['sealant', 'adhesive', 'bonding'] }
    },

    // Documents
    {
      id: 'sds-library',
      title: 'Safety Data Sheets Library',
      description: 'Comprehensive safety data sheets for all SpecChem products with latest regulatory compliance information.',
      category: 'document',
      url: '/resources/sds',
      relevance: 88,
      metadata: { type: 'Safety Documents', date: '2024-01-15' }
    },
    {
      id: 'technical-data',
      title: 'Technical Data Sheets',
      description: 'Detailed technical specifications, application instructions, and performance data for all products.',
      category: 'document',
      url: '/resources/tds',
      relevance: 85,
      metadata: { type: 'Technical Documents', date: '2024-01-10' }
    },
    {
      id: 'case-studies',
      title: 'Project Case Studies',
      description: 'Real-world applications and success stories showcasing SpecChem products in major infrastructure projects.',
      category: 'document',
      url: '/resources/case-studies',
      relevance: 80,
      metadata: { type: 'Case Studies', date: '2024-01-05' }
    },

    // People
    {
      id: 'find-rep',
      title: 'Find a Representative',
      description: 'Connect with local SpecChem representatives and technical experts in your region.',
      category: 'person',
      url: '/find-rep',
      relevance: 85,
      metadata: { type: 'Sales Support', location: 'Regional' }
    },
    {
      id: 'leadership-team',
      title: 'Leadership Team',
      description: 'Meet our executive leadership team and department heads driving innovation in construction materials.',
      category: 'person',
      url: '/about#leadership',
      relevance: 75,
      metadata: { type: 'Company Leadership' }
    },

    // Events
    {
      id: 'specmasters-training',
      title: 'SpecMasters Training Program',
      description: 'Professional certification and training programs for construction material application and installation.',
      category: 'event',
      url: '/training',
      relevance: 90,
      metadata: { type: 'Training Program', date: 'Ongoing' }
    },
    {
      id: 'webinars',
      title: 'Technical Webinars',
      description: 'Monthly webinar series covering best practices, new products, and technical applications.',
      category: 'event',
      url: '/training/webinars',
      relevance: 80,
      metadata: { type: 'Educational Event', date: 'Monthly' }
    },

    // Resources
    {
      id: 'specpros-blog',
      title: 'SpecPros Blog & Resources',
      description: 'Industry insights, technical articles, and expert commentary on construction material trends.',
      category: 'resource',
      url: '/resources',
      relevance: 85,
      metadata: { type: 'Educational Content', author: 'SpecChem Experts' }
    },
    {
      id: 'dot-approvals',
      title: 'DOT Approvals Hub',
      description: 'State Department of Transportation approvals and compliance information for highway projects.',
      category: 'resource',
      url: '/dot-approvals',
      relevance: 80,
      metadata: { type: 'Compliance Information', location: 'State-specific' }
    }
  ], []);

  const categories = [
    { id: 'all', label: 'All Results', icon: Search },
    { id: 'page', label: 'Pages', icon: FileText },
    { id: 'product', label: 'Products', icon: Package },
    { id: 'document', label: 'Documents', icon: BookOpen },
    { id: 'person', label: 'People', icon: Users },
    { id: 'event', label: 'Events', icon: Calendar },
    { id: 'resource', label: 'Resources', icon: Building }
  ];

  const popularSearches = [
    'concrete repair',
    'protective coatings',
    'safety data sheets',
    'technical support',
    'find a rep',
    'training programs',
    'DOT approvals',
    'case studies'
  ];

  const performSearch = useCallback((query: string) => {
    if (!query.trim()) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const filtered = searchData.filter(item => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }

        const searchTermLower = query.toLowerCase();
        const titleMatch = item.title.toLowerCase().includes(searchTermLower);
        const descMatch = item.description.toLowerCase().includes(searchTermLower);
        const tagMatch = item.metadata?.tags?.some(tag => 
          tag.toLowerCase().includes(searchTermLower)
        );

        return titleMatch || descMatch || tagMatch;
      });

      // Sort by relevance and match quality
      const sorted = filtered.sort((a, b) => {
        const aExactMatch = a.title.toLowerCase().includes(query.toLowerCase()) ? 1 : 0;
        const bExactMatch = b.title.toLowerCase().includes(query.toLowerCase()) ? 1 : 0;
        
        if (aExactMatch !== bExactMatch) {
          return bExactMatch - aExactMatch;
        }
        
        return b.relevance - a.relevance;
      });

      setResults(sorted);
      setIsLoading(false);
    }, 300);
  }, [selectedCategory, searchData]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      performSearch(searchTerm);
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, performSearch]);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const handleSearch = (query: string) => {
    setSearchTerm(query);
    if (query.trim() && !recentSearches.includes(query.trim())) {
      setRecentSearches(prev => [query.trim(), ...prev.slice(0, 4)]);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    window.location.href = result.url;
    onClose();
  };

  const getCategoryIcon = (category: string) => {
    const iconMap = {
      page: FileText,
      product: Package,
      document: BookOpen,
      person: Users,
      event: Calendar,
      resource: Building
    };
    return iconMap[category as keyof typeof iconMap] || FileText;
  };

  const getCategoryColor = (category: string) => {
    const colorMap = {
      page: 'bg-blue-100 text-blue-800',
      product: 'bg-green-100 text-green-800',
      document: 'bg-purple-100 text-purple-800',
      person: 'bg-orange-100 text-orange-800',
      event: 'bg-red-100 text-red-800',
      resource: 'bg-yellow-100 text-yellow-800'
    };
    return colorMap[category as keyof typeof colorMap] || 'bg-gray-100 text-gray-800';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex items-start justify-center pt-20">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden border border-gray-200 dark:border-gray-700">
        {/* Search Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search products, pages, documents, and more..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <Button variant="outline" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Content */}
        <div className="max-h-96 overflow-y-auto">
          {!searchTerm ? (
            // Empty State - Show Popular Searches
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Searches</h3>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(search)}
                      className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>

              {recentSearches.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Searches</h3>
                  <div className="space-y-2">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(search)}
                        className="flex items-center gap-3 w-full p-2 hover:bg-gray-50 rounded-lg text-left transition-colors"
                      >
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{search}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : isLoading ? (
            // Loading State
            <div className="p-6 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-500">Searching...</p>
            </div>
          ) : results.length > 0 ? (
            // Results
            <div className="p-6">
              <div className="mb-4 text-sm text-gray-500">
                Found {results.length} result{results.length !== 1 ? 's' : ''} for &quot;{searchTerm}&quot;
              </div>
              <div className="space-y-3">
                {results.map((result) => {
                  const Icon = getCategoryIcon(result.category);
                  return (
                    <button
                      key={result.id}
                      onClick={() => handleResultClick(result)}
                      className="w-full p-4 hover:bg-gray-50 rounded-lg border border-gray-100 hover:border-gray-200 text-left transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-4 h-4 text-blue-600" />
                          </div>
                        </div>
                        
                        <div className="flex-grow min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                              {result.title}
                            </h3>
                            <Badge className={`text-xs ${getCategoryColor(result.category)}`}>
                              {result.category}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                            {result.description}
                          </p>
                          
                          {result.metadata && (
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              {result.metadata.type && (
                                <span className="flex items-center gap-1">
                                  <FileText className="w-3 h-3" />
                                  {result.metadata.type}
                                </span>
                              )}
                              {result.metadata.date && (
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {result.metadata.date}
                                </span>
                              )}
                              {result.metadata.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {result.metadata.location}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-shrink-0 mt-1">
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            // No Results
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-500 mb-4">
                No results for &quot;{searchTerm}&quot;. Try different keywords or browse popular searches.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {popularSearches.slice(0, 4).map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search)}
                    className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-full text-sm transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-4">
              <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-xs">⌘K</kbd>
              <span>Quick search</span>
            </div>
            <div className="flex items-center gap-4">
              <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-xs">↵</kbd>
              <span>to select</span>
              <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-xs">ESC</kbd>
              <span>to close</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Search Trigger Button Component
export function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition-colors group"
    >
      <Search className="w-4 h-4 text-gray-400" />
      <span className="text-gray-500 text-sm">Search...</span>
      <div className="ml-auto flex items-center gap-1">
        <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs text-gray-500">
          ⌘K
        </kbd>
      </div>
    </button>
  );
}
