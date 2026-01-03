
import React from 'react';

export interface BusinessSection {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface CostItem {
  name: string;
  estimatedCost: number;
  category: 'One-off' | 'Monthly';
  details: string;
}

export interface GeneratedPlan {
  summary: string;
  procedures: string[];
  costs: CostItem[];
  resources: string[];
}

export enum Tab {
  DASHBOARD = 'DASHBOARD',
  PLANNER = 'PLANNER',
  COSTS = 'COSTS',
  STARTUP_GUIDE = 'STARTUP_GUIDE',
  RESOURCES = 'RESOURCES',
  LEVEL_1_MOBILE = 'LEVEL_1_MOBILE',
  MARKET_STALL = 'MARKET_STALL',
  BOAT_CAFE = 'BOAT_CAFE',
  LEVEL_4_PRINTING = 'LEVEL_4_PRINTING',
  LEVEL_5_LAND = 'LEVEL_5_LAND',
  EVENT_PLANNER = 'EVENT_PLANNER',
  GAME_LIBRARY = 'GAME_LIBRARY',
  MENU_DESIGN = 'MENU_DESIGN',
  MERCHANDISE = 'MERCHANDISE',
  ONLINE_OPS = 'ONLINE_OPS'
}

export interface BusinessIdentity {
  hobby: string;
  sport: string;
  game: string;
  focus: string;
  location: string;
}

export interface MenuProduct {
  id: string;
  name: string;
  sellingPrice: number;
  ingredientCost: number;
  laborCost: number;
}

export interface MobileCafeData {
    concept: string;
    strategy: string;
    vehicleType: 'Vintage Van' | 'Converted Horsebox' | 'Electric TukTuk';
    powerSource: 'LPG/Generator' | 'Lithium/Solar' | 'Plug-in';
    tradingPitch: 'Industrial Estate' | 'Science Park' | 'Events Only';
}

export interface MarketStallData {
  concept: string;
  strategy: string;
  layout: 'Front Counter' | 'Walk-in' | 'L-Shape';
  pitchFee: number;
  avgItemPrice: number;
  avgItemCost: number;
  primaryFocus?: 'Food' | 'Retail'; 
}

export interface BoatCafeData {
  concept: string;
  strategy: string;
  hullType: 'Narrowboat' | 'Small River Cruiser';
  tradingZone: 'Oxford Canal (Jericho)' | 'River Thames (Folly Bridge)' | 'Roving Trader';
  licenseCost: number;
  mooringCost: number;
  maintenanceCost: number;
  
  serviceType: 'Side Hatch (Towpath)' | 'Bow Hatch (Walk-up)' | 'Stern Service';
  freshWaterTank: number;
  batteryBank: number;
  solarArray: number;
}

export interface PrintShopData {
  targetHobby: string;
  itemToPrint: string;
  productionPlan: string;
  printerCount: number;
  filamentCost: number;
  electricityRate: number;
  avgPrintWeight: number;
  avgPrintTime: number;
}

export interface MarketingPlan {
  slogans: string[];
  launchEvent: {
    title: string;
    description: string;
  };
  contentCalendar: string[];
  socialChannels: string[];
  localInfluencers: string[];
}

export interface NegotiationTarget {
  name: string;
  category: 'Landlord' | 'Agent' | 'Institution' | 'Council';
  description: string;
  analytics: {
    negotiationFlexibility: number;
    typicalLeaseTerm: string;
    riskAppetite: 'Low' | 'Medium' | 'High';
    responsiveness: 'Slow' | 'Fast';
  };
  contactStrategy: string;
}

export interface LandData {
  requirements: string;
  preferredDistrict: string;
  strategyReport: string;
  estimatedBudget: number;
  propertyType: 'Industrial Unit' | 'Open Land' | 'Retail Unit' | 'Community Hall';
  size: number;
  tenure: 'Leasehold' | 'Freehold';
  negotiationTargets?: NegotiationTarget[];
}

export interface FlagshipData {
  district: string;
  zoneCafe: number;
  zoneRetail: number;
  zoneGaming: number;
  totalSqFt: number;
  concept: string;
  strategy: string;
}

export interface EventData {
  title: string;
  format: 'Physical Venue' | 'Online Esports';
  type: 'Tournament' | 'Workshop' | 'Social' | 'Launch';
  platform?: 'Discord' | 'Battlefy' | 'Start.gg' | 'Faceit' | 'Custom Lobby';
  targetAudience: string;
  strategy: string;
  ticketPrice: number;
  capacity: number;
  costPerHead: number;
}

export interface MenuDesignConfig {
  theme: 'Rustic' | 'Modern' | 'Tech' | 'Elegant';
  showPrices: boolean;
  accentColor: string;
  fontStyle: string;
}

export interface MerchItem {
  id: string;
  name: string;
  type: 'Apparel' | 'Accessory' | 'Homeware';
  cost: number;
  price: number;
  designNotes: string;
}

export interface MerchData {
  collectionTheme: string;
  aiConcepts: string;
  items: MerchItem[];
}

export interface GameLibraryItem {
  id: string;
  title: string;
  category: 'Video Game' | 'VR Experience' | 'Sim Racing';
  platform: 'PC' | 'PlayStation 5' | 'Xbox Series X' | 'Nintendo Switch' | 'VR Headset' | 'Mobile';
  genre: string;
  rating: string;
  esportsPotential: boolean;
  teamSize: string;
  tournamentFormat: string;
  hardware: 'Console' | 'PC - Mid Spec' | 'PC - High Spec' | 'Sim Rig';
  inStock: boolean;
}

export interface GameLibraryData {
  items: GameLibraryItem[];
  wishlistGenre: string;
}

export interface FavoriteItem {
  name: string;
  category: string;
}

export interface ActivityDetail {
  name: string;
  category: string;
  description: string;
  viabilityScore: number;
  viabilityReason?: string;
  isVerified?: boolean;
  integrationStrategy: string;
  revenueStreams: string[];
  targetAudience: string;
  operationalSteps: string[];
  equipmentNeeded: string[];
  seasonalNotes: string;
  regulationNotes: string;
  oxfordPartners: string[];
  startupCostTier: string;
}

export interface SearchResult {
  summary: string;
  sources: { title: string; url: string }[];
}

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface StartupRoadmap {
  procedures: {
    legal: string[];
    operational: string[];
    compliance: string[];
  };
  estimatedCosts: {
    low: number;
    high: number;
    breakdown: { item: string; cost: string }[];
  };
}

export const LUSCAPANA_CATALOG = {
  hobbies: [
    "Bonsai", "3D Printing", "Fossil Hunting", "Origami", "Snorkeling", "Scuba Diving", "RC Racing", 
    "Magnet Fishing", "Bee Keeping", "Glass Blowing", "Rockhounding", "Topiary", "Drones", "Fish Keeping", 
    "Scrapbooking", "Floristry", "Welding", "Robotics", "Composting/Vermiculture", "Metal Detecting", 
    "Yoyoing", "Marbles", "Herping", "Yoga", "Tattooist", "Aquascaping", "Gym", "Sewing", "Calligraphy", 
    "Rock Tumbling", "Juggling", "Sculpting/Carving", "Camping", "Graffiti", "Kite Flying", "Knot Tying", 
    "Microscopy", "Soap Making", "Photography", "Lego", "Art", "Astronomy", "Gardening"
  ],
  sports: [
    "Fencing", "Airsoft", "Rugby", "Football", "Cycling", "Basketball", "Swimming", "Golf", "Tennis", 
    "Carp Fishing", "Boxing", "Baseball", "Parkour", "Climbing", "Walking", "Jogging", "Surfing", 
    "Snooker/Pool", "Darts", "Badminton", "Skateboarding", "Cricket", "American Football", "Sailing", 
    "Kayaking", "Canoeing", "MMA", "Volleyball", "Netball", "Snowboarding", "Weightlifting", 
    "Hockey (Field)", "Rollerblading", "Horse Racing", "Mountain Biking", "BMX", "Lacrosse", 
    "Horse Riding", "Wrestling", "Archery", "Rowing", "Frisbee", "Curling", "Skiing",
    "Aerobatics", "Athletics", "Water Polo", "Polo", "Taekwondo", "Kickboxing", "Longboarding",
    "Ice Hockey", "Jiu Jitsu", "Base Jumping", "Fishing", "Bowling", "Sea Fishing", "Mountaineering",
    "Diving", "Running"
  ],
  games: [
    "Board Games", "Card Games", "Dice Games", "Dominoes", "Puzzles", "Trivia", "Table Games", "Video Games"
  ]
};
