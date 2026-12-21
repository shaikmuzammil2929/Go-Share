import React from 'react';
import {
  MapPin,
  LocateFixed,
  ArrowUpDown,
  Send,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  CalendarDays,
  Clock,
  Wallet,
  Armchair,
  Coins,
  Pause,
  Play,
  Square,
  Pencil,
  Plus,
  Route as RouteIcon,
  ShieldCheck,
  FileText,
  Landmark,
  Star,
  Bell,
  HelpCircle,
  LogOut,
  ArrowLeftRight,
  User,
  Navigation,
  Home as HomeIcon,
} from 'lucide-react';
import { AvatarBadge, VehicleIllustration, WalletGraphic } from '../components/Graphics';
import {
  DriverRequest,
  PickupType,
  VehicleCategoryId,
  WEEKLY_EARNINGS,
} from '../data/mockData';

/* ─── 1. DRIVER HOME DASHBOARD ─── */
export const DriverHomeScreen: React.FC<{
  isOnline: boolean;
  onToggleOnline: (val: boolean) => void;
  activeRoute: {
    from: string;
    to: string;
    vehicle: VehicleCategoryId;
    seats: number;
    status: 'Active' | 'Paused' | 'Ended';
  };
  onUpdateRoute: (from: string, to: string, vehicle: VehicleCategoryId, seats: number) => void;
  requests: DriverRequest[];
  onAcceptRequest: (id: string) => void;
  onRejectRequest: (id: string) => void;
  onViewAllRequests: () => void;
  onOpenActiveTrip: () => void;
}> = ({
  isOnline,
  onToggleOnline,
  activeRoute,
  onUpdateRoute,
  requests,
  onAcceptRequest,
  onRejectRequest,
  onViewAllRequests,
  onOpenActiveTrip,
}) => {
  const [from, setFrom] = React.useState(activeRoute.from + ', Hyderabad');
  const [to, setTo] = React.useState(activeRoute.to + ', Hyderabad');
  const [vehicle, setVehicle] = React.useState<VehicleCategoryId>(activeRoute.vehicle);
  const [seats, setSeats] = React.useState<number>(activeRoute.seats);

  const pendingReq = requests.find((r) => r.status === 'Pending');

  return (
    <div style={{ padding: '8px 14px 20px' }}>
      {/* Promo Banner */}
      <div
        style={{
          borderRadius: 18,
          background: 'linear-gradient(125deg, #4A0080 0%, #7B1FA2 55%, #310062 100%)',
          color: '#FFFFFF',
          padding: '15px 15px 12px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 20px rgba(74, 0, 128, 0.28)',
        }}
      >
        <img
          src="/images/goshare-hero-bg.png"
          alt="GoShare Driver Vehicles"
          style={{
            position: 'absolute',
            right: -12,
            bottom: -4,
            width: '56%',
            height: '92%',
            objectFit: 'cover',
            objectPosition: 'center bottom',
            opacity: 0.92,
            maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '58%' }}>
            <h2
              style={{
                fontSize: 19,
                fontWeight: 900,
                fontStyle: 'italic',
                lineHeight: 1.15,
                marginBottom: 8,
              }}
            >
              Drive Your Route.
              <br />
              Earn More.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11.5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={13} color="#65E619" />
                <span>Share Your Daily Route</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={13} color="#65E619" />
                <span>Get Ride Requests</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={13} color="#65E619" />
                <span>Earn for Every Seat</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Online / Offline Toggle */}
      <div
        style={{
          marginTop: 12,
          display: 'inline-grid',
          gridTemplateColumns: '1fr 1fr',
          background: '#EFEAF7',
          borderRadius: 999,
          padding: 3,
          width: 210,
        }}
      >
        <button
          onClick={() => onToggleOnline(true)}
          style={{
            padding: '7px 14px',
            borderRadius: 999,
            background: isOnline ? '#16B83E' : 'transparent',
            color: isOnline ? '#FFFFFF' : '#4A4160',
            fontWeight: 800,
            fontSize: 13.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: isOnline ? '#FFFFFF' : '#16B83E',
            }}
          />
          Online
        </button>
        <button
          onClick={() => onToggleOnline(false)}
          style={{
            padding: '7px 14px',
            borderRadius: 999,
            background: !isOnline ? '#6E6680' : 'transparent',
            color: !isOnline ? '#FFFFFF' : '#4A4160',
            fontWeight: 700,
            fontSize: 13.5,
          }}
        >
          Offline
        </button>
      </div>

      {/* 3 Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 10 }}>
        <div
          style={{
            background: '#EAF9EE',
            border: '1px solid #C6EED0',
            borderRadius: 14,
            padding: '10px 8px',
            display: 'flex',
            alignItems: 'center',
            gap: 7,
          }}
        >
          <Wallet size={20} color="#16B83E" />
          <div>
            <div style={{ fontSize: 10, color: '#475569', fontWeight: 600 }}>Today's Earnings</div>
            <div style={{ fontSize: 15, fontWeight: 900, color: '#7029C9' }}>₹1,250</div>
          </div>
        </div>

        <div
          style={{
            background: '#F4EEFC',
            border: '1px solid #E2D4F8',
            borderRadius: 14,
            padding: '10px 8px',
            display: 'flex',
            alignItems: 'center',
            gap: 7,
          }}
        >
          <CalendarDays size={20} color="#5B4B75" />
          <div>
            <div style={{ fontSize: 10, color: '#475569', fontWeight: 600 }}>Today's Trips</div>
            <div style={{ fontSize: 16, fontWeight: 900, color: '#1A1329' }}>8</div>
          </div>
        </div>

        <div
          style={{
            background: '#EAF9EE',
            border: '1px solid #C6EED0',
            borderRadius: 14,
            padding: '10px 8px',
            display: 'flex',
            alignItems: 'center',
            gap: 7,
          }}
        >
          <Armchair size={20} color="#16B83E" />
          <div>
            <div style={{ fontSize: 10, color: '#475569', fontWeight: 600 }}>Available Seats</div>
            <div style={{ fontSize: 16, fontWeight: 900, color: '#7029C9' }}>
              {activeRoute.seats}
            </div>
          </div>
        </div>
      </div>

      {/* Set Your Route */}
      <h3 style={{ fontSize: 16.5, fontWeight: 800, color: '#1A1329', marginTop: 14, marginBottom: 8 }}>
        Set Your Route
      </h3>
      <div className="gs-card" style={{ padding: 12 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            paddingBottom: 9,
            borderBottom: '1px solid #EFEAF7',
          }}
        >
          <MapPin size={20} color="#16B83E" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10.5, color: '#6E6680', fontWeight: 600 }}>Starting Location</div>
            <input
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              style={{ width: '100%', border: 'none', fontSize: 14, fontWeight: 800, color: '#1A1329' }}
            />
          </div>
          <button
            onClick={() => setFrom('Banjara Hills, Hyderabad')}
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              background: '#F4EEFC',
              color: '#7029C9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LocateFixed size={17} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            paddingTop: 9,
            paddingBottom: 10,
            borderBottom: '1px solid #EFEAF7',
          }}
        >
          <MapPin size={20} color="#7029C9" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10.5, color: '#6E6680', fontWeight: 600 }}>Destination</div>
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              style={{ width: '100%', border: 'none', fontSize: 14, fontWeight: 800, color: '#1A1329' }}
            />
          </div>
          <button
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              background: '#F4EEFC',
              color: '#7029C9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowUpDown size={17} />
          </button>
        </div>

        {/* Select Vehicle & Available Seats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 8, margin: '10px 0' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: '#FAF8FE',
              border: '1px solid #E8E1F4',
              borderRadius: 12,
              padding: '6px 8px',
            }}
          >
            <VehicleIllustration category={vehicle} width={44} height={32} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: '#6E6680' }}>Select Vehicle</div>
              <select
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value as VehicleCategoryId)}
                style={{
                  width: '100%',
                  border: 'none',
                  background: 'transparent',
                  fontWeight: 800,
                  fontSize: 13,
                }}
              >
                <option value="auto">Auto</option>
                <option value="car">Car</option>
                <option value="bike">Bike</option>
                <option value="mini-truck">Mini Truck</option>
              </select>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: '#FAF8FE',
              border: '1px solid #E8E1F4',
              borderRadius: 12,
              padding: '6px 10px',
            }}
          >
            <Armchair size={20} color="#5B4B75" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: '#6E6680' }}>Available Seats</div>
              <select
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                style={{
                  width: '100%',
                  border: 'none',
                  background: 'transparent',
                  fontWeight: 800,
                  fontSize: 13.5,
                }}
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={4}>4</option>
              </select>
            </div>
          </div>
        </div>

        <button
          className="gs-btn-green"
          style={{ width: '100%', padding: '12px 16px', fontSize: 15.5 }}
          onClick={() =>
            onUpdateRoute(from.split(',')[0].trim(), to.split(',')[0].trim(), vehicle, seats)
          }
        >
          <Send size={17} />
          <span>Publish Route</span>
          <ArrowRight size={17} />
        </button>
      </div>

      {/* Incoming Requests */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 14,
          marginBottom: 8,
        }}
      >
        <h3 style={{ fontSize: 16.5, fontWeight: 800, color: '#1A1329' }}>Incoming Requests</h3>
        <button
          onClick={onViewAllRequests}
          style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: 13, fontWeight: 700, color: '#7029C9' }}
        >
          View All <ChevronRight size={15} />
        </button>
      </div>

      {pendingReq && (
        <div
          className="gs-card"
          style={{ padding: 11, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}
        >
          <AvatarBadge name={pendingReq.passengerName} variant={pendingReq.passengerAvatar} size={46} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14.5, fontWeight: 800, color: '#1A1329' }}>
              {pendingReq.passengerName}
            </div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#241142', marginTop: 2 }}>
              {pendingReq.from} <span style={{ color: '#16B83E' }}>→</span> {pendingReq.to}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
              <span
                style={{
                  background: '#EAF9EE',
                  color: '#119831',
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: 6,
                }}
              >
                {pendingReq.seats} Seat
              </span>
              <span style={{ fontSize: 10.5, color: '#5D5470' }}>
                • {pendingReq.pickupType} Pickup
              </span>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginRight: 2 }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: '#7029C9' }}>
              ₹{pendingReq.earnings}
            </div>
            <div style={{ fontSize: 10, color: '#6E6680' }}>earnings</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <button
              className="gs-btn-green"
              style={{ padding: '6px 14px', fontSize: 12, borderRadius: 9 }}
              onClick={() => onAcceptRequest(pendingReq.id)}
            >
              Accept
            </button>
            <button
              className="gs-btn-purple-outline"
              style={{ padding: '5px 14px', fontSize: 12, borderRadius: 9 }}
              onClick={() => onRejectRequest(pendingReq.id)}
            >
              Reject
            </button>
          </div>
        </div>
      )}

      {/* My Active Route Bar */}
      <button
        onClick={onOpenActiveTrip}
        style={{
          width: '100%',
          background: '#EAF9EE',
          border: '1px solid #C6EED0',
          borderRadius: 14,
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          textAlign: 'left',
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: '#FFFFFF',
            color: '#475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <RouteIcon size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: '#1A1329' }}>My Active Route</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>
            {activeRoute.from} <span style={{ color: '#16B83E' }}>→</span> {activeRoute.to}
          </div>
        </div>
        <VehicleIllustration category={activeRoute.vehicle} width={52} height={36} />
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#1A1329' }}>
            Auto • <span style={{ color: '#16B83E' }}>{activeRoute.seats} Seats</span>
          </div>
          <div
            style={{
              marginTop: 2,
              background: '#D5F4DF',
              color: '#119831',
              fontSize: 10.5,
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: 99,
            }}
          >
            ● {activeRoute.status} (1h 42m left)
          </div>
        </div>
        <ChevronRight size={17} color="#16B83E" />
      </button>
    </div>
  );
};

/* ─── 2. DRIVER RIDE REQUESTS SCREEN ─── */
export const DriverRequestsScreen: React.FC<{
  requests: DriverRequest[];
  activeRoute: { from: string; to: string; seats: number };
  onAcceptRequest: (id: string) => void;
  onRejectRequest: (id: string) => void;
  onViewRoute: (req: DriverRequest) => void;
}> = ({ requests, activeRoute, onAcceptRequest, onRejectRequest, onViewRoute }) => {
  const [tab, setTab] = React.useState<'All' | 'Pending' | 'Accepted' | 'Rejected'>('Pending');

  const counts = {
    All: requests.length,
    Pending: requests.filter((r) => r.status === 'Pending').length,
    Accepted: requests.filter((r) => r.status === 'Accepted').length,
    Rejected: requests.filter((r) => r.status === 'Rejected').length,
  };

  const filtered = requests.filter((r) => tab === 'All' || r.status === tab);

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329' }}>Ride Requests</h1>
      <p style={{ fontSize: 12.5, color: '#5D5470', marginBottom: 10 }}>
        Requests matching your active route
      </p>

      {/* Active Route Bar */}
      <div
        style={{
          background: '#EAF9EE',
          border: '1px solid #C6EED0',
          borderRadius: 14,
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <RouteIcon size={22} color="#475569" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: '#1A1329' }}>Active Route</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#334155' }}>
            {activeRoute.from} <span style={{ color: '#16B83E' }}>→</span> {activeRoute.to}
          </div>
        </div>
        <VehicleIllustration category="auto" width={54} height={38} />
        <div style={{ fontSize: 12, fontWeight: 800, color: '#119831' }}>
          Auto • {activeRoute.seats} seats available
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 7, overflowX: 'auto', marginBottom: 12 }}>
        {(['All', 'Pending', 'Accepted', 'Rejected'] as const).map((t) => (
          <button
            key={t}
            className={`gs-pill ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t} ({counts[t]})
          </button>
        ))}
      </div>

      {/* Request Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map((req) => (
          <div key={req.id} className="gs-card" style={{ padding: 12 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <AvatarBadge name={req.passengerName} variant={req.passengerAvatar} size={50} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: '#1A1329' }}>
                  {req.passengerName}
                </div>
                <div style={{ fontSize: 11, color: '#6E6680', marginBottom: 4 }}>
                  {req.requestedAgo}
                </div>

                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#1A1329' }}>
                  {req.from} <span style={{ color: '#16B83E' }}>→</span> {req.to}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 5 }}>
                  <span
                    style={{
                      background: '#EAF9EE',
                      color: '#119831',
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: 6,
                    }}
                  >
                    {req.seats} {req.seats === 1 ? 'Seat' : 'Seats'}
                  </span>
                  <span style={{ fontSize: 11, color: '#5D5470' }}>
                    • {req.pickupType} Pickup
                  </span>
                </div>

                <div style={{ fontSize: 11, color: '#5D5470', marginTop: 4 }}>
                  📍 <strong>{req.pickupDistanceKm} km</strong> (approx. pickup distance)
                </div>

                <button
                  onClick={() => onViewRoute(req)}
                  style={{
                    marginTop: 6,
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#7029C9',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <RouteIcon size={14} /> View Route &gt;
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  minWidth: 88,
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 20, fontWeight: 900, color: '#7029C9', lineHeight: 1 }}>
                    ₹{req.earnings}
                  </div>
                  <div style={{ fontSize: 11, color: '#6E6680' }}>earnings</div>
                </div>

                {req.status === 'Pending' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
                    <button
                      className="gs-btn-green"
                      style={{ padding: '7px 10px', fontSize: 12.5, borderRadius: 10 }}
                      onClick={() => onAcceptRequest(req.id)}
                    >
                      Accept
                    </button>
                    <button
                      className="gs-btn-purple-outline"
                      style={{ padding: '6px 10px', fontSize: 12.5, borderRadius: 10 }}
                      onClick={() => onRejectRequest(req.id)}
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <span
                    style={{
                      padding: '5px 10px',
                      borderRadius: 99,
                      fontSize: 11.5,
                      fontWeight: 800,
                      background: req.status === 'Accepted' ? '#EAF9EE' : '#FFEBEE',
                      color: req.status === 'Accepted' ? '#119831' : '#E53935',
                    }}
                  >
                    {req.status}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── 3. DRIVER MY ROUTE SCREEN ─── */
export const DriverMyRouteScreen: React.FC<{
  activeRoute: {
    from: string;
    to: string;
    vehicle: VehicleCategoryId;
    seats: number;
    status: 'Active' | 'Paused' | 'Ended';
  };
  onPublishRoute: (from: string, to: string, vehicle: VehicleCategoryId, seats: number) => void;
  onPauseToggle: () => void;
  onEndRoute: () => void;
}> = ({ activeRoute, onPublishRoute, onPauseToggle, onEndRoute }) => {
  const [from, setFrom] = React.useState(activeRoute.from);
  const [to, setTo] = React.useState(activeRoute.to);
  const [date, setDate] = React.useState('Today, 28 Jan');
  const [time, setTime] = React.useState('10:45 AM');
  const [vehicle, setVehicle] = React.useState<VehicleCategoryId>(activeRoute.vehicle);
  const [seats, setSeats] = React.useState(activeRoute.seats);
  const [detour, setDetour] = React.useState('3 km');
  const [pickupType, setPickupType] = React.useState<PickupType>('On-route');

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329' }}>My Route</h1>
      <p style={{ fontSize: 12.5, color: '#5D5470', marginBottom: 10 }}>
        Publish and manage your travel route
      </p>

      {/* Active Route Summary Card */}
      <div
        style={{
          background: '#EAF9EE',
          border: '1px solid #C6EED0',
          borderRadius: 16,
          padding: 11,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>Active Route</span>
            <span
              style={{
                background: activeRoute.status === 'Active' ? '#16B83E' : '#F59E0B',
                color: '#FFFFFF',
                fontSize: 10.5,
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: 99,
              }}
            >
              {activeRoute.status}
            </span>
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 3 }}>
            {activeRoute.from} <span style={{ color: '#16B83E' }}>→</span> {activeRoute.to}
          </div>
          <div style={{ fontSize: 11, color: '#119831', fontWeight: 700, marginTop: 3 }}>
            ● {activeRoute.seats} available seats • 2 confirmed bookings
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button
            className="gs-btn-purple-outline"
            style={{ padding: '5px 12px', fontSize: 12, borderRadius: 9 }}
            onClick={() => setFrom(activeRoute.from)}
          >
            <Pencil size={12} /> Edit
          </button>
          <button
            onClick={onPauseToggle}
            style={{
              background: '#7029C9',
              color: '#FFFFFF',
              padding: '5px 12px',
              fontSize: 12,
              fontWeight: 700,
              borderRadius: 9,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            {activeRoute.status === 'Active' ? <Pause size={12} /> : <Play size={12} />}
            {activeRoute.status === 'Active' ? 'Pause' : 'Resume'}
          </button>
        </div>
      </div>

      {/* Route Preview Map Card */}
      <div
        className="gs-card"
        style={{
          overflow: 'hidden',
          marginBottom: 12,
          position: 'relative',
          background: '#EFF5F0',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '8px 10px 0',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <span
            style={{
              background: '#FFFFFF',
              color: '#7029C9',
              fontSize: 11.5,
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: 99,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <RouteIcon size={13} /> Route Preview
          </span>
          <span
            style={{
              background: '#FFFFFF',
              color: '#1A1329',
              fontSize: 11.5,
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: 99,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
          >
            14 km • <span style={{ color: '#16B83E' }}>35 min</span>
          </span>
        </div>

        <svg viewBox="0 0 380 120" width="100%" style={{ display: 'block', marginTop: -8 }}>
          {/* Stylized map streets */}
          <path d="M0 30 L380 55 M0 85 L380 70 M90 0 L110 120 M240 0 L220 120" stroke="#DCE5DE" strokeWidth="5" />
          <path d="M40 0 L65 120 M310 0 L295 120" stroke="#E5ECE6" strokeWidth="3" />
          {/* Green + Purple Route Line */}
          <path
            d="M80 65 Q115 80 140 58"
            stroke="#16B83E"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M140 58 Q185 38 235 60 T315 58"
            stroke="#7029C9"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Markers */}
          <circle cx="80" cy="65" r="8" fill="#16B83E" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="185" cy="48" r="5" fill="#FFFFFF" stroke="#7029C9" strokeWidth="2.5" />
          <circle cx="315" cy="58" r="8" fill="#7029C9" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Labels */}
          <rect x="40" y="79" width="84" height="20" rx="10" fill="#16B83E" />
          <text x="82" y="93" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
            {from}
          </text>
          <rect x="142" y="18" width="84" height="20" rx="10" fill="#FFFFFF" stroke="#DFD4F2" />
          <text x="184" y="32" textAnchor="middle" fill="#1A1329" fontSize="10" fontWeight="700">
            Jubilee Hills
          </text>
          <rect x="272" y="75" width="84" height="20" rx="10" fill="#7029C9" />
          <text x="314" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
            {to}
          </text>
        </svg>
      </div>

      {/* Create New Route Form */}
      <div className="gs-card" style={{ padding: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              background: '#7029C9',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Plus size={14} strokeWidth={3} />
          </span>
          <h3 style={{ fontSize: 15.5, fontWeight: 800 }}>Create New Route</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5D5470', marginBottom: 4 }}>
              Starting Location
            </div>
            <input
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5D5470', marginBottom: 4 }}>
              Destination
            </div>
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5D5470', marginBottom: 4 }}>Date</div>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontSize: 12.5,
                fontWeight: 700,
              }}
            />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5D5470', marginBottom: 4 }}>Time</div>
            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontSize: 12.5,
                fontWeight: 700,
              }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr 1fr', gap: 8, marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5D5470', marginBottom: 4 }}>
              Vehicle
            </div>
            <select
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value as VehicleCategoryId)}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontSize: 12.5,
                fontWeight: 700,
                background: '#FFFFFF',
              }}
            >
              <option value="auto">Auto</option>
              <option value="car">Car</option>
              <option value="bike">Bike</option>
              <option value="mini-truck">Mini Truck</option>
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5D5470', marginBottom: 4 }}>
              Available Seats
            </div>
            <select
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontSize: 12.5,
                fontWeight: 700,
                background: '#FFFFFF',
              }}
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#5D5470', marginBottom: 4 }}>
              Max Detour
            </div>
            <select
              value={detour}
              onChange={(e) => setDetour(e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontSize: 12.5,
                fontWeight: 700,
                background: '#FFFFFF',
              }}
            >
              <option value="2 km">2 km</option>
              <option value="3 km">3 km</option>
              <option value="5 km">5 km</option>
            </select>
          </div>
        </div>

        <div style={{ fontSize: 11.5, fontWeight: 700, color: '#5D5470', marginBottom: 6 }}>
          Pickup Type
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 12 }}>
          {(['On-route', 'Main-road', 'House-location'] as PickupType[]).map((pt) => {
            const active = pickupType === pt;
            return (
              <button
                key={pt}
                onClick={() => setPickupType(pt)}
                style={{
                  padding: '8px 6px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 700,
                  background: active ? '#7029C9' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#1A1329',
                  border: active ? '1px solid #7029C9' : '1px solid #DFD4F2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                {pt === 'On-route' ? (
                  <Navigation size={12} />
                ) : pt === 'Main-road' ? (
                  <RouteIcon size={12} />
                ) : (
                  <HomeIcon size={12} />
                )}
                {pt}
              </button>
            );
          })}
        </div>

        <button
          className="gs-btn-green"
          style={{ width: '100%', padding: '12px', fontSize: 15.5, marginBottom: 10 }}
          onClick={() => onPublishRoute(from, to, vehicle, seats)}
        >
          <RouteIcon size={18} />
          <span>Publish Route</span>
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            className="gs-btn-purple-outline"
            style={{ padding: '9px', fontSize: 13 }}
            onClick={onPauseToggle}
          >
            <Pause size={14} /> {activeRoute.status === 'Active' ? 'Pause Route' : 'Resume Route'}
          </button>
          <button
            className="gs-btn-purple-outline"
            style={{ padding: '9px', fontSize: 13 }}
            onClick={onEndRoute}
          >
            <Square size={14} /> End Route
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─── 4. DRIVER MY EARNINGS SCREEN ─── */
export const DriverEarningsScreen: React.FC<{
  availableBalance: number;
  onWithdraw: (amount: number) => void;
  onOpenWithdrawalHistory: () => void;
  onOpenTransactions: () => void;
}> = ({ availableBalance, onWithdraw, onOpenWithdrawalHistory, onOpenTransactions }) => {
  const [period, setPeriod] = React.useState<'Today' | 'This Week' | 'This Month' | 'All Time'>('Today');
  const [withdrawModal, setWithdrawModal] = React.useState(false);
  const [withdrawAmt, setWithdrawAmt] = React.useState('1500');

  const maxBar = Math.max(...WEEKLY_EARNINGS.map((d) => d.amount));

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329' }}>My Earnings</h1>
      <p style={{ fontSize: 12.5, color: '#5D5470', marginBottom: 10 }}>
        Track your earnings, withdrawals and transaction history
      </p>

      {/* Purple Balance Card */}
      <div
        style={{
          borderRadius: 18,
          background: 'linear-gradient(135deg, #5414AE 0%, #7029C9 65%, #8C3FF5 100%)',
          color: '#FFFFFF',
          padding: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          boxShadow: '0 8px 20px rgba(112, 41, 201, 0.25)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <WalletGraphic size={50} />
          <div>
            <div style={{ fontSize: 12, opacity: 0.9 }}>Available Balance</div>
            <div style={{ fontSize: 26, fontWeight: 900 }}>
              ₹{availableBalance.toLocaleString('en-IN')}.00
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button
            className="gs-btn-green"
            style={{ padding: '7px 12px', fontSize: 12, borderRadius: 999 }}
            onClick={() => setWithdrawModal(true)}
          >
            Withdraw Money
          </button>
          <button
            onClick={onOpenWithdrawalHistory}
            style={{
              padding: '6px 12px',
              fontSize: 11.5,
              fontWeight: 700,
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.6)',
              color: '#FFFFFF',
              background: 'rgba(255,255,255,0.12)',
            }}
          >
            Withdrawal History
          </button>
        </div>
      </div>

      {/* Period Filter Pills */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, margin: '12px 0' }}>
        {(['Today', 'This Week', 'This Month', 'All Time'] as const).map((p) => (
          <button
            key={p}
            className={`gs-pill ${period === p ? 'active' : ''}`}
            style={{ padding: '6px 4px', fontSize: 11.5, textAlign: 'center' }}
            onClick={() => setPeriod(p)}
          >
            {p}
          </button>
        ))}
      </div>

      {/* 4 Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        <div
          style={{
            background: '#EAF9EE',
            border: '1px solid #C6EED0',
            borderRadius: 14,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Wallet size={22} color="#16B83E" />
          <div>
            <div style={{ fontSize: 11, color: '#475569' }}>Today's Earnings</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#1A1329' }}>₹1,250</div>
          </div>
        </div>

        <div
          style={{
            background: '#F4EEFC',
            border: '1px solid #E2D4F8',
            borderRadius: 14,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <CalendarDays size={22} color="#7029C9" />
          <div>
            <div style={{ fontSize: 11, color: '#475569' }}>Trips Completed</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#1A1329' }}>8</div>
          </div>
        </div>

        <div
          style={{
            background: '#F4EEFC',
            border: '1px solid #E2D4F8',
            borderRadius: 14,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Coins size={22} color="#7029C9" />
          <div>
            <div style={{ fontSize: 11, color: '#475569' }}>Commission</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#1A1329' }}>₹220</div>
          </div>
        </div>

        <div
          style={{
            background: '#EAF9EE',
            border: '1px solid #C6EED0',
            borderRadius: 14,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Clock size={22} color="#16B83E" />
          <div>
            <div style={{ fontSize: 11, color: '#475569' }}>Pending Settlement</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#1A1329' }}>₹450</div>
          </div>
        </div>
      </div>

      {/* Earnings Overview Chart */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#1A1329' }}>Earnings Overview</h3>
        <span
          style={{
            background: '#EAF9EE',
            color: '#119831',
            fontSize: 11.5,
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: 99,
          }}
        >
          Weekly Earnings: ₹7,850
        </span>
      </div>

      <div className="gs-card" style={{ padding: '14px 12px 10px', marginBottom: 14 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 8,
            alignItems: 'end',
            height: 118,
          }}
        >
          {WEEKLY_EARNINGS.map((d) => {
            const h = Math.round((d.amount / maxBar) * 78);
            return (
              <div
                key={d.day}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  height: '100%',
                }}
              >
                <div style={{ fontSize: 10, fontWeight: 700, color: '#1A1329', marginBottom: 3 }}>
                  ₹{d.amount}
                </div>
                <div
                  style={{
                    width: '100%',
                    height: h,
                    borderRadius: '6px 6px 2px 2px',
                    background: d.color,
                  }}
                />
                <div style={{ fontSize: 11, fontWeight: 600, color: '#5D5470', marginTop: 4 }}>
                  {d.day}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Earnings */}
      <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#1A1329', marginBottom: 8 }}>
        Recent Earnings
      </h3>
      <div className="gs-card" style={{ overflow: 'hidden' }}>
        {[
          { name: 'Priya S.', from: 'Banjara Hills', to: 'Gachibowli', meta: 'Today, 28 Jan', amt: 102 },
          { name: 'Arjun M.', from: 'Jubilee Hills', to: 'Gachibowli', meta: 'UPI •••• 4287', amt: 204 },
          { name: 'Neha R.', from: 'Banjara Hills', to: 'Madhapur', meta: 'UPI •••• 7761', amt: 125 },
        ].map((item, idx) => (
          <div
            key={item.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderBottom: idx < 2 ? '1px solid #EFEAF7' : 'none',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: '#F4EEFC',
                color: '#7029C9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <User size={16} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 800 }}>{item.name}</div>
              <div style={{ fontSize: 11, color: '#5D5470' }}>
                {item.from} <span style={{ color: '#16B83E' }}>→</span> {item.to}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <span
                style={{
                  background: '#EAF9EE',
                  color: '#119831',
                  fontSize: 10,
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 99,
                }}
              >
                Completed
              </span>
              <div style={{ fontSize: 10, color: '#6E6680', marginTop: 2 }}>{item.meta}</div>
            </div>
            <div style={{ fontSize: 15, fontWeight: 900, color: '#7029C9' }}>₹{item.amt}</div>
            <ChevronRight size={15} color="#7029C9" />
          </div>
        ))}
        <button
          onClick={onOpenTransactions}
          style={{
            width: '100%',
            padding: '10px',
            borderTop: '1px solid #EFEAF7',
            fontSize: 13,
            fontWeight: 800,
            color: '#7029C9',
          }}
        >
          View All Transactions →
        </button>
      </div>

      {/* Withdraw Modal */}
      {withdrawModal && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(26, 19, 41, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 50,
          }}
        >
          <div className="gs-card" style={{ width: '100%', padding: 18 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Withdraw to Bank</h3>
            <p style={{ fontSize: 12.5, color: '#6E6680', marginBottom: 12 }}>
              Available: <strong>₹{availableBalance.toLocaleString('en-IN')}</strong> • HDFC Bank •••• 3910
            </p>
            <input
              type="number"
              value={withdrawAmt}
              onChange={(e) => setWithdrawAmt(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 12,
                border: '1.5px solid #7029C9',
                fontSize: 18,
                fontWeight: 800,
                marginBottom: 14,
              }}
            />
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="gs-btn-purple-outline"
                style={{ flex: 1, padding: 10 }}
                onClick={() => setWithdrawModal(false)}
              >
                Cancel
              </button>
              <button
                className="gs-btn-green"
                style={{ flex: 1, padding: 10 }}
                onClick={() => {
                  const val = Math.min(availableBalance, Math.max(100, Number(withdrawAmt) || 500));
                  onWithdraw(val);
                  setWithdrawModal(false);
                }}
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── 5. DRIVER ACCOUNT SCREEN ─── */
export const DriverAccountScreen: React.FC<{
  onEditProfile: () => void;
  onManageVehicle: () => void;
  onNavigateSubpage: (page: string) => void;
  onSwitchToCustomer: () => void;
  onLogout: () => void;
}> = ({ onEditProfile, onManageVehicle, onNavigateSubpage, onSwitchToCustomer, onLogout }) => {
  const menuItems = [
    { id: 'personal-info', label: 'Personal Information', icon: <User size={18} color="#7029C9" /> },
    { id: 'driver-docs', label: 'My Documents & Verification', icon: <FileText size={18} color="#7029C9" /> },
    { id: 'bank-details', label: 'Bank Account Details', icon: <Landmark size={18} color="#7029C9" /> },
    { id: 'trip-history', label: 'Trip History', icon: <RouteIcon size={18} color="#7029C9" /> },
    { id: 'withdrawal-history', label: 'Withdrawal History', icon: <Wallet size={18} color="#7029C9" /> },
    { id: 'ratings', label: 'Ratings & Reviews', icon: <Star size={18} color="#7029C9" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} color="#7029C9" /> },
    { id: 'support', label: 'Help & Support', icon: <HelpCircle size={18} color="#7029C9" /> },
    { id: 'terms', label: 'Terms & Privacy', icon: <ShieldCheck size={18} color="#7029C9" /> },
  ];

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329', marginBottom: 10 }}>
        My Account
      </h1>

      {/* Driver Profile Card */}
      <div
        style={{
          borderRadius: 18,
          background: 'linear-gradient(135deg, #5414AE 0%, #7029C9 65%, #8C3FF5 100%)',
          color: '#FFFFFF',
          padding: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <AvatarBadge name="Ravi Kumar" variant="ravi" size={64} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 18, fontWeight: 800 }}>Ravi Kumar</span>
            <span
              style={{
                background: '#16B83E',
                color: '#FFFFFF',
                fontSize: 10.5,
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: 99,
              }}
            >
              ✓ Verified
            </span>
          </div>
          <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>Driver ID: GS-D-1024</div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              marginTop: 5,
              background: 'rgba(255,255,255,0.2)',
              padding: '2px 9px',
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            ★ 4.8
          </span>
        </div>

        <button
          onClick={onEditProfile}
          style={{
            padding: '7px 11px',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.65)',
            background: 'rgba(255,255,255,0.14)',
            color: '#FFFFFF',
            fontSize: 11.5,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Pencil size={12} /> Edit Profile
        </button>
      </div>

      {/* My Vehicle Card */}
      <div className="gs-card" style={{ padding: 12, marginBottom: 12 }}>
        <div style={{ fontSize: 14.5, fontWeight: 800, color: '#1A1329', marginBottom: 8 }}>
          My Vehicle
        </div>
        <div
          style={{
            background: '#EAF9EE',
            borderRadius: 14,
            padding: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <VehicleIllustration category="auto" width={72} height={50} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14.5, fontWeight: 800, color: '#1A1329' }}>Auto Rickshaw</div>
            <div
              style={{
                display: 'inline-block',
                background: '#FFFFFF',
                border: '1px solid #DFD4F2',
                borderRadius: 7,
                padding: '2px 8px',
                fontSize: 11.5,
                fontWeight: 800,
                color: '#7029C9',
                marginTop: 3,
              }}
            >
              TS 09 XX 4821
            </div>
            <div style={{ fontSize: 11.5, color: '#334155', marginTop: 4 }}>
              Passenger capacity: <strong>3</strong>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span
              style={{
                display: 'inline-block',
                background: '#16B83E',
                color: '#FFFFFF',
                fontSize: 11,
                fontWeight: 800,
                padding: '3px 9px',
                borderRadius: 99,
              }}
            >
              ✓ Verified
            </span>
            <div>
              <button
                onClick={onManageVehicle}
                style={{
                  marginTop: 8,
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#7029C9',
                }}
              >
                Manage Vehicle →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="gs-card" style={{ overflow: 'hidden', marginBottom: 12 }}>
        {menuItems.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => onNavigateSubpage(item.id)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '11px 14px',
              borderBottom: idx < menuItems.length - 1 ? '1px solid #EFEAF7' : 'none',
              background: '#FFFFFF',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: '#F4EEFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {item.icon}
            </div>
            <span style={{ flex: 1, fontSize: 14, fontWeight: 700, color: '#1A1329' }}>
              {item.label}
            </span>
            <ChevronRight size={17} color="#7029C9" />
          </button>
        ))}
      </div>

      {/* Switch to Customer Mode */}
      <button
        className="gs-btn-purple-outline"
        style={{ width: '100%', padding: 12, fontSize: 14.5, marginBottom: 10 }}
        onClick={onSwitchToCustomer}
      >
        <ArrowLeftRight size={17} />
        <span>Switch to Customer Mode</span>
      </button>

      {/* Logout */}
      <button
        onClick={onLogout}
        style={{
          width: '100%',
          padding: 12,
          borderRadius: 14,
          border: '1.5px solid #EF9A9A',
          background: '#FFFFFF',
          color: '#D32F2F',
          fontSize: 15,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </div>
  );
};
