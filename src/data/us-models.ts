export interface USLayoutOption {
  id: string;
  name: string;
  image: string;
  description: string;
  workstations: string;
  restroom: boolean;
  privateArea: boolean;
  entryDoors: string;
  windows: string;
  ledFixtures: number;
  acSystems: number;
  levelingStands?: number;
  axles?: number;
  loadCapacity?: string;
  trailerWeight?: string;
  capacity: string;
  pdfUrl?: string;
}

export interface USModelDetail {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  categorySlug: string;
  dimensionsImperial: string;
  usableAreaSqFt: number | null;
  usableAreaLabel: string;
  exteriorFootprintSqFt: number | null;
  weightLbs: number | null;
  payloadLbs: number | null;
  weightLabel: string;
  payloadLabel: string;
  workstations: string;
  recommendedOccupancy: string;
  capacity: string;
  occupancyNote: string;
  climate: string;
  windowsSpec: string;
  entryDoorSpec: string;
  electricalSpec: string;
  levelingStandsSpec: string;
  tagline: string;
  overview: string;
  images: string[];
  realPhotos: string[];
  renders3D: string[];
  floorPlans: USLayoutOption[];
  blueprintUrl: string;
  features: string[];
  standardEquipment: string[];
  optionalEquipment: string[];
  techSpecs: { label: string; value: string }[];
  pdfSheets: { label: string; url: string }[];
  warranty: string;
  isDevelopment?: boolean;
  statusBanner?: string;
}

export const US_MODELS: USModelDetail[] = [
  {
    slug: "8x20-mobile-office",
    title: "8×20 ft Mobile Office",
    shortTitle: "8×20 ft Mobile Office",
    category: "Mobile Offices",
    categorySlug: "offices",
    dimensionsImperial: "20'-0\" L × 8'-0\" W × 11'-1\" H",
    usableAreaSqFt: 146,
    usableAreaLabel: "146 sq. ft. interior net (160 sq. ft. exterior footprint)",
    exteriorFootprintSqFt: 160,
    weightLbs: 2200,
    payloadLbs: 3500,
    weightLabel: "2,200 lb",
    payloadLabel: "3,500 lb",
    workstations: "4 Built-in Workstations (15 mm / 0.59\" Black Melamine-Faced MDF)",
    recommendedOccupancy: "Recommended Occupancy: 4 to 6 people (layout dependent)",
    capacity: "4–6 People · 4 Workstations",
    occupancyNote:
      "Recommended occupancy is 6 people in Open Plan / Open Plan w/ Restroom layouts and 4 people in Private Office / Private Office w/ Restroom layouts.",
    climate:
      "Air Conditioning System (1 unit in Open layouts; 2 units in Private layouts — Heating available upon request)",
    windowsSpec: "2 Aluminum Awning Windows",
    entryDoorSpec: "1 Aluminum Entry Door",
    electricalSpec: "120V AC / 60 Hz Receptacles Included · 5 LED Fixtures",
    levelingStandsSpec: "4 Steel Leveling Stands · 1 Single Axle",
    tagline:
      "Commercial mobile office built with 3\" pre-painted steel wall panels, aluminum entry door, 2 aluminum awning windows, and 4 configurable layouts.",
    overview:
      "Built for construction management, civil engineering supervision, and field operations across Texas, the 8×20 ft Mobile Office provides a ready-to-use workspace with 146 sq. ft. of net usable interior floor area (20'-0\" L × 8'-0\" W × 11'-1\" H exterior). Available in Open Plan, Private Office, Open Plan w/ Restroom, and Private Office w/ Restroom configurations, each unit features steel structural framing, 3\" pre-painted steel wall panels, SPC rigid core flooring, 4 built-in workstations, 4 steel leveling stands, and an Air Conditioning System (heating available upon request).",
    images: [
      "/images/models/cm6m.webp?v=2027",
      "/images/models/cm6m/office-8x20-real.webp",
      "/images/proyectos/MICHELIN.webp",
      "/images/models/cm6m/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cm6m/perspectiva_clima_2027.webp?v=2027",
      "/images/models/cm6m/planta_3d_privado_bano_2027.webp?v=2027",
      "/images/models/cm6m/planta_3d_operativa_bano_2027.webp?v=2027",
      "/images/models/cm6m/planta_3d_privado_2027.webp?v=2027",
      "/images/models/cm6m/planta_3d_operativa_2027.webp?v=2027",
    ],
    realPhotos: [
      "/images/models/cm6m/office-8x20-real.webp",
      "/images/proyectos/MICHELIN.webp",
    ],
    renders3D: [
      "/images/models/cm6m.webp?v=2027",
      "/images/models/cm6m/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cm6m/perspectiva_clima_2027.webp?v=2027",
    ],
    floorPlans: [
      {
        id: "open",
        name: "Open Plan",
        image: "/images/models/cm6m/planta_3d_operativa_2027.webp?v=2027",
        description:
          "Open workspace with 4 built-in workstations, 1 A/C system, 2 aluminum awning windows, 5 LED fixtures, and 6-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: false,
        privateArea: false,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 5,
        acSystems: 1,
        levelingStands: 4,
        axles: 1,
        loadCapacity: "3,500 lb",
        trailerWeight: "2,200 lb",
        capacity: "6 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Open.pdf",
      },
      {
        id: "private",
        name: "Private Office",
        image: "/images/models/cm6m/planta_3d_privado_2027.webp?v=2027",
        description:
          "Divided workspace featuring an 8' private office area, 4 built-in workstations, 2 A/C systems, 2 aluminum awning windows, and 4-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: false,
        privateArea: true,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 5,
        acSystems: 2,
        levelingStands: 4,
        axles: 1,
        loadCapacity: "3,500 lb",
        trailerWeight: "2,200 lb",
        capacity: "4 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private.pdf",
      },
      {
        id: "open-restroom",
        name: "Open Plan w/ Restroom",
        image: "/images/models/cm6m/planta_3d_operativa_bano_2027.webp?v=2027",
        description:
          "Open workstation floor plan with integrated restroom, 4 built-in workstations, 1 A/C system, 2 aluminum awning windows, and 6-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: true,
        privateArea: false,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 5,
        acSystems: 1,
        levelingStands: 4,
        axles: 1,
        loadCapacity: "3,500 lb",
        trailerWeight: "2,200 lb",
        capacity: "6 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Restroom.pdf",
      },
      {
        id: "private-restroom",
        name: "Private Office w/ Restroom",
        image: "/images/models/cm6m/planta_3d_privado_bano_2027.webp?v=2027",
        description:
          "Executive layout combining an 8' private office area and a 5' restroom with 4 workstations, 2 A/C systems, 2 aluminum awning windows, and 4-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: true,
        privateArea: true,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 5,
        acSystems: 2,
        levelingStands: 4,
        axles: 1,
        loadCapacity: "3,500 lb",
        trailerWeight: "2,200 lb",
        capacity: "4 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private-Restroom.pdf",
      },
    ],
    blueprintUrl: "/images/models/cm6m/planta_3d_operativa_2027.webp?v=2027",
    features: [
      "General exterior dimensions: 20'-0\" L × 8'-0\" W × 11'-1\" H (146 sq. ft. usable interior area)",
      "4 built-in workstations in 15 mm (0.59\") black melamine-faced MDF",
      "3\" Pre-Painted Steel Wall Panels (Gloss White interior) & SPC Rigid Core Flooring",
      "Air Conditioning System (1 unit in Open layouts; 2 units in Private layouts; Heating available upon request)",
      "2 Aluminum Awning Windows & 1 Aluminum Entry Door",
      "5 LED Fixtures & 120V AC / 60 Hz Receptacles included",
      "Steel Structural Framing, Single Axle, Manual Tongue Jack & 4 Steel Leveling Stands",
      "Steel Access Stairs with Slip-Resistant Tread Plate & Trailer Marker Lights",
    ],
    standardEquipment: [
      "4 Workstations — 15 mm (0.59\") Black Melamine-Faced MDF",
      "Air Conditioning System (1 unit in Open / Restroom; 2 units in Private / Private w/ Restroom)",
      "2 Aluminum Awning Windows",
      "3\" Pre-Painted Steel Wall Panels (Gloss White interior finish)",
      "1 Aluminum Entry Door",
      "Steel Structural Framing",
      "SPC Rigid Core Flooring",
      "5 LED Fixtures & 120V AC / 60 Hz Receptacles",
      "Steel Access Stairs with Slip-Resistant Tread Plate",
      "Manual Tongue Jack, Single Axle, Trailer Marker Lights & 4 Steel Leveling Stands",
    ],
    optionalEquipment: [
      "Upholstered Fabric Chairs",
      "Door Closers",
      "Voice & Data Outlets",
      "Heating available upon request",
    ],
    techSpecs: [
      { label: "General Dimensions (Exterior L×W×H)", value: "20'-0\" L × 8'-0\" W × 11'-1\" H" },
      { label: "Usable Floor Area (Interior Net)", value: "146 sq. ft. (approx. 19'-6\" × 7'-6\" net interior)" },
      { label: "Exterior Footprint", value: "160 sq. ft. (20'-0\" × 8'-0\")" },
      { label: "Workstations", value: "4 — 15 mm (0.59\") Black Melamine-Faced MDF" },
      { label: "Entry Doors", value: "1 Aluminum Entry Door" },
      { label: "Windows", value: "2 Aluminum Awning Windows" },
      { label: "LED Fixtures", value: "5 LED Fixtures" },
      { label: "Electrical", value: "120V AC / 60 Hz Receptacles Included" },
      { label: "Air Conditioning System", value: "1 unit (Open / Open w/ Restroom) · 2 units (Private / Private w/ Restroom) · Heating available upon request" },
      { label: "Axles", value: "1 (Single Axle)" },
      { label: "Steel Leveling Stands", value: "4" },
      { label: "Recommended Occupancy", value: "6 people (Open / Open w/ Restroom) · 4 people (Private / Private w/ Restroom)" },
      { label: "Load Capacity", value: "3,500 lb" },
      { label: "Trailer Weight", value: "2,200 lb" },
      { label: "Interior Walls & Flooring", value: "Gloss White 3\" Pre-Painted Steel Wall Panels · SPC Rigid Core Flooring" },
      { label: "Warranty", value: "3-Year Warranty (chassis, floor frame & trailer tongue welds) · 1-Year Warranty (suspension components; electrical & plumbing installation)" },
    ],
    pdfSheets: [
      { label: "8×20 ft Mobile Office — Open Plan (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Open.pdf" },
      { label: "8×20 ft Mobile Office — Private Office (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private.pdf" },
      { label: "8×20 ft Mobile Office — Open Plan w/ Restroom (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Restroom.pdf" },
      { label: "8×20 ft Mobile Office — Private Office w/ Restroom (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private-Restroom.pdf" },
    ],
    warranty:
      "3-Year Warranty on welds (chassis, floor frame, and trailer tongue); 1-Year Warranty on suspension components and electrical/plumbing installation.",
  },
  {
    slug: "8x28-mobile-office",
    title: "8×28 ft Mobile Office",
    shortTitle: "8×28 ft Mobile Office",
    category: "Mobile Offices",
    categorySlug: "offices",
    dimensionsImperial: "28'-0\" L × 8'-0\" W × 11'-3\" H",
    usableAreaSqFt: 206,
    usableAreaLabel: "206 sq. ft. interior net (224 sq. ft. exterior footprint)",
    exteriorFootprintSqFt: 224,
    weightLbs: 4000,
    payloadLbs: 6000,
    weightLabel: "4,000 lb",
    payloadLabel: "6,000 lb (6,500 lb Open w/ Restroom)",
    workstations: "4 Built-in Workstations (15 mm / 0.59\" Black Melamine-Faced MDF)",
    recommendedOccupancy: "Recommended Occupancy: 6 to 8 people (layout dependent)",
    capacity: "6–8 People · 4 Workstations",
    occupancyNote:
      "Recommended occupancy is 8 people in Open Plan / Open Plan w/ Restroom layouts and 6 people in Private Office / Private Office w/ Restroom layouts.",
    climate:
      "Air Conditioning System (1 unit in Open layouts; 2 units in Private layouts — Heating available upon request)",
    windowsSpec: "2 Aluminum Awning Windows",
    entryDoorSpec: "1 Aluminum Entry Door",
    electricalSpec: "120V AC / 60 Hz Receptacles Included · 6 LED Fixtures",
    levelingStandsSpec: "6 Steel Leveling Stands · 1 Single Axle",
    tagline:
      "Expanded single-axle 28-foot mobile office with 206 sq. ft. net interior space, 6 steel leveling stands, and 4 configurable layouts.",
    overview:
      "Designed for project managers, site engineers, and field coordination teams needing expanded room, the 8×28 ft Mobile Office delivers 206 sq. ft. of net usable interior floor area (28'-0\" L × 8'-0\" W × 11'-3\" H exterior). Available in Open Plan, Private Office, Open Plan w/ Restroom, and Private Office w/ Restroom layouts, it comes equipped with 4 built-in workstations, 2 aluminum awning windows, 1 aluminum entry door, 6 LED fixtures, 6 steel leveling stands, and an Air Conditioning System (heating available upon request).",
    images: [
      "/images/models/cm8m.webp?v=2027",
      "/images/models/cm8m/interior_01.png",
      "/images/models/cm8m/interior_02.png",
      "/images/models/cm8m/interior_03.png",
      "/images/proyectos/AIFA.webp",
      "/images/models/cm8m/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cm8m/perspectiva_clima_2027.webp?v=2027",
      "/images/models/cm8m/planta_3d_privado_bano_2027.webp?v=2027",
      "/images/models/cm8m/planta_3d_operativa_bano_2027.webp?v=2027",
      "/images/models/cm8m/planta_3d_privado_2027.webp?v=2027",
      "/images/models/cm8m/planta_3d_operativa_2027.webp?v=2027",
    ],
    realPhotos: [
      "/images/models/cm8m/interior_01.png",
      "/images/models/cm8m/interior_02.png",
      "/images/models/cm8m/interior_03.png",
      "/images/proyectos/AIFA.webp",
    ],
    renders3D: [
      "/images/models/cm8m.webp?v=2027",
      "/images/models/cm8m/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cm8m/perspectiva_clima_2027.webp?v=2027",
    ],
    floorPlans: [
      {
        id: "open",
        name: "Open Plan",
        image: "/images/models/cm8m/planta_3d_operativa_2027.webp?v=2027",
        description:
          "Continuous 28 ft open floor plan with 4 built-in workstations, 1 A/C system, 2 aluminum awning windows, 6 LED fixtures, and 8-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: false,
        privateArea: false,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 6,
        acSystems: 1,
        levelingStands: 6,
        axles: 1,
        loadCapacity: "6,000 lb",
        trailerWeight: "4,000 lb",
        capacity: "8 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Open.pdf",
      },
      {
        id: "private",
        name: "Private Office",
        image: "/images/models/cm8m/planta_3d_privado_2027.webp?v=2027",
        description:
          "Divided dual-zone office with dedicated private area, 4 built-in workstations, 2 A/C systems, 2 aluminum awning windows, 6 LED fixtures, and 6-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: false,
        privateArea: true,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 6,
        acSystems: 2,
        levelingStands: 6,
        axles: 1,
        loadCapacity: "6,000 lb",
        trailerWeight: "4,000 lb",
        capacity: "6 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private.pdf",
      },
      {
        id: "open-restroom",
        name: "Open Plan w/ Restroom",
        image: "/images/models/cm8m/planta_3d_operativa_bano_2027.webp?v=2027",
        description:
          "Open workspace with integrated restroom, 4 built-in workstations, 1 A/C system, 2 aluminum awning windows, 6 LED fixtures, 6,500 lb load capacity, and 8-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: true,
        privateArea: false,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 6,
        acSystems: 1,
        levelingStands: 6,
        axles: 1,
        loadCapacity: "6,500 lb",
        trailerWeight: "4,000 lb",
        capacity: "8 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Restroom.pdf",
      },
      {
        id: "private-restroom",
        name: "Private Office w/ Restroom",
        image: "/images/models/cm8m/planta_3d_privado_bano_2027.webp?v=2027",
        description:
          "Executive suite combining an 8' private office and a 5' restroom with 4 built-in workstations, 2 A/C systems, 2 aluminum awning windows, 6 LED fixtures, and 6-person recommended occupancy.",
        workstations: "4 Workstations",
        restroom: true,
        privateArea: true,
        entryDoors: "1 Aluminum Entry Door",
        windows: "2 Aluminum Awning Windows",
        ledFixtures: 6,
        acSystems: 2,
        levelingStands: 6,
        axles: 1,
        loadCapacity: "6,000 lb",
        trailerWeight: "4,000 lb",
        capacity: "6 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private-Restroom.pdf",
      },
    ],
    blueprintUrl: "/images/models/cm8m/planta_3d_privado_bano_2027.webp?v=2027",
    features: [
      "General exterior dimensions: 28'-0\" L × 8'-0\" W × 11'-3\" H (206 sq. ft. usable interior area)",
      "4 built-in workstations in 15 mm (0.59\") black melamine-faced MDF",
      "3\" Pre-Painted Steel Wall Panels (Gloss White interior) & SPC Rigid Core Flooring",
      "Air Conditioning System (1 unit in Open layouts; 2 units in Private layouts; Heating available upon request)",
      "2 Aluminum Awning Windows & 1 Aluminum Entry Door",
      "6 LED Fixtures & 120V AC / 60 Hz Receptacles included",
      "Steel Structural Framing, Single Axle, Manual Tongue Jack & 6 Steel Leveling Stands",
      "Steel Access Stairs with Slip-Resistant Tread Plate & Trailer Marker Lights",
    ],
    standardEquipment: [
      "4 Workstations — 15 mm (0.59\") Black Melamine-Faced MDF",
      "Air Conditioning System (1 unit in Open / Restroom; 2 units in Private / Private w/ Restroom)",
      "2 Aluminum Awning Windows",
      "3\" Pre-Painted Steel Wall Panels (Gloss White interior finish)",
      "1 Aluminum Entry Door",
      "Steel Structural Framing",
      "SPC Rigid Core Flooring",
      "6 LED Fixtures & 120V AC / 60 Hz Receptacles",
      "Steel Access Stairs with Slip-Resistant Tread Plate",
      "Manual Tongue Jack, Single Axle, Trailer Marker Lights & 6 Steel Leveling Stands",
    ],
    optionalEquipment: [
      "Upholstered Fabric Chairs",
      "Door Closers",
      "Voice & Data Outlets",
      "Heating available upon request",
    ],
    techSpecs: [
      { label: "General Dimensions (Exterior L×W×H)", value: "28'-0\" L × 8'-0\" W × 11'-3\" H" },
      { label: "Usable Floor Area (Interior Net)", value: "206 sq. ft. (approx. 27'-6\" × 7'-6\" net interior)" },
      { label: "Exterior Footprint", value: "224 sq. ft. (28'-0\" × 8'-0\")" },
      { label: "Workstations", value: "4 — 15 mm (0.59\") Black Melamine-Faced MDF" },
      { label: "Entry Doors", value: "1 Aluminum Entry Door" },
      { label: "Windows", value: "2 Aluminum Awning Windows" },
      { label: "LED Fixtures", value: "6 LED Fixtures" },
      { label: "Electrical", value: "120V AC / 60 Hz Receptacles Included" },
      { label: "Air Conditioning System", value: "1 unit (Open / Open w/ Restroom) · 2 units (Private / Private w/ Restroom) · Heating available upon request" },
      { label: "Axles", value: "1 (Single Axle)" },
      { label: "Steel Leveling Stands", value: "6" },
      { label: "Recommended Occupancy", value: "8 people (Open / Open w/ Restroom) · 6 people (Private / Private w/ Restroom)" },
      { label: "Load Capacity", value: "6,000 lb (6,500 lb in Open Plan w/ Restroom)" },
      { label: "Trailer Weight", value: "4,000 lb" },
      { label: "Interior Walls & Flooring", value: "Gloss White 3\" Pre-Painted Steel Wall Panels · SPC Rigid Core Flooring" },
      { label: "Warranty", value: "3-Year Warranty (chassis, floor frame & trailer tongue welds) · 1-Year Warranty (suspension components; electrical & plumbing installation)" },
    ],
    pdfSheets: [
      { label: "8×28 ft Mobile Office — Open Plan (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Open.pdf" },
      { label: "8×28 ft Mobile Office — Private Office (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private.pdf" },
      { label: "8×28 ft Mobile Office — Open Plan w/ Restroom (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Restroom.pdf" },
      { label: "8×28 ft Mobile Office — Private Office w/ Restroom (PDF)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private-Restroom.pdf" },
    ],
    warranty:
      "3-Year Warranty on welds (chassis, floor frame, and trailer tongue); 1-Year Warranty on suspension components and electrical/plumbing installation.",
  },
  {
    slug: "8x8-portable-booth",
    title: "8×8 ft Portable Booth",
    shortTitle: "8×8 ft Portable Booth",
    category: "Portable Booths",
    categorySlug: "booths",
    dimensionsImperial: "8'-0\" L × 8'-0\" W × 8'-6\" H",
    usableAreaSqFt: 56,
    usableAreaLabel: "56 sq. ft. interior net (64 sq. ft. exterior footprint)",
    exteriorFootprintSqFt: 64,
    weightLbs: null,
    payloadLbs: null,
    weightLabel: "Per structural submittal",
    payloadLabel: "Stationary skid-mounted base",
    workstations: "1 Built-in Workstation (15 mm / 0.59\" Black Melamine-Faced MDF)",
    recommendedOccupancy: "Recommended Occupancy: 2 people",
    capacity: "Up to 2 People · 1 Workstation",
    occupancyNote:
      "Recommended occupancy is 2 people per CAP-US-Portable-Booth-8x8.pdf specifications.",
    climate: "1 Air Conditioning System (Heating available upon request)",
    windowsSpec: "3 Aluminum Sliding Windows",
    entryDoorSpec: "1 Aluminum Entry Door",
    electricalSpec: "120V AC / 60 Hz Receptacles Included · 2 LED Fixtures",
    levelingStandsSpec: "Steel Structural Framing (Skid-mounted base)",
    tagline:
      "Compact portable booth engineered for security / surveillance, reception, access control, ticketing, and operational supervision.",
    overview:
      "Built for industrial perimeters, distribution centers, commercial entry gates, and institutional facilities, the 8×8 ft Portable Booth offers 56 sq. ft. of net usable interior floor space within an 8'-0\" L × 8'-0\" W × 8'-6\" H (64 sq. ft. exterior) footprint. Suitable for security / surveillance, reception, access control, ticketing, and operational supervision, it includes 3 aluminum sliding windows, 1 aluminum entry door, 1 built-in workstation, 2 LED fixtures, 120V AC / 60 Hz receptacles, 3\" pre-painted steel wall panels, SPC rigid core flooring, and 1 Air Conditioning System (heating available upon request).",
    images: [
      "/images/models/cmv6m2.webp?v=2027",
      "/images/models/cmv6m2/interior_01.png",
      "/images/models/cmv6m2/interior_02.png",
      "/images/models/cmv6m2/interior_03.png",
      "/images/models/cmv6m2/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cmv6m2/perspectiva_posterior_2027.webp?v=2027",
      "/images/models/cmv6m2/planta_3d_distribucion_2027.webp?v=2027",
    ],
    realPhotos: [
      "/images/models/cmv6m2/interior_01.png",
      "/images/models/cmv6m2/interior_02.png",
      "/images/models/cmv6m2/interior_03.png",
    ],
    renders3D: [
      "/images/models/cmv6m2.webp?v=2027",
      "/images/models/cmv6m2/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cmv6m2/perspectiva_posterior_2027.webp?v=2027",
    ],
    floorPlans: [
      {
        id: "booth-standard",
        name: "8×8 ft Portable Booth Layout",
        image: "/images/models/cmv6m2/planta_3d_distribucion_2027.webp?v=2027",
        description:
          "8'-0\" × 8'-0\" × 8'-6\" H layout with 1 built-in workstation, 3 aluminum sliding windows, 1 aluminum entry door, 2 LED fixtures, and 1 A/C system.",
        workstations: "1 Workstation",
        restroom: false,
        privateArea: false,
        entryDoors: "1 Aluminum Entry Door",
        windows: "3 Aluminum Sliding Windows",
        ledFixtures: 2,
        acSystems: 1,
        capacity: "2 people",
        pdfUrl: "/fichas-tecnicas/CAP-US-Portable-Booth-8x8.pdf",
      },
    ],
    blueprintUrl: "/images/models/cmv6m2/planta_3d_distribucion_2027.webp?v=2027",
    features: [
      "General exterior dimensions: 8'-0\" L × 8'-0\" W × 8'-6\" H (56 sq. ft. usable interior area / 64 sq. ft. footprint)",
      "3 Aluminum Sliding Windows & 1 Aluminum Entry Door",
      "1 Built-in Workstation in 15 mm (0.59\") black melamine-faced MDF",
      "3\" Pre-Painted Steel Wall Panels (Gloss White interior) & SPC Rigid Core Flooring",
      "1 Air Conditioning System (Heating available upon request)",
      "2 LED Fixtures & 120V AC / 60 Hz Receptacles included",
      "Steel Structural Framing for straightforward site placement",
      "Applications: security / surveillance, reception, access control, ticketing, and operational supervision",
    ],
    standardEquipment: [
      "1 Workstation — 15 mm (0.59\") Black Melamine-Faced MDF",
      "1 Air Conditioning System (Heating available upon request)",
      "3 Aluminum Sliding Windows",
      "3\" Pre-Painted Steel Wall Panels (Gloss White interior finish)",
      "1 Aluminum Entry Door",
      "Steel Structural Framing",
      "SPC Rigid Core Flooring",
      "2 LED Fixtures & 120V AC / 60 Hz Receptacles",
    ],
    optionalEquipment: [
      "Upholstered Fabric Chair",
      "Door Closer",
      "Voice & Data Outlets",
      "Heating available upon request",
    ],
    techSpecs: [
      { label: "General Dimensions (Exterior L×W×H)", value: "8'-0\" L × 8'-0\" W × 8'-6\" H" },
      { label: "Usable Floor Area (Interior Net)", value: "56 sq. ft. (approx. 7'-6\" × 7'-6\" net interior)" },
      { label: "Exterior Footprint", value: "64 sq. ft. (8'-0\" × 8'-0\")" },
      { label: "Workstations", value: "1 — 15 mm (0.59\") Black Melamine-Faced MDF" },
      { label: "Restroom", value: "Not included" },
      { label: "Entry Doors", value: "1 Aluminum Entry Door" },
      { label: "Windows", value: "3 Aluminum Sliding Windows" },
      { label: "LED Fixtures", value: "2 LED Fixtures" },
      { label: "Electrical", value: "120V AC / 60 Hz Receptacles Included" },
      { label: "Air Conditioning System", value: "1 unit (Heating available upon request)" },
      { label: "Recommended Occupancy", value: "2 people" },
      { label: "Interior Walls & Flooring", value: "Gloss White 3\" Pre-Painted Steel Wall Panels · SPC Rigid Core Flooring" },
      { label: "Warranty", value: "3-Year Warranty (welds on steel structure) · 1-Year Warranty (electrical installation)" },
    ],
    pdfSheets: [
      { label: "8×8 ft Portable Booth Specifications (PDF)", url: "/fichas-tecnicas/CAP-US-Portable-Booth-8x8.pdf" },
    ],
    warranty:
      "3-Year Warranty on welds on the steel structure; 1-Year Warranty on electrical installation.",
  },
  {
    slug: "restroom-unit",
    title: "Modular Restroom Unit",
    shortTitle: "Modular Restroom Unit",
    category: "Restroom Units",
    categorySlug: "restrooms",
    dimensionsImperial: "In Development — Confirmed on Project Basis",
    usableAreaSqFt: null,
    usableAreaLabel: "In Development — Confirmed per project configuration",
    exteriorFootprintSqFt: null,
    weightLbs: null,
    payloadLbs: null,
    weightLabel: "Confirmed upon engineering release",
    payloadLabel: "Confirmed upon engineering release",
    workstations: "Multi-cabin / commercial restroom layout (in development)",
    recommendedOccupancy: "Currently in Development - Inquire About Availability",
    capacity: "In Development",
    occupancyNote:
      "Final specifications, plumbing configurations, and delivery timelines are currently in development for the US market. Inquire about availability for upcoming projects.",
    climate: "Ventilation & climate options confirmed upon release",
    windowsSpec: "Confirmed upon release",
    entryDoorSpec: "Commercial exterior entry doors",
    electricalSpec: "120V AC / 60 Hz electrical installation",
    levelingStandsSpec: "Structural steel base frame",
    tagline:
      "Commercial modular restroom solution currently in development for Texas and US project operations. Inquire about availability.",
    overview:
      "Our Modular Restroom Unit is currently in development for the US market. Designed around Capelton's steel structural framing, 3\" pre-painted steel wall panels, and durable interior finishes, final dimensional and utility specifications will be shared upon engineering release. Contact our team to inquire about availability or discuss upcoming project requirements.",
    images: [
      "/images/models/cml6x16.webp?v=2027",
      "/images/models/cml6x16/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cml6x16/perspectiva_posterior_2027.webp?v=2027",
      "/images/models/cml6x16/planta_3d_distribucion_2027.webp?v=2027",
    ],
    realPhotos: [],
    renders3D: [
      "/images/models/cml6x16.webp?v=2027",
      "/images/models/cml6x16/elevacion_lateral_2027.webp?v=2027",
      "/images/models/cml6x16/perspectiva_posterior_2027.webp?v=2027",
    ],
    floorPlans: [
      {
        id: "restroom-concept",
        name: "Concept Layout (In Development)",
        image: "/images/models/cml6x16/planta_3d_distribucion_2027.webp?v=2027",
        description:
          "Preliminary concept layout for commercial modular restroom operations. Final US specifications are currently in development.",
        workstations: "Private Restroom Cabins",
        restroom: true,
        privateArea: true,
        entryDoors: "Exterior Entry Doors",
        windows: "Confirmed upon release",
        ledFixtures: 2,
        acSystems: 0,
        capacity: "In Development",
      },
    ],
    blueprintUrl: "/images/models/cml6x16/planta_3d_distribucion_2027.webp?v=2027",
    features: [
      "Currently in Development - Inquire About Availability",
      "Built on Capelton's steel structural framing and 3\" pre-painted steel wall panels",
      "Washable commercial interior finishes and SPC rigid core flooring",
      "Designed for jobsite and commercial facility sanitation",
      "Inquire about availability and preliminary timelines for upcoming projects",
    ],
    standardEquipment: [
      "Steel Structural Framing",
      "3\" Pre-Painted Steel Wall Panels",
      "SPC Rigid Core Flooring",
      "Commercial restroom fixtures (final US specification in development)",
    ],
    optionalEquipment: [
      "Project-specific plumbing & holding tank configurations",
      "Air Conditioning System (Heating available upon request)",
      "Exterior lighting and step packages",
    ],
    techSpecs: [
      { label: "Availability Status", value: "Currently in Development - Inquire About Availability" },
      { label: "Wall Construction", value: "3\" Pre-Painted Steel Wall Panels" },
      { label: "Structural Frame", value: "Steel Structural Framing" },
      { label: "Flooring", value: "SPC Rigid Core Flooring" },
      { label: "Final Dimensions & Utility Specs", value: "Available upon engineering release — inquire for project scheduling" },
    ],
    pdfSheets: [],
    warranty: "Direct manufacturer structural warranty details provided upon release.",
    isDevelopment: true,
    statusBanner: "Currently in Development - Inquire About Availability",
  },
];

export interface USComparatorModel {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  blueprintImage: string;
  usableAreaSqFt: number;
  exteriorFootprintSqFt: number;
  dimensionsImperial: string;
  trailerWeight: string;
  loadCapacity: string;
  workstations: string;
  windows: string;
  entryDoors: string;
  ledFixtures: string;
  levelingStands: string;
  axles: string;
  recommendedOccupancy: string;
  climate: string;
  electrical: string;
  wallMaterials: string;
  bestFor: string;
  pdfUrl?: string;
}

export const US_COMPARATOR_MODELS: USComparatorModel[] = [
  {
    id: "8x20-mobile-office",
    slug: "8x20-mobile-office",
    title: "8×20 ft Mobile Office",
    category: "Mobile Offices",
    image: "/images/models/cm6m.webp?v=2027",
    blueprintImage: "/images/models/cm6m/planta_3d_operativa_2027.webp?v=2027",
    usableAreaSqFt: 146,
    exteriorFootprintSqFt: 160,
    dimensionsImperial: "20'-0\" L × 8'-0\" W × 11'-1\" H",
    trailerWeight: "2,200 lb",
    loadCapacity: "3,500 lb",
    workstations: "4 (15 mm Black Melamine-Faced MDF)",
    windows: "2 Aluminum Awning Windows",
    entryDoors: "1 Aluminum Entry Door",
    ledFixtures: "5 LED Fixtures",
    levelingStands: "4 Steel Leveling Stands",
    axles: "1 (Single Axle)",
    recommendedOccupancy: "6 people (Open / Restroom) · 4 people (Private)",
    climate: "1 A/C System (Open) · 2 A/C Systems (Private) · Heating upon request",
    electrical: "120V AC / 60 Hz Receptacles Included · 5 LED Fixtures",
    wallMaterials: "3\" Pre-Painted Steel Wall Panels (Gloss White) · SPC Rigid Core Flooring",
    bestFor: "Field project supervision, site coordination, and contractor operations",
    pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Open.pdf",
  },
  {
    id: "8x28-mobile-office",
    slug: "8x28-mobile-office",
    title: "8×28 ft Mobile Office",
    category: "Mobile Offices",
    image: "/images/models/cm8m.webp?v=2027",
    blueprintImage: "/images/models/cm8m/planta_3d_privado_bano_2027.webp?v=2027",
    usableAreaSqFt: 206,
    exteriorFootprintSqFt: 224,
    dimensionsImperial: "28'-0\" L × 8'-0\" W × 11'-3\" H",
    trailerWeight: "4,000 lb",
    loadCapacity: "6,000 lb (6,500 lb Open w/ Restroom)",
    workstations: "4 (15 mm Black Melamine-Faced MDF)",
    windows: "2 Aluminum Awning Windows",
    entryDoors: "1 Aluminum Entry Door",
    ledFixtures: "6 LED Fixtures",
    levelingStands: "6 Steel Leveling Stands",
    axles: "1 (Single Axle)",
    recommendedOccupancy: "8 people (Open / Restroom) · 6 people (Private)",
    climate: "1 A/C System (Open) · 2 A/C Systems (Private) · Heating upon request",
    electrical: "120V AC / 60 Hz Receptacles Included · 6 LED Fixtures",
    wallMaterials: "3\" Pre-Painted Steel Wall Panels (Gloss White) · SPC Rigid Core Flooring",
    bestFor: "Expanded site offices, private conference areas, and optional restroom setups",
    pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Open.pdf",
  },
  {
    id: "8x8-portable-booth",
    slug: "8x8-portable-booth",
    title: "8×8 ft Portable Booth",
    category: "Portable Booths",
    image: "/images/models/cmv6m2.webp?v=2027",
    blueprintImage: "/images/models/cmv6m2/planta_3d_distribucion_2027.webp?v=2027",
    usableAreaSqFt: 56,
    exteriorFootprintSqFt: 64,
    dimensionsImperial: "8'-0\" L × 8'-0\" W × 8'-6\" H",
    trailerWeight: "Stationary steel base",
    loadCapacity: "N/A (Skid-mounted base)",
    workstations: "1 (15 mm Black Melamine-Faced MDF)",
    windows: "3 Aluminum Sliding Windows",
    entryDoors: "1 Aluminum Entry Door",
    ledFixtures: "2 LED Fixtures",
    levelingStands: "Steel Structural Framing (Base)",
    axles: "None (Portable skid base)",
    recommendedOccupancy: "2 people",
    climate: "1 Air Conditioning System (Heating upon request)",
    electrical: "120V AC / 60 Hz Receptacles Included · 2 LED Fixtures",
    wallMaterials: "3\" Pre-Painted Steel Wall Panels (Gloss White) · SPC Rigid Core Flooring",
    bestFor: "Security / surveillance, reception, access control, ticketing, and supervision",
    pdfUrl: "/fichas-tecnicas/CAP-US-Portable-Booth-8x8.pdf",
  },
];

export function getUSModelBySlug(slug: string): USModelDetail | undefined {
  return US_MODELS.find((m) => m.slug === slug);
}

export function getRelatedUSModels(currentSlug: string, limit: number = 3): USModelDetail[] {
  return US_MODELS.filter((m) => m.slug !== currentSlug).slice(0, limit);
}

export function getUSModelSeoTitle(slug: string): string {
  switch (slug) {
    case "8x20-mobile-office":
      return "8×20 ft Mobile Office | CAPELTON LLC";
    case "8x28-mobile-office":
      return "8×28 ft Mobile Office | CAPELTON LLC";
    case "8x8-portable-booth":
      return "8×8 ft Portable Booth | CAPELTON LLC";
    case "restroom-unit":
      return "Modular Restroom Unit | CAPELTON LLC";
    default:
      return "Mobile Office & Modular Workspace | CAPELTON LLC";
  }
}
