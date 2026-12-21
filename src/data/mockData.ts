export type VehicleCategoryId = 'bike' | 'auto' | 'car' | 'mini-truck';
export type PickupType = 'On-route' | 'Main-road' | 'House-location';

export interface VehicleListing {
  id: string;
  category: VehicleCategoryId;
  categoryLabel: string;
  model: string;
  regNumber: string;
  driverName: string;
  driverRating: number;
  driverVerified: boolean;
  driverAvatar: string;
  from: string;
  to: string;
  routeStops: string[];
  pickupType: PickupType;
  seatsAvailable: number;
  totalSeats: number;
  goodsCapacityKg?: number;
  fare: number;
  fareUnit: 'seat' | 'Estimated Load Fare';
  pickupDistanceKm: number;
  etaMin: number;
  totalDistanceKm: number;
  durationMin: number;
}

export interface RideBooking {
  id: string;
  date: string;
  time: string;
  category: VehicleCategoryId;
  categoryLabel: string;
  from: string;
  to: string;
  pickupType: PickupType;
  seats: number;
  fare: number;
  driverName: string;
  driverRating: number;
  driverAvatar: string;
  regNumber: string;
  etaMin?: number;
  status: 'Active' | 'Completed' | 'Cancelled';
  statusBadge?: string;
  paymentMethod: string;
  otp?: string;
}

export interface WalletTransaction {
  id: string;
  title: string;
  date: string;
  refId: string;
  amount: number;
  type: 'added' | 'payment' | 'refund';
  status: 'Success' | 'Pending';
  iconType: 'plus' | 'auto' | 'car' | 'bike' | 'refund';
}

export interface DriverRequest {
  id: string;
  passengerName: string;
  passengerAvatar: string;
  passengerRating: number;
  requestedAgo: string;
  from: string;
  to: string;
  seats: number;
  pickupType: PickupType;
  pickupDistanceKm: number;
  earnings: number;
  paymentMethod: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  goodsNote?: string;
}

export interface CouponItem {
  code: string;
  title: string;
  desc: string;
  discountType: 'percent' | 'flat';
  value: number;
  maxDiscount: number;
  minBooking: number;
  expiry: string;
}

export const CITIES = ['Hyderabad', 'Bengaluru', 'Chennai', 'Pune', 'Mumbai', 'Vijayawada'];

export const INITIAL_VEHICLES: VehicleListing[] = [
  {
    id: 'v-auto-1',
    category: 'auto',
    categoryLabel: 'Auto',
    model: 'Bajaj RE Compact',
    regNumber: 'TS 09 XX 4821',
    driverName: 'Ravi Kumar',
    driverRating: 4.8,
    driverVerified: true,
    driverAvatar: 'ravi',
    from: 'Banjara Hills',
    to: 'Gachibowli',
    routeStops: ['Banjara Hills', 'Jubilee Hills', 'Madhapur', 'Gachibowli'],
    pickupType: 'On-route',
    seatsAvailable: 3,
    totalSeats: 3,
    fare: 120,
    fareUnit: 'seat',
    pickupDistanceKm: 0.8,
    etaMin: 6,
    totalDistanceKm: 14,
    durationMin: 35,
  },
  {
    id: 'v-car-1',
    category: 'car',
    categoryLabel: 'Car',
    model: 'Maruti Dzire VXi',
    regNumber: 'TS 07 UB 2190',
    driverName: 'Suresh',
    driverRating: 4.7,
    driverVerified: true,
    driverAvatar: 'suresh',
    from: 'Banjara Hills',
    to: 'Gachibowli',
    routeStops: ['Banjara Hills', 'Panjagutta', 'Hitech City', 'Gachibowli'],
    pickupType: 'Main-road',
    seatsAvailable: 2,
    totalSeats: 4,
    fare: 180,
    fareUnit: 'seat',
    pickupDistanceKm: 1.2,
    etaMin: 8,
    totalDistanceKm: 14,
    durationMin: 28,
  },
  {
    id: 'v-bike-1',
    category: 'bike',
    categoryLabel: 'Bike',
    model: 'Honda Hornet 2.0',
    regNumber: 'TS 08 EK 7743',
    driverName: 'Arjun',
    driverRating: 4.6,
    driverVerified: true,
    driverAvatar: 'arjun',
    from: 'Banjara Hills',
    to: 'Gachibowli',
    routeStops: ['Banjara Hills', 'Film Nagar', 'Gachibowli'],
    pickupType: 'On-route',
    seatsAvailable: 1,
    totalSeats: 1,
    fare: 75,
    fareUnit: 'seat',
    pickupDistanceKm: 0.9,
    etaMin: 4,
    totalDistanceKm: 14,
    durationMin: 22,
  },
  {
    id: 'v-truck-1',
    category: 'mini-truck',
    categoryLabel: 'Mini Truck',
    model: 'Mahindra Jeeto Plus',
    regNumber: 'TS 10 TR 9034',
    driverName: 'Ramesh',
    driverRating: 4.8,
    driverVerified: true,
    driverAvatar: 'ramesh',
    from: 'Banjara Hills',
    to: 'Gachibowli',
    routeStops: ['Banjara Hills', 'KBR Park', 'Jubilee Hills', 'Gachibowli'],
    pickupType: 'On-route',
    seatsAvailable: 1,
    totalSeats: 2,
    goodsCapacityKg: 200,
    fare: 450,
    fareUnit: 'Estimated Load Fare',
    pickupDistanceKm: 1.5,
    etaMin: 12,
    totalDistanceKm: 14,
    durationMin: 40,
  },
];

export const INITIAL_RIDES: RideBooking[] = [
  {
    id: 'GS-10425',
    date: 'Jan 28, 2025',
    time: '10:20 AM',
    category: 'auto',
    categoryLabel: 'Auto',
    from: 'Banjara Hills',
    to: 'Gachibowli',
    pickupType: 'On-route',
    seats: 1,
    fare: 120,
    driverName: 'Ravi Kumar',
    driverRating: 4.8,
    driverAvatar: 'ravi',
    regNumber: 'TS 09 XX 4821',
    etaMin: 6,
    status: 'Active',
    statusBadge: 'Driver Arriving',
    paymentMethod: 'GoShare Wallet',
    otp: '4829',
  },
  {
    id: 'GS-10398',
    date: 'Jan 24, 2025',
    time: '8:30 AM',
    category: 'car',
    categoryLabel: 'Car',
    from: 'Banjara Hills',
    to: 'Hitech City',
    pickupType: 'Main-road',
    seats: 1,
    fare: 280,
    driverName: 'Suresh',
    driverRating: 4.7,
    driverAvatar: 'suresh',
    regNumber: 'TS 07 UB 2190',
    status: 'Completed',
    paymentMethod: 'UPI',
  },
  {
    id: 'GS-10351',
    date: 'Jan 21, 2025',
    time: '6:15 PM',
    category: 'bike',
    categoryLabel: 'Bike',
    from: 'Gachibowli',
    to: 'Madhapur',
    pickupType: 'On-route',
    seats: 1,
    fare: 80,
    driverName: 'Arjun',
    driverRating: 4.6,
    driverAvatar: 'arjun',
    regNumber: 'TS 08 EK 7743',
    status: 'Completed',
    paymentMethod: 'GoShare Wallet',
  },
  {
    id: 'GS-10312',
    date: 'Jan 20, 2025',
    time: '11:00 AM',
    category: 'mini-truck',
    categoryLabel: 'Mini Truck',
    from: 'Banjara Hills',
    to: 'Kondapur',
    pickupType: 'House-location',
    seats: 1,
    fare: 450,
    driverName: 'Ramesh',
    driverRating: 4.8,
    driverAvatar: 'ramesh',
    regNumber: 'TS 10 TR 9034',
    status: 'Cancelled',
    paymentMethod: 'UPI',
  },
  {
    id: 'GS-10288',
    date: 'Jan 18, 2025',
    time: '9:10 AM',
    category: 'auto',
    categoryLabel: 'Auto',
    from: 'Jubilee Hills',
    to: 'Gachibowli',
    pickupType: 'On-route',
    seats: 2,
    fare: 210,
    driverName: 'Ravi Kumar',
    driverRating: 4.8,
    driverAvatar: 'ravi',
    regNumber: 'TS 09 XX 4821',
    status: 'Completed',
    paymentMethod: 'Cash',
  },
  {
    id: 'GS-10240',
    date: 'Jan 15, 2025',
    time: '5:40 PM',
    category: 'car',
    categoryLabel: 'Car',
    from: 'Madhapur',
    to: 'Banjara Hills',
    pickupType: 'Main-road',
    seats: 1,
    fare: 190,
    driverName: 'Suresh',
    driverRating: 4.7,
    driverAvatar: 'suresh',
    regNumber: 'TS 07 UB 2190',
    status: 'Completed',
    paymentMethod: 'GoShare Wallet',
  },
];

export const INITIAL_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 't1',
    title: 'Money Added',
    date: 'Jan 28, 2025, 09:40 AM',
    refId: 'TXN ID: WAL548921',
    amount: 500,
    type: 'added',
    status: 'Success',
    iconType: 'plus',
  },
  {
    id: 't2',
    title: 'Auto Ride Payment',
    date: 'Jan 27, 2025, 06:15 PM',
    refId: 'Booking ID: GS782346',
    amount: -120,
    type: 'payment',
    status: 'Success',
    iconType: 'auto',
  },
  {
    id: 't3',
    title: 'Money Added',
    date: 'Jan 26, 2025, 11:20 AM',
    refId: 'TXN ID: WAL548207',
    amount: 1000,
    type: 'added',
    status: 'Success',
    iconType: 'plus',
  },
  {
    id: 't4',
    title: 'Car Ride Payment',
    date: 'Jan 25, 2025, 08:05 PM',
    refId: 'Booking ID: GS775908',
    amount: -280,
    type: 'payment',
    status: 'Success',
    iconType: 'car',
  },
  {
    id: 't5',
    title: 'Bike Ride Payment',
    date: 'Jan 24, 2025, 05:50 PM',
    refId: 'Booking ID: GS773665',
    amount: -250,
    type: 'payment',
    status: 'Success',
    iconType: 'bike',
  },
];

export const INITIAL_DRIVER_REQUESTS: DriverRequest[] = [
  {
    id: 'req-1',
    passengerName: 'Priya S.',
    passengerAvatar: 'priya',
    passengerRating: 4.9,
    requestedAgo: 'Requested 2 min ago',
    from: 'Banjara Hills',
    to: 'Gachibowli',
    seats: 1,
    pickupType: 'On-route',
    pickupDistanceKm: 0.8,
    earnings: 102,
    paymentMethod: 'GoShare Wallet',
    status: 'Pending',
  },
  {
    id: 'req-2',
    passengerName: 'Arjun M.',
    passengerAvatar: 'arjun',
    passengerRating: 4.7,
    requestedAgo: 'Requested 5 min ago',
    from: 'Jubilee Hills',
    to: 'Gachibowli',
    seats: 2,
    pickupType: 'Main-road',
    pickupDistanceKm: 1.4,
    earnings: 204,
    paymentMethod: 'UPI',
    status: 'Pending',
  },
  {
    id: 'req-3',
    passengerName: 'Neha R.',
    passengerAvatar: 'neha',
    passengerRating: 4.8,
    requestedAgo: 'Requested 8 min ago',
    from: 'Banjara Hills',
    to: 'Madhapur',
    seats: 1,
    pickupType: 'House-location',
    pickupDistanceKm: 2.1,
    earnings: 125,
    paymentMethod: 'Cash',
    status: 'Pending',
  },
  {
    id: 'req-4',
    passengerName: 'Karthik V.',
    passengerAvatar: 'suresh',
    passengerRating: 4.8,
    requestedAgo: 'Accepted 18 min ago',
    from: 'Banjara Hills',
    to: 'Gachibowli',
    seats: 1,
    pickupType: 'On-route',
    pickupDistanceKm: 0.5,
    earnings: 102,
    paymentMethod: 'UPI',
    status: 'Accepted',
  },
  {
    id: 'req-5',
    passengerName: 'Vikram D.',
    passengerAvatar: 'ramesh',
    passengerRating: 4.5,
    requestedAgo: 'Rejected 25 min ago',
    from: 'Panjagutta',
    to: 'Kondapur',
    seats: 2,
    pickupType: 'House-location',
    pickupDistanceKm: 4.2,
    earnings: 190,
    paymentMethod: 'Cash',
    status: 'Rejected',
  },
];

export const COUPONS: CouponItem[] = [
  {
    code: 'GET15',
    title: '15% off up to ₹50',
    desc: 'Valid on all shared Auto & Car rides across Hyderabad',
    discountType: 'percent',
    value: 15,
    maxDiscount: 50,
    minBooking: 80,
    expiry: 'Feb 28, 2025',
  },
  {
    code: 'SHARE30',
    title: 'Flat ₹30 off',
    desc: 'Save flat ₹30 on your next route-matched booking',
    discountType: 'flat',
    value: 30,
    maxDiscount: 30,
    minBooking: 120,
    expiry: 'Mar 15, 2025',
  },
  {
    code: 'CARGO50',
    title: 'Flat ₹50 off Goods',
    desc: 'Applicable on Mini Truck & Goods capacity bookings',
    discountType: 'flat',
    value: 50,
    maxDiscount: 50,
    minBooking: 300,
    expiry: 'Mar 31, 2025',
  },
];

export const WEEKLY_EARNINGS = [
  { day: 'Mon', amount: 950, color: '#7029C9' },
  { day: 'Tue', amount: 1180, color: '#16B83E' },
  { day: 'Wed', amount: 1020, color: '#7029C9' },
  { day: 'Thu', amount: 1450, color: '#16B83E' },
  { day: 'Fri', amount: 1120, color: '#7029C9' },
  { day: 'Sat', amount: 1320, color: '#16B83E' },
  { day: 'Sun', amount: 810, color: '#7029C9' },
];
