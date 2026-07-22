import { MemberProfile, Itinerary, DisruptionEvent, AnalyticsStats, Voucher, PolicyRules } from '../types';

export const MOCK_MEMBER_PROFILES: MemberProfile[] = [
  {
    id: 'mem_centurion_01',
    name: 'Alexander Sterling',
    email: 'a.sterling@luxeglobal.com',
    phone: '+1 (555) 019-2831',
    cardTier: 'CENTURION',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    policy: {
      maxAutoRebookBudget: 3500,
      autoUpgradeAllowed: true,
      minConnectionTimeMinutes: 45,
      hotelPerDiemLimit: 850,
      mealVoucherPerDiem: 150,
      loungeAccessIncluded: true,
      preferredAirlines: ['Delta Air Lines', 'American Airlines', 'United Airlines', 'British Airways']
    }
  },
  {
    id: 'mem_plat_02',
    name: 'Elena Rostova',
    email: 'elena.rostova@techinnovate.io',
    phone: '+1 (555) 438-9920',
    cardTier: 'PLATINUM',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    policy: {
      maxAutoRebookBudget: 1800,
      autoUpgradeAllowed: true,
      minConnectionTimeMinutes: 50,
      hotelPerDiemLimit: 450,
      mealVoucherPerDiem: 85,
      loungeAccessIncluded: true,
      preferredAirlines: ['United Airlines', 'Delta Air Lines']
    }
  },
  {
    id: 'mem_gold_03',
    name: 'Marcus Vance',
    email: 'marcus.vance@designstudio.co',
    phone: '+1 (555) 782-1104',
    cardTier: 'GOLD',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    policy: {
      maxAutoRebookBudget: 950,
      autoUpgradeAllowed: false,
      minConnectionTimeMinutes: 60,
      hotelPerDiemLimit: 250,
      mealVoucherPerDiem: 50,
      loungeAccessIncluded: false,
      preferredAirlines: ['American Airlines', 'JetBlue']
    }
  }
];

export const MOCK_ITINERARIES: Record<string, Itinerary> = {
  mem_centurion_01: {
    id: 'itin_centurion_101',
    title: 'Global Tech Summit (NYC -> Chicago -> SF)',
    memberId: 'mem_centurion_01',
    activeLegIndex: 0,
    overallStatus: 'NORMAL',
    legs: [
      {
        id: 'leg_101_1',
        flightNumber: 'AA 104',
        airline: 'American Airlines',
        airlineCode: 'AA',
        departureAirport: { code: 'JFK', name: 'John F. Kennedy Intl', city: 'New York' },
        arrivalAirport: { code: 'ORD', name: "O'Hare International", city: 'Chicago' },
        departureTime: '14:15 EST',
        arrivalTime: '16:05 CST',
        status: 'ON_TIME',
        delayMinutes: 0,
        gate: 'B12',
        terminal: 'T8',
        seat: '2A',
        cabinClass: 'First',
        aircraft: 'Boeing 737 MAX 8'
      },
      {
        id: 'leg_101_2',
        flightNumber: 'AA 482',
        airline: 'American Airlines',
        airlineCode: 'AA',
        departureAirport: { code: 'ORD', name: "O'Hare International", city: 'Chicago' },
        arrivalAirport: { code: 'SFO', name: 'San Francisco Intl', city: 'San Francisco' },
        departureTime: '17:30 CST',
        arrivalTime: '20:15 PST',
        status: 'ON_TIME',
        delayMinutes: 0,
        gate: 'H6',
        terminal: 'T3',
        seat: '2A',
        cabinClass: 'First',
        aircraft: 'Airbus A321neo'
      }
    ],
    hotelBookings: [
      {
        id: 'hotel_101',
        hotelName: 'The Ritz-Carlton, San Francisco',
        city: 'San Francisco',
        checkIn: '2026-07-22',
        checkOut: '2026-07-25',
        roomType: 'Club Executive Suite',
        confirmationCode: 'RC-998241',
        status: 'CONFIRMED',
        nightlyRate: 720,
        rating: 4.9
      }
    ],
    transfers: [
      {
        id: 'trans_101',
        provider: 'Uber Black',
        pickupLocation: 'SFO Terminal 2 Executive Pick-Up',
        dropoffLocation: 'The Ritz-Carlton, SF',
        status: 'SCHEDULED',
        voucherCode: 'APEX-VIP-SFO-99',
        estimatedCost: 110
      }
    ]
  },
  mem_plat_02: {
    id: 'itin_plat_202',
    title: 'Transatlantic Partner Boarding (ORD -> London)',
    memberId: 'mem_plat_02',
    activeLegIndex: 0,
    overallStatus: 'NORMAL',
    legs: [
      {
        id: 'leg_202_1',
        flightNumber: 'UA 882',
        airline: 'United Airlines',
        airlineCode: 'UA',
        departureAirport: { code: 'ORD', name: "O'Hare International", city: 'Chicago' },
        arrivalAirport: { code: 'LHR', name: 'Heathrow Airport', city: 'London' },
        departureTime: '18:00 CST',
        arrivalTime: '07:45 BST (+1d)',
        status: 'ON_TIME',
        delayMinutes: 0,
        gate: 'C18',
        terminal: 'T1',
        seat: '8B',
        cabinClass: 'Business',
        aircraft: 'Boeing 787-9 Dreamliner'
      }
    ],
    hotelBookings: [
      {
        id: 'hotel_202',
        hotelName: 'The Savoy London',
        city: 'London',
        checkIn: '2026-07-23',
        checkOut: '2026-07-27',
        roomType: 'River View Deluxe Room',
        confirmationCode: 'SAVOY-88219',
        status: 'CONFIRMED',
        nightlyRate: 580,
        rating: 4.8
      }
    ],
    transfers: [
      {
        id: 'trans_202',
        provider: 'Private Chauffeur',
        pickupLocation: 'LHR Terminal 2 Arrival Hall',
        dropoffLocation: 'The Savoy London',
        status: 'SCHEDULED',
        voucherCode: 'APEX-LHR-VIP-12',
        estimatedCost: 160
      }
    ]
  },
  mem_gold_03: {
    id: 'itin_gold_303',
    title: 'Creative Expo (LAX -> JFK)',
    memberId: 'mem_gold_03',
    activeLegIndex: 0,
    overallStatus: 'NORMAL',
    legs: [
      {
        id: 'leg_303_1',
        flightNumber: 'B6 624',
        airline: 'JetBlue Airways',
        airlineCode: 'B6',
        departureAirport: { code: 'LAX', name: 'Los Angeles Intl', city: 'Los Angeles' },
        arrivalAirport: { code: 'JFK', name: 'John F. Kennedy Intl', city: 'New York' },
        departureTime: '11:00 PST',
        arrivalTime: '19:30 EST',
        status: 'ON_TIME',
        delayMinutes: 0,
        gate: '53A',
        terminal: 'T5',
        seat: '14C',
        cabinClass: 'Premium Economy',
        aircraft: 'Airbus A321LR'
      }
    ],
    hotelBookings: [
      {
        id: 'hotel_303',
        hotelName: 'Arlo SoHo New York',
        city: 'New York',
        checkIn: '2026-07-22',
        checkOut: '2026-07-24',
        roomType: 'Courtyard Queen',
        confirmationCode: 'ARLO-33910',
        status: 'CONFIRMED',
        nightlyRate: 240,
        rating: 4.5
      }
    ],
    transfers: []
  }
};

export const PRESET_DISRUPTION_SCENARIOS = [
  {
    id: 'scen_01',
    title: '⚡ Severe Winter Blizzard - JFK Flight Cancelled',
    type: 'CANCELLATION' as const,
    severity: 'CRITICAL' as const,
    flightNumber: 'AA 104',
    location: 'JFK (New York)',
    description: 'Ground stop declared at JFK due to sudden ice storm. AA 104 NYC -> ORD canceled.',
    cause: 'Severe Blizzard / Air Traffic Control Ground Stop',
    impactMinutes: 360,
    recommendedTier: 'CENTURION'
  },
  {
    id: 'scen_02',
    title: '⏱️ Inbound Mechanical Delay & Missed Connection at ORD',
    type: 'MISSED_CONNECTION' as const,
    severity: 'HIGH' as const,
    flightNumber: 'AA 104',
    location: 'ORD (Chicago)',
    description: 'Inbound flight AA 104 delayed by 115 minutes due to hydraulic checks. Connecting flight AA 482 will depart before arrival.',
    cause: 'Aircraft Mechanical Inspection Delay',
    impactMinutes: 180,
    recommendedTier: 'CENTURION'
  },
  {
    id: 'scen_03',
    title: '🏨 Heathrow Airport Overnight Delay & Hotel Overbook',
    type: 'HOTEL_OVERBOOKED' as const,
    severity: 'CRITICAL' as const,
    flightNumber: 'UA 882',
    location: 'LHR (London)',
    description: 'Transatlantic departure UA 882 delayed 9 hours into overnight window. Arrival in London shifted to next day, missing night 1 check-in.',
    cause: 'International Airspace Congestion & Crew Rest Mandate',
    impactMinutes: 540,
    recommendedTier: 'PLATINUM'
  },
  {
    id: 'scen_04',
    title: '⚠️ Runaway Delay Cascade - LAX to JFK',
    type: 'SEVERE_DELAY' as const,
    severity: 'MEDIUM' as const,
    flightNumber: 'B6 624',
    location: 'LAX (Los Angeles)',
    description: 'JetBlue flight delayed by 210 minutes. Late night arrival projected at JFK (23:00 EST) after transit options close.',
    cause: 'Downstream Ground Handling Shortage',
    impactMinutes: 210,
    recommendedTier: 'GOLD'
  }
];

export const INITIAL_ANALYTICS: AnalyticsStats = {
  totalDisruptionsDetected: 1482,
  avgDetectionSpeedMs: 1240,
  autoRebookSuccessRate: 98.6,
  totalHoursSaved: 5410,
  insuranceClaimsProcessed: 382000,
  totalVouchersIssuedValue: 124500
};
