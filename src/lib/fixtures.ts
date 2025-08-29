// SpecChem Homepage Fixture Data

export const kpiData = [
  { icon: "🏭", value: "4", label: "U.S. Manufacturing Plants" },
  { icon: "✓", value: "500+", label: "DOT Approvals" },
  { icon: "📦", value: "98.5%", label: "On-Time Delivery" },
  { icon: "📅", value: "40+", label: "Years Experience" },
  { icon: "🗺️", value: "2,000+", label: "Distributor Partners" },
];

export const featuredProducts = [
  {
    id: "cure-seal",
    name: "Cure & Seal",
    category: "Curing Compounds",
    description: "Single-step curing and sealing for new concrete",
    benefits: "Reduces cracking, improves durability",
    image: "/api/placeholder/300/200",
    ctaText: "View Products",
    datasheetUrl: "#",
  },
  {
    id: "repair-mortars",
    name: "Repair Mortars", 
    category: "Structural Repair",
    description: "High-strength mortars for concrete restoration",
    benefits: "Fast-setting, structural grade",
    image: "/api/placeholder/300/200",
    ctaText: "View Products",
    datasheetUrl: "#",
  },
  {
    id: "epoxy-systems",
    name: "Epoxy Systems",
    category: "Protective Coatings",
    description: "Industrial-grade floor and wall coatings",
    benefits: "Chemical resistant, long-lasting",
    image: "/api/placeholder/300/200",
    ctaText: "View Products", 
    datasheetUrl: "#",
  },
  {
    id: "sealers",
    name: "Concrete Sealers",
    category: "Protection",
    description: "Penetrating and topical sealers",
    benefits: "Weather protection, stain resistance",
    image: "/api/placeholder/300/200",
    ctaText: "View Products",
    datasheetUrl: "#",
  },
];

export const caseStudies = [
  {
    id: "highway-repair",
    title: "I-95 Bridge Deck Repair",
    market: "DOT/Infrastructure",
    challenge: "24-hour traffic reopening requirement",
    solution: "SpecRepair RS rapid-set mortar system",
    results: "Traffic reopened in 18 hours, 50% time savings",
    metrics: { timeToTraffic: "18 hrs", strengthGain: "4,500 PSI", coverage: "2,400 sq ft" },
    pdfUrl: "#",
    image: "/api/placeholder/400/250",
  },
  {
    id: "warehouse-floor",
    title: "Distribution Center Floor",
    market: "Commercial/Industrial", 
    challenge: "High forklift traffic, chemical exposure",
    solution: "SpecEpoxy 300 broadcast system",
    results: "Zero maintenance issues after 3 years",
    metrics: { coverage: "75,000 sq ft", downtime: "48 hrs", durability: "10+ years" },
    pdfUrl: "#",
    image: "/api/placeholder/400/250",
  },
  {
    id: "parking-structure", 
    title: "Municipal Parking Garage",
    market: "Municipal/Parking",
    challenge: "Salt damage, structural spalling",
    solution: "SpecSeal penetrating sealer + SpecRepair",
    results: "Extended service life by 15+ years",
    metrics: { protection: "99% chloride reduction", coverage: "150,000 sq ft", warranty: "15 years" },
    pdfUrl: "#",
    image: "/api/placeholder/400/250",
  },
];

export const sdsData = [
  {
    id: "cure-seal-concentrate",
    productName: "Cure & Seal Concentrate",
    type: "SDS",
    region: "US",
    version: "3.2",
    date: "2024-08-15",
    isLatest: true,
    downloadUrl: "#",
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
  },
];

export const trainingEvents = [
  {
    id: "concrete-repair-fundamentals",
    title: "Concrete Repair Fundamentals",
    type: "Live Webinar",
    date: "2025-09-15",
    time: "2:00 PM EST",
    duration: "90 minutes",
    audience: "Contractors",
    description: "Essential techniques for structural concrete repair",
    registrationUrl: "#",
    credits: "1.5 AIA LUs",
  },
  {
    id: "specifier-workshop",
    title: "Specifier Workshop: DOT Standards",
    type: "In-Person",
    date: "2025-09-22", 
    time: "9:00 AM",
    duration: "4 hours",
    location: "Chicago, IL",
    audience: "Engineers/Specifiers",
    description: "Navigate DOT specifications and approval processes",
    registrationUrl: "#",
    credits: "4 PDHs",
  },
  {
    id: "epoxy-application-best-practices",
    title: "Epoxy Application Best Practices",
    type: "On-Demand",
    duration: "45 minutes",
    audience: "Contractors",
    description: "Installation techniques for optimal performance",
    accessUrl: "#",
    credits: "0.75 AIA LUs",
  },
  {
    id: "distributor-product-training",
    title: "Product Knowledge: Q4 Updates",
    type: "Live Webinar",
    date: "2025-10-05",
    time: "11:00 AM EST", 
    duration: "60 minutes",
    audience: "Distributors",
    description: "New products and market updates",
    registrationUrl: "#",
    credits: "N/A",
  },
];

export const resourceContent = [
  {
    id: "coverage-calculator",
    title: "Coverage Rate Calculator",
    type: "Tool",
    audience: ["Contractor", "Distributor"],
    description: "Calculate material quantities for your project",
    url: "#",
    category: "Calculators",
    featured: true,
  },
  {
    id: "specification-guide", 
    title: "3-Part CSI Specification Guide",
    type: "Guide",
    audience: ["Specifier"],
    description: "Ready-to-use specification language",
    url: "#", 
    category: "Specifications",
    featured: true,
  },
  {
    id: "troubleshooting-guide",
    title: "Field Troubleshooting Guide",
    type: "Reference",
    audience: ["Contractor"],
    description: "Common issues and solutions", 
    url: "#",
    category: "Technical",
    featured: false,
  },
  {
    id: "voc-compliance",
    title: "VOC Compliance by State",
    type: "Reference",
    audience: ["Distributor", "Contractor"],
    description: "State-by-state VOC requirements",
    url: "#",
    category: "Compliance",
    featured: true,
  },
  {
    id: "submittals-package",
    title: "Project Submittal Package",
    type: "Template", 
    audience: ["Specifier", "Contractor"],
    description: "Complete submittal documentation",
    url: "#",
    category: "Documentation",
    featured: false,
  },
];

export const territoryReps = [
  {
    id: "northeast",
    name: "Mike Johnson",
    territory: "Northeast (NY, NJ, CT, MA, VT, NH, ME)",
    phone: "(555) 123-4567",
    email: "mike.johnson@specchem.com",
    specialties: ["DOT Projects", "Bridge Repair"],
  },
  {
    id: "southeast",
    name: "Sarah Williams", 
    territory: "Southeast (FL, GA, AL, SC, NC, TN, KY)",
    phone: "(555) 234-5678",
    email: "sarah.williams@specchem.com",
    specialties: ["Industrial Flooring", "Marine Applications"],
  },
  {
    id: "midwest",
    name: "Tom Anderson",
    territory: "Midwest (IL, IN, OH, MI, WI, MN, IA, MO)",
    phone: "(555) 345-6789",
    email: "tom.anderson@specchem.com", 
    specialties: ["Parking Structures", "Winter Applications"],
  },
  {
    id: "texas",
    name: "Carlos Rodriguez",
    territory: "Texas & Oklahoma",
    phone: "(555) 456-7890",
    email: "carlos.rodriguez@specchem.com",
    specialties: ["High-Temperature Applications", "Oil & Gas"],
  },
  {
    id: "west",
    name: "Jennifer Chen",
    territory: "West Coast (CA, OR, WA, NV, AZ)",
    phone: "(555) 567-8901", 
    email: "jennifer.chen@specchem.com",
    specialties: ["Seismic Applications", "Green Building"],
  },
];

// Application Center Content
export const applicationGuides = [
  {
    id: "concrete-repair-steps",
    title: "Concrete Repair: Step-by-Step",
    steps: [
      "Surface preparation and cleaning",
      "Prime substrate if required", 
      "Mix repair mortar per specifications",
      "Apply in lifts not exceeding 2 inches",
      "Tool surface to match existing texture",
      "Cure per manufacturer recommendations"
    ],
    coverageRate: "50 sq ft per 50 lb bag at 1/4\" thickness",
    trafficReady: "Foot traffic: 4-6 hours, Vehicle traffic: 24 hours",
    commonIssues: [
      "Insufficient surface prep leads to bond failure",
      "Rapid drying causes shrinkage cracks",
      "Cold weather extends cure times"
    ],
  }
];

// Navigation Structure - Updated with correct routes
export const mainNavigation = [
  {
    label: "Products",
    href: "/products",
    megaMenu: {
      categories: [
        {
          title: "By Application",
          links: [
            { label: "Cure & Seal", href: "/products" }, // Main products page for now
            { label: "Repair Mortars", href: "/products" },
            { label: "Protective Coatings", href: "/products" },
            { label: "Concrete Sealers", href: "/products" },
          ]
        },
        {
          title: "By Market", 
          links: [
            { label: "DOT/Infrastructure", href: "/dot-approvals" }, // Use existing DOT page
            { label: "Commercial/Industrial", href: "/products" },
            { label: "Parking Structures", href: "/products" },
            { label: "Marine/Waterfront", href: "/products" },
          ]
        }
      ]
    }
  },
  {
    label: "Applications",
    href: "/applications",
    megaMenu: {
      categories: [
        {
          title: "Application Guides",
          links: [
            { label: "Surface Preparation", href: "/applications" }, // Main applications page for now
            { label: "Repair Procedures", href: "/applications" },
            { label: "Coating Installation", href: "/applications" },
            { label: "Sealer Application", href: "/applications" },
          ]
        }
      ]
    }
  },
  {
    label: "Specifier",
    href: "/specifier-portal",
    megaMenu: {
      categories: [
        {
          title: "Design Resources",
          links: [
            { label: "3-Part CSI Specs", href: "/specifier-portal" }, // Use existing specifier portal
            { label: "CAD Details", href: "/specifier-portal" },
            { label: "BIM Objects", href: "/specifier-portal" },
          ]
        },
        {
          title: "Compliance",
          links: [
            { label: "DOT Approvals", href: "/dot-approvals" }, // Use existing DOT page
            { label: "VOC Compliance", href: "/specifier-portal" },
            { label: "Test Reports", href: "/specifier-portal" },
          ]
        }
      ]
    }
  },
  {
    label: "Resources", 
    href: "/resources"
  },
  {
    label: "Training",
    href: "/training"
  },
  {
    label: "Find a Rep",
    href: "/find-rep"
  },
  {
    label: "Contact",
    href: "/contact"
  },
];
