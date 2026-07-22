export type CardTier = 'CENTURION' | 'PLATINUM' | 'GOLD';

export interface PolicyRules {
  maxAutoRebookBudget: number;
  autoUpgradeAllowed: boolean;
  minConnectionTimeMinutes: number;
  hotelPerDiemLimit: number;
  mealVoucherPerDiem: number;
  loungeAccessIncluded: boolean;
  preferredAirlines: string[];
}

export interface MemberProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  cardTier: CardTier;
  avatar: string;
  policy: PolicyRules;
}

export type FlightStatus = 'ON_TIME' | 'DELAYED' | 'CANCELED' | 'AUTO_REBOOKED';

export interface FlightLeg {
  id: string;
  flightNumber: string;
  airline: string;
  airlineCode: string;
  departureAirport: { code: string; name: string; city: string };
  arrivalAirport: { code: string; name: string; city: string };
  departureTime: string; // ISO or display format
  arrivalTime: string;
  status: FlightStatus;
  delayMinutes: number;
  gate: string;
  terminal: string;
  seat: string;
  cabinClass: 'First' | 'Business' | 'Premium Economy' | 'Economy';
  aircraft: string;
}

export interface HotelBooking {
  id: string;
  hotelName: string;
  city: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  confirmationCode: string;
  status: 'CONFIRMED' | 'EXTENDED' | 'REBOOKED' | 'CANCELLED';
  nightlyRate: number;
  rating: number;
}

export interface TransferBooking {
  id: string;
  provider: 'Uber Black' | 'Lyft Premium' | 'Airport Shuttle' | 'Private Chauffeur';
  pickupLocation: string;
  dropoffLocation: string;
  status: 'SCHEDULED' | 'DISPATCHED' | 'COMPLETED';
  voucherCode: string;
  estimatedCost: number;
}

export interface Itinerary {
  id: string;
  title: string;
  memberId: string;
  legs: FlightLeg[];
  hotelBookings: HotelBooking[];
  transfers: TransferBooking[];
  activeLegIndex: number;
  overallStatus: 'NORMAL' | 'DISRUPTED' | 'REBOOKED_SUCCESSFULLY';
}

export type DisruptionType = 'CANCELLATION' | 'MISSED_CONNECTION' | 'SEVERE_DELAY' | 'HOTEL_OVERBOOKED';

export interface DisruptionEvent {
  id: string;
  itineraryId: string;
  flightNumber: string;
  type: DisruptionType;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  description: string;
  timestamp: string;
  location: string;
  impactMinutes: number;
  cause: string;
}

export interface AgentStep {
  id: string;
  agentName: 'Detector Agent' | 'Policy Validator' | 'Inventory & Route Engine' | 'Hotel Concierge' | 'Voucher Engine' | 'Member Communicator';
  action: string;
  details: string;
  timestamp: string;
  status: 'completed' | 'in_progress' | 'failed';
}

export interface RebookingOption {
  id: string;
  title: string;
  airline: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  cabinClass: 'First' | 'Business' | 'Premium Economy' | 'Economy';
  stops: number;
  stopCity?: string;
  layoverTime?: string;
  priceDiff: number;
  policyCompliant: boolean;
  policyNotes: string;
  recommended: boolean;
  seatsAvailable: number;
}

export interface Voucher {
  id: string;
  type: 'LOUNGE_PASS' | 'MEAL_CREDIT' | 'GROUND_TRANSFER' | 'HOTEL_STAY' | 'INSURANCE_CLAIM';
  title: string;
  amount: number;
  code: string;
  qrValue: string;
  expiryDate: string;
  status: 'ACTIVE' | 'REDEEMED';
  description: string;
  merchant: string;
}

export interface DisruptionResolution {
  id: string;
  disruptionId: string;
  timestamp: string;
  agentThoughtTrace: AgentStep[];
  selectedOption: RebookingOption;
  hotelAction: string;
  vouchersIssued: Voucher[];
  memberNotification: {
    sms: string;
    pushTitle: string;
    pushBody: string;
    emailSubject: string;
  };
  totalCostCovered: number;
  detectionSpeedMs: number;
  autoApproved: boolean;
  reasoningSummary: string;
}

export interface AnalyticsStats {
  totalDisruptionsDetected: number;
  avgDetectionSpeedMs: number;
  autoRebookSuccessRate: number;
  totalHoursSaved: number;
  insuranceClaimsProcessed: number;
  totalVouchersIssuedValue: number;
}
