import React from 'react';
import {
  MapPin,
  LocateFixed,
  ArrowUpDown,
  Search,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Check,
  Star,
  TicketPercent,
  LayoutGrid,
  Navigation,
  Home as HomeIcon,
  Plus,
  Pencil,
  CreditCard,
  Landmark,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Car,
  Bell,
  HelpCircle,
  FileText,
  LogOut,
  LifeBuoy,
  Wallet as WalletIcon,
  CalendarDays,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AvatarBadge,
  VehicleIllustration,
  WalletGraphic,
} from '../components/Graphics';
import {
  PickupType,
  RideBooking,
  VehicleCategoryId,
  VehicleListing,
  WalletTransaction,
} from '../data/mockData';

/* ─── 1. CUSTOMER HOME SCREEN ─── */
export const CustomerHomeScreen: React.FC<{
  pickup: string;
  drop: string;
  onChangePickup: (v: string) => void;
  onChangeDrop: (v: string) => void;
  onSwapLocations: () => void;
  selectedCategory: VehicleCategoryId | 'all';
  onSelectCategory: (cat: VehicleCategoryId | 'all') => void;
  selectedPickupType: PickupType;
  onSelectPickupType: (pt: PickupType) => void;
  vehicles: VehicleListing[];
  onFindVehicles: () => void;
  onBookVehicle: (v: VehicleListing) => void;
  onOpenOffers: () => void;
}> = ({
  pickup,
  drop,
  onChangePickup,
  onChangeDrop,
  onSwapLocations,
  selectedCategory,
  onSelectCategory,
  selectedPickupType,
  onSelectPickupType,
  vehicles,
  onFindVehicles,
  onBookVehicle,
  onOpenOffers,
}) => {
  const [bannerSlide, setBannerSlide] = React.useState(0);

  const banners = [
    {
      title: 'Share the Route.\nSave the Ride.',
      bullets: ['Same Route Vehicles', 'Lower Travel Cost', 'Safe & Verified Drivers'],
    },
    {
      title: 'Save up to 40%\non Daily Commutes',
      bullets: ['Auto & Car Pooling', 'Instant OTP Verification', 'Zero Hidden Charges'],
    },
    {
      title: 'Mini Trucks for\nShared Goods Load',
      bullets: ['Pay Only for Space Used', 'Live GPS Tracking', 'Doorstep & Main-Road'],
    },
  ];

  const activeBanner = banners[bannerSlide];
  const featuredVehicle =
    vehicles.find((v) => selectedCategory === 'all' || v.category === selectedCategory) ||
    vehicles[0];

  return (
    <div style={{ padding: '8px 14px 20px' }}>
      {/* Promo Banner Carousel */}
      <div
        onClick={() => setBannerSlide((s) => (s + 1) % banners.length)}
        style={{
          borderRadius: 18,
          background: 'linear-gradient(125deg, #4A0080 0%, #7B1FA2 55%, #310062 100%)',
          color: '#FFFFFF',
          padding: '15px 15px 10px',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(74, 0, 128, 0.28)',
        }}
      >
        <img
          src="/images/goshare-hero-bg.png"
          alt="GoShare Vehicles"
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
                whiteSpace: 'pre-line',
                marginBottom: 8,
              }}
            >
              {activeBanner.title}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {activeBanner.bullets.map((b) => (
                <div
                  key={b}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 500 }}
                >
                  <CheckCircle2 size={13} color="#65E619" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 10, position: 'relative', zIndex: 2 }}>
          {banners.map((_, idx) => (
            <span
              key={idx}
              style={{
                width: idx === bannerSlide ? 16 : 6,
                height: 6,
                borderRadius: 99,
                background: idx === bannerSlide ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                transition: 'all 0.2s',
              }}
            />
          ))}
        </div>
      </div>

      {/* Pickup & Drop Card */}
      <div className="gs-card" style={{ padding: 12, marginTop: 12 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            paddingBottom: 10,
            borderBottom: '1px solid #EFEAF7',
          }}
        >
          <MapPin size={20} color="#16B83E" fill="#16B83E" fillOpacity={0.18} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: '#6E6680', fontWeight: 600 }}>Pickup Location</div>
            <input
              value={pickup}
              onChange={(e) => onChangePickup(e.target.value)}
              style={{
                width: '100%',
                border: 'none',
                fontSize: 14.5,
                fontWeight: 700,
                color: '#1A1329',
              }}
            />
          </div>
          <button
            onClick={() => onChangePickup('Banjara Hills, Hyderabad')}
            title="Use Current GPS Location"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: '#F4EEFC',
              color: '#7029C9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LocateFixed size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 10, paddingBottom: 12 }}>
          <MapPin size={20} color="#7029C9" fill="#7029C9" fillOpacity={0.18} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: '#6E6680', fontWeight: 600 }}>Drop Location</div>
            <input
              value={drop}
              onChange={(e) => onChangeDrop(e.target.value)}
              style={{
                width: '100%',
                border: 'none',
                fontSize: 14.5,
                fontWeight: 700,
                color: '#1A1329',
              }}
            />
          </div>
          <button
            onClick={onSwapLocations}
            title="Swap Locations"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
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

        <button
          className="gs-btn-green"
          style={{ width: '100%', padding: '12px 16px', fontSize: 15.5 }}
          onClick={onFindVehicles}
        >
          <Search size={18} strokeWidth={2.5} />
          <span>Find Vehicles on This Route</span>
          <ArrowRight size={18} strokeWidth={2.5} />
        </button>
      </div>

      {/* Choose Vehicle Type */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 16,
          marginBottom: 8,
        }}
      >
        <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1A1329' }}>Choose Vehicle Type</h3>
        <button
          onClick={onFindVehicles}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            fontSize: 13,
            fontWeight: 700,
            color: '#7029C9',
          }}
        >
          View All <ChevronRight size={15} />
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 6,
        }}
      >
        {[
          { id: 'bike' as const, label: 'Bike', sub: '(2-Wheeler)' },
          { id: 'auto' as const, label: 'Auto', sub: '(3-Wheeler)' },
          { id: 'car' as const, label: 'Car', sub: '(4-Wheeler)' },
          { id: 'mini-truck' as const, label: 'Mini Truck', sub: '(Goods/Load)' },
        ].map((item) => {
          const active = selectedCategory === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectCategory(active ? 'all' : item.id)}
              style={{
                background: active ? '#F4EEFC' : '#FFFFFF',
                border: active ? '1.8px solid #7029C9' : '1px solid #EAE2F7',
                borderRadius: 12,
                padding: '6px 3px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
              }}
            >
              <VehicleIllustration category={item.id} width={52} height={36} />
              <div style={{ fontSize: 11.5, fontWeight: 800, color: '#1A1329', marginTop: 2 }}>
                {item.label}
              </div>
              <div style={{ fontSize: 9, color: '#6E6680', lineHeight: 1.1 }}>{item.sub}</div>
            </button>
          );
        })}

        <button
          onClick={onFindVehicles}
          style={{
            background: '#FFFFFF',
            border: '1px solid #EAE2F7',
            borderRadius: 12,
            padding: '6px 3px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: '#EFE5FC',
              color: '#7029C9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 2,
            }}
          >
            <LayoutGrid size={17} />
          </div>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: '#1A1329', lineHeight: 1.15 }}>
            More
            <br />
            Categories
          </div>
        </button>
      </div>

      {/* Choose Pickup Type */}
      <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1A1329', marginTop: 16, marginBottom: 8 }}>
        Choose Pickup Type
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          {
            id: 'On-route' as PickupType,
            title: 'On-route Pickup',
            sub: 'Pickup along vehicle route',
            icon: <Navigation size={18} color="#2563EB" />,
          },
          {
            id: 'Main-road' as PickupType,
            title: 'Main-road Pickup',
            sub: 'Walk to the main road',
            icon: <SlidersHorizontal size={18} color="#475569" />,
          },
          {
            id: 'House-location' as PickupType,
            title: 'House-location Pickup',
            sub: 'Vehicle to your address',
            icon: <HomeIcon size={18} color="#16B83E" />,
          },
        ].map((pt) => {
          const active = selectedPickupType === pt.id;
          return (
            <button
              key={pt.id}
              onClick={() => onSelectPickupType(pt.id)}
              style={{
                position: 'relative',
                background: active ? '#F4EEFC' : '#FFFFFF',
                border: active ? '2px solid #7029C9' : '1px solid #EAE2F7',
                borderRadius: 14,
                padding: '10px 6px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
              }}
            >
              {active && (
                <span
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: '#16B83E',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #FFFFFF',
                  }}
                >
                  <Check size={12} strokeWidth={3} />
                </span>
              )}
              {pt.icon}
              <div style={{ fontSize: 11.5, fontWeight: 800, color: '#1A1329', lineHeight: 1.15 }}>
                {pt.title}
              </div>
              <div style={{ fontSize: 9.5, color: '#6E6680', lineHeight: 1.2 }}>{pt.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Nearby Vehicles on Your Route */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 16,
          marginBottom: 8,
        }}
      >
        <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1A1329' }}>
          Nearby Vehicles on Your Route
        </h3>
        <button
          onClick={onFindVehicles}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            fontSize: 13,
            fontWeight: 700,
            color: '#7029C9',
          }}
        >
          View More <ChevronRight size={15} />
        </button>
      </div>

      {featuredVehicle && (
        <div
          className="gs-card"
          style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div
            style={{
              width: 72,
              height: 62,
              borderRadius: 12,
              background: '#FAF8FE',
              border: '1px solid #EFEAF7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <VehicleIllustration category={featuredVehicle.category} width={66} height={46} />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1A1329' }}>
              {featuredVehicle.from} <span style={{ color: '#16B83E' }}>→</span> {featuredVehicle.to}
            </div>
            <div style={{ fontSize: 11.5, color: '#5D5470', marginTop: 2 }}>
              {featuredVehicle.categoryLabel} • {featuredVehicle.pickupType} Pickup
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  background: '#EAF9EE',
                  color: '#119831',
                  padding: '3px 7px',
                  borderRadius: 8,
                }}
              >
                {featuredVehicle.seatsAvailable} Seats Available
              </span>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 600,
                  background: '#F4EEFC',
                  color: '#7029C9',
                  padding: '3px 7px',
                  borderRadius: 8,
                }}
              >
                ≈ {featuredVehicle.totalDistanceKm} km
              </span>
            </div>
          </div>

          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 900, color: '#7029C9' }}>
              ₹{featuredVehicle.fare}{' '}
              <span style={{ fontSize: 11, fontWeight: 600, color: '#5D5470' }}>/ seat</span>
            </div>
            <button
              className="gs-btn-green"
              style={{ padding: '7px 14px', fontSize: 12.5, marginTop: 6, borderRadius: 10 }}
              onClick={() => onBookVehicle(featuredVehicle)}
            >
              Book Now
            </button>
          </div>
        </div>
      )}

      {/* Offers for You */}
      <button
        onClick={onOpenOffers}
        className="gs-card"
        style={{
          width: '100%',
          marginTop: 12,
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: '#FAF6FF',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            color: '#7029C9',
            fontWeight: 800,
            fontSize: 12.5,
            flexShrink: 0,
          }}
        >
          <TicketPercent size={18} color="#7029C9" />
          <span>Offers for You</span>
        </div>
        <div style={{ flex: 1, display: 'flex', gap: 6, overflow: 'hidden', fontSize: 11 }}>
          <span
            style={{
              background: '#FFFFFF',
              border: '1px dashed #16B83E',
              color: '#119831',
              fontWeight: 800,
              padding: '3px 6px',
              borderRadius: 6,
              whiteSpace: 'nowrap',
            }}
          >
            GET15 <span style={{ color: '#5D5470', fontWeight: 600 }}>15% off</span>
          </span>
          <span
            style={{
              background: '#FFFFFF',
              border: '1px dashed #16B83E',
              color: '#119831',
              fontWeight: 800,
              padding: '3px 6px',
              borderRadius: 6,
              whiteSpace: 'nowrap',
            }}
          >
            SHARE30 <span style={{ color: '#5D5470', fontWeight: 600 }}>₹30 off</span>
          </span>
        </div>
        <ChevronRight size={16} color="#7029C9" />
      </button>
    </div>
  );
};

/* ─── 2. FIND RIDE SCREEN ─── */
export const FindRideScreen: React.FC<{
  pickup: string;
  drop: string;
  onChangePickup: (v: string) => void;
  onChangeDrop: (v: string) => void;
  onSwapLocations: () => void;
  vehicles: VehicleListing[];
  initialCategory?: VehicleCategoryId | 'all';
  onBookVehicle: (v: VehicleListing) => void;
  onViewDetails: (v: VehicleListing) => void;
}> = ({
  pickup,
  drop,
  onChangePickup,
  onChangeDrop,
  onSwapLocations,
  vehicles,
  initialCategory = 'all',
  onBookVehicle,
  onViewDetails,
}) => {
  const [catFilter, setCatFilter] = React.useState<VehicleCategoryId | 'all'>(initialCategory);
  const [pickupFilter, setPickupFilter] = React.useState<'All' | PickupType>('All');
  const [seatsFilter, setSeatsFilter] = React.useState<number>(1);
  const [sortBy, setSortBy] = React.useState<'best' | 'price' | 'nearest'>('best');
  const [editingField, setEditingField] = React.useState<'pickup' | 'drop' | null>(null);

  const filtered = React.useMemo(() => {
    let list = vehicles.filter((v) => {
      if (catFilter !== 'all' && v.category !== catFilter) return false;
      if (pickupFilter !== 'All' && v.pickupType !== pickupFilter) return false;
      if (v.category !== 'mini-truck' && v.seatsAvailable < seatsFilter) return false;
      return true;
    });
    if (sortBy === 'price') list = [...list].sort((a, b) => a.fare - b.fare);
    if (sortBy === 'nearest') list = [...list].sort((a, b) => a.pickupDistanceKm - b.pickupDistanceKm);
    return list;
  }, [vehicles, catFilter, pickupFilter, seatsFilter, sortBy]);

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329', marginBottom: 10 }}>
        Find Ride
      </h1>

      {/* Route Summary Card */}
      <div
        style={{
          background: '#F4EEFC',
          borderRadius: 16,
          padding: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <MapPin size={17} color="#7029C9" />
            {editingField === 'pickup' ? (
              <input
                autoFocus
                value={pickup}
                onChange={(e) => onChangePickup(e.target.value)}
                onBlur={() => setEditingField(null)}
                style={{ flex: 1, border: 'none', fontSize: 13.5, fontWeight: 700 }}
              />
            ) : (
              <span style={{ flex: 1, fontSize: 13.5, fontWeight: 700, color: '#1A1329' }}>
                {pickup}
              </span>
            )}
            <button onClick={() => setEditingField('pickup')}>
              <Pencil size={15} color="#6E6680" />
            </button>
          </div>

          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <MapPin size={17} color="#16B83E" />
            {editingField === 'drop' ? (
              <input
                autoFocus
                value={drop}
                onChange={(e) => onChangeDrop(e.target.value)}
                onBlur={() => setEditingField(null)}
                style={{ flex: 1, border: 'none', fontSize: 13.5, fontWeight: 700 }}
              />
            ) : (
              <span style={{ flex: 1, fontSize: 13.5, fontWeight: 700, color: '#1A1329' }}>
                {drop}
              </span>
            )}
            <button onClick={() => setEditingField('drop')}>
              <Pencil size={15} color="#6E6680" />
            </button>
          </div>
        </div>

        <button
          onClick={onSwapLocations}
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: '#FFFFFF',
            border: '1px solid #DFD4F2',
            color: '#7029C9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ArrowUpDown size={18} />
        </button>
      </div>

      {/* Vehicle Filter Pills */}
      <div
        style={{
          display: 'flex',
          gap: 7,
          overflowX: 'auto',
          padding: '12px 0 8px',
          scrollbarWidth: 'none',
        }}
      >
        {[
          { id: 'all' as const, label: 'All Vehicles' },
          { id: 'bike' as const, label: 'Bike' },
          { id: 'auto' as const, label: 'Auto' },
          { id: 'car' as const, label: 'Car' },
          { id: 'mini-truck' as const, label: 'Mini Truck' },
        ].map((f) => (
          <button
            key={f.id}
            className={`gs-pill ${catFilter === f.id ? 'active' : ''}`}
            onClick={() => setCatFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Dropdown Filters Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.85fr 1.15fr', gap: 6, marginBottom: 12 }}>
        <select
          value={pickupFilter}
          onChange={(e) => setPickupFilter(e.target.value as 'All' | PickupType)}
          style={{
            background: '#F4EEFC',
            border: '1px solid #DFD4F2',
            borderRadius: 10,
            padding: '7px 8px',
            fontSize: 11.5,
            fontWeight: 700,
            color: '#7029C9',
          }}
        >
          <option value="All">Pickup: All</option>
          <option value="On-route">Pickup: On-route</option>
          <option value="Main-road">Pickup: Main-road</option>
          <option value="House-location">Pickup: House</option>
        </select>

        <select
          value={seatsFilter}
          onChange={(e) => setSeatsFilter(Number(e.target.value))}
          style={{
            background: '#F4EEFC',
            border: '1px solid #DFD4F2',
            borderRadius: 10,
            padding: '7px 8px',
            fontSize: 11.5,
            fontWeight: 700,
            color: '#7029C9',
          }}
        >
          <option value={1}>Seats: 1</option>
          <option value={2}>Seats: 2</option>
          <option value={3}>Seats: 3</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'best' | 'price' | 'nearest')}
          style={{
            background: '#F4EEFC',
            border: '1px solid #DFD4F2',
            borderRadius: 10,
            padding: '7px 8px',
            fontSize: 11.5,
            fontWeight: 700,
            color: '#7029C9',
          }}
        >
          <option value="best">Sort: Best Match</option>
          <option value="price">Sort: Lowest Fare</option>
          <option value="nearest">Sort: Nearest</option>
        </select>
      </div>

      {/* Matching Vehicles */}
      <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1A1329', marginBottom: 10 }}>
        Matching Vehicles ({filtered.length})
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map((v) => (
          <div key={v.id} className="gs-card" style={{ padding: 12 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div
                style={{
                  width: 68,
                  height: 62,
                  borderRadius: 12,
                  background: '#FAF8FE',
                  border: '1px solid #EFEAF7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <VehicleIllustration category={v.category} width={62} height={44} />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#1A1329' }}>
                      {v.categoryLabel}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#2E2640', marginTop: 1 }}>
                      {v.from} <span style={{ color: '#16B83E' }}>→</span> {v.to}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#7029C9', lineHeight: 1 }}>
                      ₹{v.fare}{' '}
                      {v.fareUnit === 'seat' && (
                        <span style={{ fontSize: 11, fontWeight: 600, color: '#5D5470' }}>/ seat</span>
                      )}
                    </div>
                    {v.fareUnit !== 'seat' && (
                      <div style={{ fontSize: 9.5, color: '#5D5470', marginTop: 2 }}>
                        ({v.fareUnit})
                      </div>
                    )}
                  </div>
                </div>

                {/* Driver & Availability Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 6,
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <AvatarBadge name={v.driverName} variant={v.driverAvatar} size={24} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#1A1329' }}>
                      {v.driverName}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 2,
                        background: '#EAF9EE',
                        color: '#119831',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: 6,
                      }}
                    >
                      ★ {v.driverRating}
                    </span>
                  </div>

                  <span
                    style={{
                      background: '#EAF9EE',
                      color: '#119831',
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '3px 7px',
                      borderRadius: 7,
                    }}
                  >
                    {v.category === 'mini-truck'
                      ? `Goods Capacity: ${v.goodsCapacityKg} kg`
                      : `${v.seatsAvailable} ${v.seatsAvailable === 1 ? 'Seat' : 'Seats'} Available`}
                  </span>
                </div>

                {/* Bottom Tags & Buttons */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 8,
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 600,
                        background: '#F4EEFC',
                        color: '#7029C9',
                        padding: '3px 7px',
                        borderRadius: 7,
                      }}
                    >
                      {v.pickupType} Pickup
                    </span>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 600,
                        background: '#F4EEFC',
                        color: '#5D5470',
                        padding: '3px 7px',
                        borderRadius: 7,
                      }}
                    >
                      Pickup: {v.pickupDistanceKm} km
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      onClick={() => onViewDetails(v)}
                      style={{ fontSize: 11.5, fontWeight: 700, color: '#7029C9' }}
                    >
                      View Details &gt;
                    </button>
                    <button
                      className="gs-btn-green"
                      style={{ padding: '6px 12px', fontSize: 12, borderRadius: 9 }}
                      onClick={() => onBookVehicle(v)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── 3. MY RIDES SCREEN ─── */
export const MyRidesScreen: React.FC<{
  rides: RideBooking[];
  onTrackRide: (ride: RideBooking) => void;
  onViewRideDetails: (ride: RideBooking) => void;
  onBookAgain: (ride: RideBooking) => void;
}> = ({ rides, onTrackRide, onViewRideDetails, onBookAgain }) => {
  const [filter, setFilter] = React.useState<'All' | 'Active' | 'Completed' | 'Cancelled'>('Active');

  const counts = {
    All: rides.length,
    Active: rides.filter((r) => r.status === 'Active').length,
    Completed: rides.filter((r) => r.status === 'Completed').length,
    Cancelled: rides.filter((r) => r.status === 'Cancelled').length,
  };

  const activeRide = rides.find((r) => r.status === 'Active');
  const historyRides = rides.filter((r) => {
    if (filter === 'All') return r.status !== 'Active';
    if (filter === 'Active') return r.status !== 'Active';
    return r.status === filter;
  });

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329', marginBottom: 10 }}>
        My Rides
      </h1>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: 7, overflowX: 'auto', marginBottom: 14 }}>
        {(['All', 'Active', 'Completed', 'Cancelled'] as const).map((tab) => (
          <button
            key={tab}
            className={`gs-pill ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab} ({counts[tab]})
          </button>
        ))}
      </div>

      {/* Active Ride Card */}
      {(filter === 'All' || filter === 'Active') && activeRide && (
        <div
          className="gs-card"
          style={{
            padding: 12,
            marginBottom: 16,
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F9F5FF 100%)',
            border: '1.5px solid #DFCEF7',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}
          >
            <span
              style={{
                background: '#16B83E',
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: 999,
              }}
            >
              ● {activeRide.statusBadge || 'Driver Arriving'}
            </span>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: '#5D5470' }}>
              Booking ID: <strong style={{ color: '#1A1329' }}>{activeRide.id}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
            <div
              style={{
                width: 82,
                height: 70,
                borderRadius: 12,
                background: '#FFFFFF',
                border: '1px solid #EAE2F7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <VehicleIllustration category={activeRide.category} width={72} height={50} />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1A1329' }}>
                {activeRide.categoryLabel}
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 800, color: '#1A1329', marginTop: 2 }}>
                {activeRide.from} <span style={{ color: '#16B83E' }}>→</span> {activeRide.to}
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 6, alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    background: '#F4EEFC',
                    color: '#7029C9',
                    padding: '3px 8px',
                    borderRadius: 8,
                  }}
                >
                  {activeRide.pickupType} Pickup
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#1A1329' }}>
                  {activeRide.seats} Seat
                </span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    background: '#F4EEFC',
                    color: '#7029C9',
                    padding: '2px 8px',
                    borderRadius: 8,
                  }}
                >
                  ₹{activeRide.fare}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderTop: '1px solid #EDE5F9',
              borderBottom: '1px solid #EDE5F9',
              marginBottom: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AvatarBadge name={activeRide.driverName} variant={activeRide.driverAvatar} size={34} />
              <span style={{ fontSize: 13.5, fontWeight: 700 }}>{activeRide.driverName}</span>
              <span
                style={{
                  background: '#EAF9EE',
                  color: '#119831',
                  fontSize: 11.5,
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: 6,
                }}
              >
                ★ {activeRide.driverRating}
              </span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, color: '#6E6680' }}>Estimated Arrival</div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#16B83E' }}>
                {activeRide.etaMin || 6} min
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button
              className="gs-btn-green"
              style={{ padding: '10px 12px', fontSize: 14 }}
              onClick={() => onTrackRide(activeRide)}
            >
              <MapPin size={17} />
              <span>Track Ride</span>
            </button>
            <button
              className="gs-btn-purple-outline"
              style={{ padding: '10px 12px', fontSize: 14 }}
              onClick={() => onViewRideDetails(activeRide)}
            >
              View Details
            </button>
          </div>
        </div>
      )}

      {/* Ride History */}
      <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1A1329', marginBottom: 10 }}>
        Ride History
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {historyRides.map((r) => (
          <div
            key={r.id}
            className="gs-card"
            style={{ padding: 11, display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <div
              style={{
                width: 62,
                height: 54,
                borderRadius: 10,
                background: '#FAF8FE',
                border: '1px solid #EFEAF7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <VehicleIllustration category={r.category} width={56} height={40} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1A1329' }}>
                {r.categoryLabel}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#241142', marginTop: 1 }}>
                {r.from} <span style={{ color: '#16B83E' }}>→</span> {r.to}
              </div>
              <div style={{ fontSize: 11, color: '#6E6680', marginTop: 3 }}>
                {r.date}, {r.time}
              </div>
            </div>

            <div style={{ textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: '#7029C9' }}>₹{r.fare}</div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                  marginTop: 3,
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: 99,
                  background: r.status === 'Completed' ? '#EAF9EE' : '#FFEBEE',
                  color: r.status === 'Completed' ? '#119831' : '#E53935',
                }}
              >
                {r.status === 'Completed' ? <Check size={11} /> : <XCircle size={11} />}
                {r.status}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
              <button
                className="gs-btn-green"
                style={{ padding: '6px 10px', fontSize: 11.5, borderRadius: 9 }}
                onClick={() => onBookAgain(r)}
              >
                Book Again
              </button>
              <button
                onClick={() => onViewRideDetails(r)}
                style={{ fontSize: 11, fontWeight: 700, color: '#7029C9' }}
              >
                View Details &gt;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── 4. MY WALLET SCREEN ─── */
export const WalletScreen: React.FC<{
  balance: number;
  totalAdded: number;
  ridePayments: number;
  transactions: WalletTransaction[];
  onAddMoney: (amount: number, method: string) => void;
}> = ({ balance, totalAdded, ridePayments, transactions, onAddMoney }) => {
  const [txTab, setTxTab] = React.useState<'All' | 'Added' | 'Payments' | 'Refunds'>('All');
  const [selectedMethod, setSelectedMethod] = React.useState('UPI');
  const [customModal, setCustomModal] = React.useState(false);
  const [customAmount, setCustomAmount] = React.useState('250');

  const filteredTx = transactions.filter((t) => {
    if (txTab === 'All') return true;
    if (txTab === 'Added') return t.type === 'added';
    if (txTab === 'Payments') return t.type === 'payment';
    return t.type === 'refund';
  });

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329', marginBottom: 10 }}>
        My Wallet
      </h1>

      {/* Purple Balance Card */}
      <div
        style={{
          borderRadius: 18,
          background: 'linear-gradient(135deg, #5414AE 0%, #7029C9 60%, #8C3FF5 100%)',
          color: '#FFFFFF',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 8px 20px rgba(112, 41, 201, 0.25)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <WalletGraphic size={54} />
          <div>
            <div style={{ fontSize: 12.5, opacity: 0.9, fontWeight: 600 }}>
              Available Wallet Balance
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em' }}>
              ₹{balance.toFixed(2)}
            </div>
          </div>
        </div>

        <button
          className="gs-btn-green"
          style={{ padding: '9px 14px', fontSize: 13.5, borderRadius: 999 }}
          onClick={() => setCustomModal(true)}
        >
          <Plus size={16} strokeWidth={3} />
          <span>Add Money</span>
        </button>
      </div>

      {/* Stats Row */}
      <div
        className="gs-card"
        style={{
          marginTop: 10,
          padding: '12px 14px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderRight: '1px solid #EFEAF7' }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: '#EAF9EE',
              color: '#16B83E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <WalletIcon size={18} />
          </div>
          <div>
            <div style={{ fontSize: 11.5, color: '#6E6680', fontWeight: 600 }}>Total Added</div>
            <div style={{ fontSize: 17, fontWeight: 900, color: '#7029C9' }}>
              ₹{totalAdded.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 14 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: '#F4EEFC',
              color: '#7029C9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Car size={18} />
          </div>
          <div>
            <div style={{ fontSize: 11.5, color: '#6E6680', fontWeight: 600 }}>Ride Payments</div>
            <div style={{ fontSize: 17, fontWeight: 900, color: '#7029C9' }}>
              ₹{ridePayments.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Recharge */}
      <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#1A1329', marginTop: 14, marginBottom: 8 }}>
        Quick Recharge
      </h3>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {[100, 200, 500, 1000].map((amt) => (
          <button
            key={amt}
            onClick={() => onAddMoney(amt, selectedMethod)}
            style={{
              padding: '7px 12px',
              borderRadius: 10,
              border: '1px solid #DFD4F2',
              background: '#FFFFFF',
              color: '#7029C9',
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            ₹{amt.toLocaleString('en-IN')}
          </button>
        ))}
        <button
          onClick={() => setCustomModal(true)}
          style={{
            padding: '7px 12px',
            borderRadius: 10,
            border: '1px solid #DFD4F2',
            background: '#F4EEFC',
            color: '#7029C9',
            fontWeight: 700,
            fontSize: 12.5,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Pencil size={13} /> Enter Amount
        </button>
      </div>

      {/* Payment Methods */}
      <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#1A1329', marginTop: 14, marginBottom: 8 }}>
        Payment Methods
      </h3>
      <div className="gs-card" style={{ overflow: 'hidden' }}>
        {[
          {
            id: 'UPI',
            title: 'UPI',
            sub: 'Pay using Google Pay, PhonePe, Paytm, etc.',
            icon: <span style={{ fontWeight: 900, fontSize: 11, color: '#7029C9' }}>UPI▸</span>,
          },
          {
            id: 'Card',
            title: 'Debit / Credit Card',
            sub: 'Pay using Visa, MasterCard, RuPay, etc.',
            icon: <CreditCard size={18} color="#7029C9" />,
          },
          {
            id: 'NetBanking',
            title: 'Net Banking',
            sub: 'Pay using your bank account',
            icon: <Landmark size={18} color="#7029C9" />,
          },
        ].map((m, idx) => (
          <button
            key={m.id}
            onClick={() => setSelectedMethod(m.id)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '11px 14px',
              borderBottom: idx < 2 ? '1px solid #EFEAF7' : 'none',
              background: selectedMethod === m.id ? '#FAF6FF' : '#FFFFFF',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: 38,
                height: 30,
                borderRadius: 8,
                background: '#F4EEFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {m.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1A1329' }}>{m.title}</div>
              <div style={{ fontSize: 11, color: '#6E6680' }}>{m.sub}</div>
            </div>
            <ChevronRight size={17} color="#7029C9" />
          </button>
        ))}
      </div>

      {/* Transaction History */}
      <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#1A1329', marginTop: 14, marginBottom: 8 }}>
        Transaction History
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 10 }}>
        {(['All', 'Added', 'Payments', 'Refunds'] as const).map((t) => (
          <button
            key={t}
            className={`gs-pill ${txTab === t ? 'active' : ''}`}
            style={{ textAlign: 'center', padding: '6px 4px', fontSize: 12 }}
            onClick={() => setTxTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="gs-card" style={{ overflow: 'hidden' }}>
        {filteredTx.length === 0 ? (
          <div style={{ padding: 20, textAlign: 'center', fontSize: 13, color: '#6E6680' }}>
            No transactions in this category yet.
          </div>
        ) : (
          filteredTx.map((tx, idx) => (
            <div
              key={tx.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderBottom: idx < filteredTx.length - 1 ? '1px solid #EFEAF7' : 'none',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: tx.amount > 0 ? '#EAF9EE' : '#F4EEFC',
                  color: tx.amount > 0 ? '#16B83E' : '#7029C9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {tx.amount > 0 ? <Plus size={18} strokeWidth={2.5} /> : <Car size={18} />}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1A1329' }}>{tx.title}</div>
                <div style={{ fontSize: 10.5, color: '#6E6680', marginTop: 2 }}>
                  {tx.date} | {tx.refId}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    fontSize: 14.5,
                    fontWeight: 900,
                    color: tx.amount > 0 ? '#16B83E' : '#7029C9',
                  }}
                >
                  {tx.amount > 0 ? `+₹${tx.amount}` : `-₹${Math.abs(tx.amount)}`}
                </div>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: '#16B83E',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3,
                  }}
                >
                  <CheckCircle2 size={11} /> {tx.status}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Money Modal */}
      {customModal && (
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
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Add Money to Wallet</h3>
            <p style={{ fontSize: 12.5, color: '#6E6680', marginBottom: 12 }}>
              Payment Method: <strong>{selectedMethod}</strong>
            </p>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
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
                onClick={() => setCustomModal(false)}
              >
                Cancel
              </button>
              <button
                className="gs-btn-green"
                style={{ flex: 1, padding: 10 }}
                onClick={() => {
                  const val = Math.max(10, Number(customAmount) || 100);
                  onAddMoney(val, selectedMethod);
                  setCustomModal(false);
                }}
              >
                Add ₹{customAmount || 100}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── 5. CUSTOMER ACCOUNT SCREEN ─── */
export const CustomerAccountScreen: React.FC<{
  user: { name: string; phone: string; email: string };
  onEditProfile: () => void;
  onNavigateSubpage: (page: string) => void;
  onSwitchToDriver: () => void;
  onLogout: () => void;
}> = ({ user, onEditProfile, onNavigateSubpage, onSwitchToDriver, onLogout }) => {
  const menuItems = [
    { id: 'personal-info', label: 'Personal Information', icon: <User size={18} color="#7029C9" /> },
    { id: 'saved-addresses', label: 'Saved Addresses', icon: <MapPin size={18} color="#7029C9" /> },
    { id: 'my-rides', label: 'My Rides', icon: <Car size={18} color="#7029C9" /> },
    { id: 'wallet', label: 'Wallet & Payment History', icon: <WalletIcon size={18} color="#7029C9" /> },
    { id: 'offers', label: 'Offers & Coupons', icon: <TicketPercent size={18} color="#7029C9" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} color="#7029C9" /> },
    { id: 'support', label: 'Help & Support', icon: <HelpCircle size={18} color="#7029C9" /> },
    { id: 'terms', label: 'Terms & Privacy', icon: <FileText size={18} color="#7029C9" /> },
  ];

  return (
    <div style={{ padding: '10px 14px 20px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#1A1329', marginBottom: 10 }}>
        My Account
      </h1>

      {/* Profile Header Card */}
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
          boxShadow: '0 8px 20px rgba(112, 41, 201, 0.22)',
        }}
      >
        <AvatarBadge name={user.name} variant="priya" size={64} />
        <div style={{ width: 1, height: 48, background: 'rgba(255,255,255,0.28)' }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 800 }}>{user.name}</div>
          <div style={{ fontSize: 12, opacity: 0.92, marginTop: 2 }}>{user.phone}</div>
          <div style={{ fontSize: 12, opacity: 0.92 }}>{user.email}</div>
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
            flexShrink: 0,
          }}
        >
          <Pencil size={12} /> Edit Profile
        </button>
      </div>

      {/* Menu List */}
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

      {/* Become a Driver */}
      <div
        style={{
          borderRadius: 16,
          background: '#EAF9EE',
          border: '1px solid #B7EBC5',
          padding: '12px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: '#D5F4DF',
            color: '#16B83E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <LifeBuoy size={22} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14.5, fontWeight: 800, color: '#14532D' }}>Become a Driver</div>
          <div style={{ fontSize: 11, color: '#166534', lineHeight: 1.3 }}>
            Switch to Driver Mode and start earning with your vehicle.
          </div>
        </div>
        <button
          className="gs-btn-green"
          style={{ padding: '8px 12px', fontSize: 11.5, borderRadius: 999, flexShrink: 0 }}
          onClick={onSwitchToDriver}
        >
          Switch to Driver Mode
        </button>
      </div>

      {/* Logout */}
      <button
        onClick={onLogout}
        style={{
          width: '100%',
          padding: '12px',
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
