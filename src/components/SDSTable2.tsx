"use client";

import React, { useState, useMemo } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Button2 } from '@/components/ui/Button2';
import { Input2 } from '@/components/ui/Input2';
import { Container2, HStack2, Stack2 } from '@/components/ui/Layout2';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Search, Download, ChevronDown, FileText, ArrowUpDown, Calendar, MapPin } from 'lucide-react';

// TODO(design-overhaul): Replace original SDSFastFind with SDSTable2 after testing

const sdsTableVariants = cva(
  'w-full transition-smooth-2',
  {
    variants: {
      variant: {
        default: 'bg-background',
        muted: 'bg-muted/30',
        card: 'bg-card shadow-sm rounded-lg overflow-hidden border',
      },
      size: {
        sm: 'text-sm',
        md: '',
        lg: 'text-lg',
      }
    },
    defaultVariants: {
      variant: 'card',
      size: 'md',
    }
  }
);

const sdsControlsVariants = cva(
  'grid gap-4 p-6 bg-card rounded-lg shadow-sm border transition-smooth-2',
  {
    variants: {
      layout: {
        horizontal: 'grid-cols-1 md:grid-cols-3',
        vertical: 'grid-cols-1',
        compact: 'grid-cols-2 md:grid-cols-4 gap-2 p-4',
      }
    },
    defaultVariants: {
      layout: 'horizontal',
    }
  }
);

const documentBadgeVariants = cva(
  'font-medium transition-smooth-2',
  {
    variants: {
      type: {
        SDS: 'bg-destructive/10 text-destructive border-destructive/20',
        TDS: 'bg-primary/10 text-primary border-primary/20',
        PDS: 'bg-spec-orange/10 text-spec-orange border-spec-orange/20',
      },
      size: {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-sm px-2 py-1',
        lg: 'text-base px-3 py-1.5',
      }
    },
    defaultVariants: {
      type: 'SDS',
      size: 'md',
    }
  }
);

interface SDSDocument {
  id: string;
  productName: string;
  type: 'SDS' | 'TDS' | 'PDS';
  region: string;
  version: string;
  date: string;
  isLatest: boolean;
  downloadUrl: string;
  fileSize?: string;
  language?: string;
}

interface SDSTable2Props extends VariantProps<typeof sdsTableVariants> {
  className?: string;
  children?: React.ReactNode;
  
  // Data
  documents?: SDSDocument[];
  
  // Controls
  showSearch?: boolean;
  showFilters?: boolean;
  searchPlaceholder?: string;
  availableRegions?: string[];
  availableTypes?: string[];
  
  // Layout
  controlsLayout?: VariantProps<typeof sdsControlsVariants>['layout'];
  showHeader?: boolean;
  headerTitle?: string;
  headerDescription?: string;
  
  // Table Features
  sortable?: boolean;
  defaultSort?: {
    field: keyof SDSDocument;
    direction: 'asc' | 'desc';
  };
  
  // Actions
  onDownload?: (document: SDSDocument) => void;
  onSearch?: (term: string) => void;
  
  // Styling
  badgeSize?: VariantProps<typeof documentBadgeVariants>['size'];
}

const defaultDocuments: SDSDocument[] = [
  {
    id: "cure-seal-concentrate",
    productName: "Cure & Seal Concentrate",
    type: "SDS",
    region: "US",
    version: "3.2",
    date: "2024-08-15",
    isLatest: true,
    downloadUrl: "#",
    fileSize: "245 KB"
  },
  {
    id: "cure-seal-concentrate-ca",
    productName: "Cure & Seal Concentrate",
    type: "SDS", 
    region: "CA",
    version: "3.1",
    date: "2024-07-20",
    isLatest: true,
    downloadUrl: "#",
    fileSize: "238 KB"
  },
  {
    id: "spec-repair-rs",
    productName: "SpecRepair RS",
    type: "TDS",
    region: "US",
    version: "2.4",
    date: "2024-08-01",
    isLatest: true,
    downloadUrl: "#",
    fileSize: "412 KB"
  },
  {
    id: "spec-epoxy-300",
    productName: "SpecEpoxy 300",
    type: "SDS",
    region: "US", 
    version: "4.1",
    date: "2024-07-30",
    isLatest: true,
    downloadUrl: "#",
    fileSize: "287 KB"
  },
  {
    id: "spec-seal-penetrating",
    productName: "SpecSeal Penetrating",
    type: "TDS",
    region: "US",
    version: "1.8",
    date: "2024-06-15",
    isLatest: false,
    downloadUrl: "#",
    fileSize: "198 KB"
  },
];

export default function SDSTable2({
  className,
  children,
  variant = 'card',
  size = 'md',
  
  // Data
  documents = defaultDocuments,
  
  // Controls
  showSearch = true,
  showFilters = true,
  searchPlaceholder = 'Search product name...',
  availableRegions = ['All Regions', 'US', 'CA', 'EU'],
  availableTypes = ['All Types', 'SDS', 'TDS', 'PDS'],
  
  // Layout
  controlsLayout = 'horizontal',
  showHeader = true,
  headerTitle = 'SDS/TDS Fast-Find',
  headerDescription = 'Quick access to safety data sheets and technical documentation. Search by product name and get the latest versions instantly.',
  
  // Table Features
  sortable = true,
  defaultSort = { field: 'date', direction: 'desc' },
  
  // Actions
  onDownload,
  onSearch,
  
  // Styling
  badgeSize = 'md',
  ...props
}: SDSTable2Props) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedType, setSelectedType] = useState('All Types');
  const [sortField, setSortField] = useState<keyof SDSDocument>(defaultSort.field);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(defaultSort.direction);

  // Handle search
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearch?.(value);
  };

  // Handle sort
  const handleSort = (field: keyof SDSDocument) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Filter and sort documents
  const filteredAndSortedDocuments = useMemo(() => {
    let filtered = documents.filter(doc => {
      const matchesSearch = doc.productName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRegion = selectedRegion === 'All Regions' || doc.region === selectedRegion;
      const matchesType = selectedType === 'All Types' || doc.type === selectedType;
      return matchesSearch && matchesRegion && matchesType;
    });

    if (sortable) {
      filtered.sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];
        
        if (sortField === 'date') {
          const aDate = new Date(aVal as string);
          const bDate = new Date(bVal as string);
          return sortDirection === 'asc' ? aDate.getTime() - bDate.getTime() : bDate.getTime() - aDate.getTime();
        }
        
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        
        return 0;
      });
    }

    return filtered;
  }, [documents, searchTerm, selectedRegion, selectedType, sortField, sortDirection, sortable]);

  const handleDownloadClick = (document: SDSDocument) => {
    if (onDownload) {
      onDownload(document);
    } else {
      // Default download behavior
      window.open(document.downloadUrl, '_blank');
    }
  };

  const SortButton = ({ field, children }: { field: keyof SDSDocument, children: React.ReactNode }) => (
    <button
      onClick={() => sortable && handleSort(field)}
      className={cn(
        'flex items-center gap-2 hover:text-foreground transition-smooth-2',
        sortable && 'cursor-pointer',
        !sortable && 'cursor-default'
      )}
    >
      {children}
      {sortable && (
        <ArrowUpDown className={cn(
          'w-3 h-3 transition-smooth-2',
          sortField === field ? 'text-primary' : 'text-muted-foreground'
        )} />
      )}
    </button>
  );

  return (
    <div className={cn(sdsTableVariants({ variant, size }), className)} {...props}>
      {/* Header */}
      {showHeader && (
        <Stack2 spacing="lg" className="mb-8">
          <div className="text-center">
            <h2 className="text-subheadline-1 mb-4">{headerTitle}</h2>
            <p className="text-body-1 text-muted-foreground max-w-2xl mx-auto">
              {headerDescription}
            </p>
          </div>
        </Stack2>
      )}

      {/* Search Controls */}
      {(showSearch || showFilters) && (
        <div className={cn(sdsControlsVariants({ layout: controlsLayout }), 'mb-8')}>
          {/* Search Input */}
          {showSearch && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input2
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          )}

          {/* Region Dropdown */}
          {showFilters && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button2 variant="outline" className="w-full justify-between">
                  <HStack2 spacing="xs" align="center">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    {selectedRegion}
                  </HStack2>
                  <ChevronDown className="w-4 h-4" />
                </Button2>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full">
                {availableRegions.map((region) => (
                  <DropdownMenuItem
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={cn(selectedRegion === region && 'bg-accent')}
                  >
                    {region}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Type Dropdown */}
          {showFilters && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button2 variant="outline" className="w-full justify-between">
                  <HStack2 spacing="xs" align="center">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    {selectedType}
                  </HStack2>
                  <ChevronDown className="w-4 h-4" />
                </Button2>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full">
                {availableTypes.map((type) => (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={cn(selectedType === type && 'bg-accent')}
                  >
                    {type}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      )}

      {/* Results Table */}
      <div className="bg-card rounded-lg shadow-sm border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>
                <SortButton field="productName">Product Name</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="type">Type</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="region">Region</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="version">Version</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="date">Date</SortButton>
              </TableHead>
              <TableHead className="w-24">Download</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedDocuments.length > 0 ? (
              filteredAndSortedDocuments.map((doc) => (
                <TableRow key={doc.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">
                    <HStack2 spacing="sm" align="center">
                      <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span>{doc.productName}</span>
                    </HStack2>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={cn(documentBadgeVariants({ type: doc.type, size: badgeSize }))}
                    >
                      {doc.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded">
                      {doc.region}
                    </span>
                  </TableCell>
                  <TableCell>
                    <HStack2 spacing="sm" align="center">
                      <span>v{doc.version}</span>
                      {doc.isLatest && (
                        <Badge className="bg-success/10 text-success text-xs border-success/20">
                          Latest
                        </Badge>
                      )}
                    </HStack2>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    <HStack2 spacing="xs" align="center">
                      <Calendar className="w-3 h-3" />
                      {new Date(doc.date).toLocaleDateString()}
                    </HStack2>
                  </TableCell>
                  <TableCell>
                    <Button2
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDownloadClick(doc)}
                      className="w-8 h-8 p-0"
                      title={`Download ${doc.type} for ${doc.productName}`}
                    >
                      <Download className="w-4 h-4" />
                    </Button2>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  <Stack2 spacing="sm" align="center">
                    <FileText className="w-8 h-8 text-muted-foreground/50" />
                    <div>
                      <p className="font-medium">No documents found</p>
                      <p className="text-sm">Try adjusting your search criteria</p>
                    </div>
                  </Stack2>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Help Text */}
      <div className="text-center mt-6">
        <p className="text-sm text-muted-foreground">
          Need help finding a specific document?{' '}
          <Button2 variant="link" className="p-0 h-auto text-sm">
            Contact our technical team
          </Button2>
        </p>
      </div>

      {/* Custom children content */}
      {children}
    </div>
  );
}

export { 
  sdsTableVariants, 
  sdsControlsVariants, 
  documentBadgeVariants,
  type SDSTable2Props,
  type SDSDocument
};
